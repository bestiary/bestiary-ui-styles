import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bundle, transform } from "lightningcss";
import { BESTIARY_CLASSES } from "../src/contract/components.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, "..");
const srcDir = join(pkgRoot, "src");
const distDir = join(pkgRoot, "dist");

const LAYER_PREAMBLE =
    "@layer bestiary.reset, bestiary.tokens, bestiary.theme, bestiary.base, bestiary.components, bestiary.utilities;";
const MINIFIED_PREAMBLE =
    "@layer bestiary.reset,bestiary.tokens,bestiary.theme,bestiary.base,bestiary.components,bestiary.utilities;";

interface AttrSpec {
    name: string;
    description: string;
    values: string[];
}

const DATA_ATTRIBUTES: AttrSpec[] = [
    {
        name: "data-variant",
        description: "Visual style variant of a Bestiary UI component.",
        values: [
            "solid",
            "soft",
            "outline",
            "ghost",
            "link",
            "outlined",
            "filled",
            "elevated",
            "line",
            "pills",
            "enclosed",
        ],
    },
    {
        name: "data-severity",
        description: "Semantic color intent applied via --b-accent.",
        values: ["primary", "secondary", "success", "info", "warning", "danger", "contrast"],
    },
    {
        name: "data-size",
        description: "Component scale bound to --b-space-unit.",
        values: ["xs", "sm", "md", "lg", "xl", "full"],
    },
    {
        name: "data-density",
        description: "Orthogonal spacing density axis (combinable with data-theme).",
        values: ["compact"],
    },
    {
        name: "data-theme",
        description: "Active Bestiary UI color theme.",
        values: ["default", "dark", "system", "high-contrast", "compact"],
    },
    {
        name: "data-state",
        description: "Interactive disclosure or active state.",
        values: ["open", "closed", "active"],
    },
    {
        name: "data-fluid",
        description: "Expands component width to 100% of its container.",
        values: ["true", "false"],
    },
    {
        name: "data-raised",
        description: "Applies elevated shadow (--b-shadow-md / --b-shadow-lg on hover).",
        values: ["true", "false"],
    },
    {
        name: "data-loading",
        description: "Displays component loading state.",
        values: ["true", "false"],
    },
    {
        name: "data-disabled",
        description: "Applies unified disabled styling.",
        values: ["true", "false"],
    },
    {
        name: "data-invalid",
        description: "Marks form control as invalid (danger border/accent).",
        values: ["true", "false"],
    },
    {
        name: "data-orientation",
        description: "Layout axis for groups, tabs, dividers, steppers, and splitters.",
        values: ["horizontal", "vertical"],
    },
    {
        name: "data-side",
        description: "Viewport edge for .b-drawer.",
        values: ["left", "right", "top", "bottom"],
    },
    {
        name: "data-direction",
        description: "Expansion direction for .b-speed-dial.",
        values: ["up", "down", "left", "right"],
    },
    {
        name: "data-shape",
        description: "Geometry shape for .b-avatar or .b-skeleton.",
        values: ["circle", "square", "text", "rect"],
    },
    {
        name: "data-status",
        description: "Workflow step status for .b-step.",
        values: ["pending", "active", "complete", "error"],
    },
    {
        name: "data-position",
        description: "Viewport anchor for .b-toast-viewport.",
        values: [
            "top-right",
            "top-left",
            "bottom-right",
            "bottom-left",
            "top-center",
            "bottom-center",
        ],
    },
    {
        name: "data-layout",
        description: "Button layout for .b-input-number.",
        values: ["horizontal", "stacked"],
    },
    {
        name: "data-strength",
        description: "Password strength level for .b-password-meter.",
        values: ["weak", "fair", "good", "strong"],
    },
    {
        name: "data-rounded",
        description: "Full pill rounding for .b-btn.",
        values: ["full"],
    },
    {
        name: "data-icon-only",
        description: "Square icon-only button modifier.",
        values: ["true", "false"],
    },
    {
        name: "data-dot",
        description: "Compact dot indicator mode for .b-badge.",
        values: ["true", "false"],
    },
    {
        name: "data-interactive",
        description: "Enables hover lift on .b-card.",
        values: ["true", "false"],
    },
    {
        name: "data-striped",
        description: "Alternating row striping on .b-table.",
        values: ["true", "false"],
    },
    {
        name: "data-hoverable",
        description: "Row hover highlight on .b-table.",
        values: ["true", "false"],
    },
    {
        name: "data-bordered",
        description: "Vertical cell borders on .b-table.",
        values: ["true", "false"],
    },
    {
        name: "data-indeterminate",
        description: "Indeterminate loading animation on .b-progress.",
        values: ["true", "false"],
    },
    {
        name: "data-highlighted",
        description: "Keyboard-highlighted option/item state.",
        values: ["true", "false"],
    },
    {
        name: "data-today",
        description: "Highlights current day in .b-calendar-day.",
        values: ["true", "false"],
    },
    {
        name: "data-selected",
        description: "Selected state in .b-calendar-day or .b-tree-row.",
        values: ["true", "false"],
    },
    {
        name: "data-in-range",
        description: "Range highlight in .b-calendar-day.",
        values: ["true", "false"],
    },
    {
        name: "data-filled",
        description: "Filled star state in .b-rating-item or filled state in .b-float-label.",
        values: ["true", "false"],
    },
    {
        name: "data-half",
        description: "Half-filled star state in .b-rating-item.",
        values: ["true", "false"],
    },
];

function ensureDir(filePath: string): void {
    mkdirSync(dirname(filePath), { recursive: true });
}

function normalizePreamble(css: string): string {
    const trimmed = css.trimStart();
    if (trimmed.startsWith(LAYER_PREAMBLE)) {
        const rest = trimmed.slice(LAYER_PREAMBLE.length).trimStart();
        return rest ? `${LAYER_PREAMBLE}\n${rest}\n` : `${LAYER_PREAMBLE}\n`;
    }
    if (trimmed.startsWith(MINIFIED_PREAMBLE)) {
        const rest = trimmed.slice(MINIFIED_PREAMBLE.length).trimStart();
        return rest ? `${LAYER_PREAMBLE}\n${rest}\n` : `${LAYER_PREAMBLE}\n`;
    }
    return trimmed ? `${LAYER_PREAMBLE}\n${trimmed}\n` : `${LAYER_PREAMBLE}\n`;
}

function assertNoApply(source: string, filePath: string): void {
    if (/@apply\b/.test(source)) {
        throw new Error(`Forbidden @apply directive found in ${relative(pkgRoot, filePath)}`);
    }
}

function validateCss(css: string, filename: string): void {
    const result = transform({
        filename,
        code: Buffer.from(css),
        minify: false,
        errorRecovery: false,
    });
    if (result.warnings.length > 0) {
        const details = result.warnings
            .map((w) => `  - ${w.message} (${w.loc.line}:${w.loc.column})`)
            .join("\n");
        throw new Error(`lightningcss warnings in ${filename}:\n${details}`);
    }
}

function buildBundledEntry(entryPath: string, outPath: string): void {
    const raw = readFileSync(entryPath, "utf8");
    assertNoApply(raw, entryPath);

    const result = bundle({
        filename: entryPath,
        minify: true,
        errorRecovery: false,
    });

    if (result.warnings.length > 0) {
        const details = result.warnings
            .map((w) => `  - ${w.message} (${w.loc.line}:${w.loc.column})`)
            .join("\n");
        throw new Error(
            `lightningcss bundle warnings in ${relative(pkgRoot, entryPath)}:\n${details}`
        );
    }

    const output = normalizePreamble(result.code.toString("utf8"));
    validateCss(output, relative(pkgRoot, outPath));
    ensureDir(outPath);
    writeFileSync(outPath, output, "utf8");
}

function buildStandaloneEntry(entryPath: string, outPath: string): void {
    const raw = readFileSync(entryPath, "utf8");
    assertNoApply(raw, entryPath);

    const result = transform({
        filename: entryPath,
        code: Buffer.from(raw),
        minify: true,
        errorRecovery: false,
    });

    if (result.warnings.length > 0) {
        const details = result.warnings
            .map((w) => `  - ${w.message} (${w.loc.line}:${w.loc.column})`)
            .join("\n");
        throw new Error(
            `lightningcss transform warnings in ${relative(pkgRoot, entryPath)}:\n${details}`
        );
    }

    const output = normalizePreamble(result.code.toString("utf8"));
    validateCss(output, relative(pkgRoot, outPath));
    ensureDir(outPath);
    writeFileSync(outPath, output, "utf8");
}

function listCssFiles(dir: string): string[] {
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
        .filter((file) => file.endsWith(".css"))
        .sort()
        .map((file) => join(dir, file));
}

function extractCssTokens(): Array<{ name: string; defaultValue: string; scope: string }> {
    const tokens = new Map<string, { name: string; defaultValue: string; scope: string }>();
    const tokenRe = /(--b-[a-z0-9-]+)\s*:\s*([^;]+);/g;

    const parseFile = (filePath: string, scope: string) => {
        const css = readFileSync(filePath, "utf8");
        for (const match of css.matchAll(tokenRe)) {
            const name = match[1];
            const defaultValue = match[2].replace(/\s+/g, " ").trim();
            if (!tokens.has(name)) {
                tokens.set(name, { name, defaultValue, scope });
            }
        }
    };

    parseFile(join(srcDir, "tokens.css"), "Theme Token");
    for (const compFile of listCssFiles(join(srcDir, "components"))) {
        const compName = relative(join(srcDir, "components"), compFile).replace(/\.css$/, "");
        parseFile(compFile, `Component Token (${compName})`);
    }

    return [...tokens.values()].sort((a, b) => a.name.localeCompare(b.name));
}

function buildIdeMetadata(): void {
    const pkgJson = JSON.parse(readFileSync(join(pkgRoot, "package.json"), "utf8")) as {
        name: string;
        version: string;
    };
    const classNames = Object.entries(BESTIARY_CLASSES);
    const cssTokens = extractCssTokens();

    // 1. JetBrains / WebStorm web-types.json
    const webTypes = {
        $schema: "https://json.schemastore.org/web-types",
        name: pkgJson.name,
        version: pkgJson.version,
        "description-markup": "markdown",
        contributions: {
            html: {
                attributes: DATA_ATTRIBUTES.map((attr) => ({
                    name: attr.name,
                    description: attr.description,
                    value: {
                        kind: "plain",
                        type: attr.values.map((v) => `"${v}"`).join(" | "),
                    },
                    "attribute-value": {
                        kind: "plain",
                        type: attr.values.map((v) => `"${v}"`).join(" | "),
                    },
                    values: attr.values.map((v) => ({ name: v })),
                })),
            },
            css: {
                classes: classNames.map(([key, cls]) => ({
                    name: cls,
                    description: `Bestiary UI component class (\`${key}\`).`,
                })),
                properties: cssTokens.map((t) => ({
                    name: t.name,
                    description: `${t.scope}. Default: \`${t.defaultValue}\``,
                })),
            },
        },
    };
    writeFileSync(
        join(distDir, "web-types.json"),
        `${JSON.stringify(webTypes, null, 2)}\n`,
        "utf8"
    );

    // 2. VS Code HTML custom data
    const vscodeHtml = {
        version: 1.1,
        globalAttributes: DATA_ATTRIBUTES.map((attr) => ({
            name: attr.name,
            description: attr.description,
            values: attr.values.map((v) => ({ name: v })),
        })),
    };
    writeFileSync(
        join(distDir, "vscode.html-custom-data.json"),
        `${JSON.stringify(vscodeHtml, null, 2)}\n`,
        "utf8"
    );

    // 3. VS Code CSS custom data
    const vscodeCss = {
        version: 1.1,
        properties: cssTokens.map((t) => ({
            name: t.name,
            description: `${t.scope}. Default: ${t.defaultValue}`,
        })),
    };
    writeFileSync(
        join(distDir, "vscode.css-custom-data.json"),
        `${JSON.stringify(vscodeCss, null, 2)}\n`,
        "utf8"
    );
}

function main(): void {
    rmSync(distDir, { recursive: true, force: true });
    mkdirSync(distDir, { recursive: true });

    let builtCount = 0;

    // 1. Full bundle
    buildBundledEntry(join(srcDir, "index.css"), join(distDir, "index.css"));
    builtCount++;

    // 2. Core standalone entries
    for (const name of ["layers.css", "reset.css", "tokens.css", "base.css"]) {
        const srcFile = join(srcDir, name);
        if (existsSync(srcFile)) {
            buildStandaloneEntry(srcFile, join(distDir, name));
            builtCount++;
        }
    }

    // 3. Themes
    for (const themeFile of listCssFiles(join(srcDir, "themes"))) {
        const name = relative(join(srcDir, "themes"), themeFile);
        buildStandaloneEntry(themeFile, join(distDir, "themes", name));
        builtCount++;
    }

    // 4. Components
    for (const compFile of listCssFiles(join(srcDir, "components"))) {
        const name = relative(join(srcDir, "components"), compFile);
        buildStandaloneEntry(compFile, join(distDir, "components", name));
        builtCount++;
    }

    // 5. IDE autocomplete metadata (web-types.json + VS Code custom data)
    buildIdeMetadata();

    console.log(`Built ${builtCount} CSS entry points + IDE metadata into dist/`);
}

main();
