import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bundle, Features, transform } from "lightningcss";
import { BESTIARY_CLASSES, LAYER_PREAMBLE } from "../src/contract/components.js";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, "..");
const srcDir = join(pkgRoot, "src");
const distDir = join(pkgRoot, "dist");

const stylesCoreDistDir = dirname(require.resolve("@bestiary-ui/styles-core/index.css"));
const stylesCoreTokensJsonPath = require.resolve("@bestiary-ui/styles-core/tokens.json");

const LAYER_PREAMBLE_STR = LAYER_PREAMBLE;
const MINIFIED_PREAMBLE = LAYER_PREAMBLE_STR.replace(/,\s+/g, ",");

// Downlevel CSS Nesting (&) for Safari 16.4 / Chrome 111 / Firefox 113 while preserving oklch(), color-mix(), and @layer
const TARGETS = {
    chrome: 111 << 16,
    safari: (16 << 16) | (4 << 8),
    firefox: 113 << 16,
};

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
        values: ["normal", "compact"],
    },
    {
        name: "data-theme",
        description: "Active Bestiary UI color theme.",
        values: ["light", "dark", "system"],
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
    {
        name: "data-contrast",
        description: "Orthogonal contrast axis (WCAG AAA high-contrast or OS opt-out).",
        values: ["normal", "high"],
    },
    {
        name: "data-active",
        description: "Active slot highlight in .b-otp-slot.",
        values: ["true", "false"],
    },
    {
        name: "data-dragging",
        description: "Active drag-over highlight on .b-upload-dropzone.",
        values: ["true", "false"],
    },
    {
        name: "data-outside",
        description: "Muted day outside current month in .b-calendar-day.",
        values: ["true", "false"],
    },
    {
        name: "data-accent",
        description: "Orthogonal brand accent color axis.",
        values: ["emerald", "blue", "indigo", "mono", "amber", "rose"],
    },
    {
        name: "data-radius",
        description: "Orthogonal border-radius scale axis.",
        values: ["sharp", "default", "round"],
    },
    {
        name: "data-label",
        description: "Group heading label rendered via ::before on .b-command-group.",
        values: [],
    },
];

function ensureDir(filePath: string): void {
    mkdirSync(dirname(filePath), { recursive: true });
}

function stripPreamble(css: string): string {
    const trimmed = css.trim();
    if (trimmed.startsWith(LAYER_PREAMBLE_STR)) {
        return trimmed.slice(LAYER_PREAMBLE_STR.length).trim();
    }
    if (trimmed.startsWith(MINIFIED_PREAMBLE)) {
        return trimmed.slice(MINIFIED_PREAMBLE.length).trim();
    }
    return trimmed;
}

function normalizePreamble(css: string): string {
    const rest = stripPreamble(css);
    return rest ? `${LAYER_PREAMBLE_STR}\n${rest}\n` : `${LAYER_PREAMBLE_STR}\n`;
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

function buildFullIndexBundle(componentsEntry: string, outPath: string): void {
    const rawComponents = readFileSync(componentsEntry, "utf8");
    assertNoApply(rawComponents, componentsEntry);

    const coreCss = readFileSync(join(stylesCoreDistDir, "index.css"), "utf8");
    const bundledComponents = bundle({
        filename: componentsEntry,
        minify: true,
        targets: TARGETS,
        exclude: Features.LightDark,
        errorRecovery: false,
    });

    if (bundledComponents.warnings.length > 0) {
        const details = bundledComponents.warnings
            .map((w) => `  - ${w.message} (${w.loc.line}:${w.loc.column})`)
            .join("\n");
        throw new Error(
            `lightningcss bundle warnings in ${relative(pkgRoot, componentsEntry)}:\n${details}`
        );
    }

    const combined = `${stripPreamble(coreCss)}\n${stripPreamble(
        bundledComponents.code.toString("utf8")
    )}`;
    const minified = transform({
        filename: "dist/index.css",
        code: Buffer.from(combined),
        minify: true,
        targets: TARGETS,
        exclude: Features.LightDark,
        errorRecovery: false,
    });

    const output = normalizePreamble(minified.code.toString("utf8"));
    validateCss(output, relative(pkgRoot, outPath));
    ensureDir(outPath);
    writeFileSync(outPath, output, "utf8");
}

function buildComponentsBundle(componentsEntry: string, outPath: string): void {
    const rawComponents = readFileSync(componentsEntry, "utf8");
    assertNoApply(rawComponents, componentsEntry);

    const bundledComponents = bundle({
        filename: componentsEntry,
        minify: true,
        targets: TARGETS,
        exclude: Features.LightDark,
        errorRecovery: false,
    });

    if (bundledComponents.warnings.length > 0) {
        const details = bundledComponents.warnings
            .map((w) => `  - ${w.message} (${w.loc.line}:${w.loc.column})`)
            .join("\n");
        throw new Error(
            `lightningcss bundle warnings in ${relative(pkgRoot, componentsEntry)}:\n${details}`
        );
    }

    const output = normalizePreamble(bundledComponents.code.toString("utf8"));
    validateCss(output, relative(pkgRoot, outPath));
    ensureDir(outPath);
    writeFileSync(outPath, output, "utf8");
}

function emitCoreFile(srcFile: string, outPath: string): void {
    const raw = readFileSync(srcFile, "utf8");
    assertNoApply(raw, srcFile);
    const output = normalizePreamble(raw);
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
        targets: TARGETS,
        exclude: Features.LightDark,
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

const INTERNAL_HELPER_TOKENS = new Set([
    "--b-sd-tx",
    "--b-sd-ty",
    "--b-drawer-enter-x",
    "--b-drawer-enter-y",
]);

function extractConsumerVars(css: string): Array<{ name: string; fallback: string }> {
    const results: Array<{ name: string; fallback: string }> = [];
    const varStartRe = /var\(\s*(--b-[a-z0-9-]+)\s*([,)])/g;
    for (const match of css.matchAll(varStartRe)) {
        const name = match[1];
        const delim = match[2];
        if (delim === ")") {
            results.push({ name, fallback: "inherit" });
            continue;
        }
        // Walk forward with balanced parenthesis depth to capture nested functions like oklch(...) or var(...)
        let idx = (match.index ?? 0) + match[0].length;
        let depth = 1;
        const start = idx;
        while (idx < css.length && depth > 0) {
            const ch = css[idx];
            if (ch === "(") depth++;
            else if (ch === ")") depth--;
            if (depth > 0) idx++;
        }
        const fallback = css.slice(start, idx).replace(/\s+/g, " ").trim() || "inherit";
        results.push({ name, fallback });
    }
    return results;
}

function extractCssTokens(): Array<{ name: string; defaultValue: string; scope: string }> {
    const tokens = new Map<string, { name: string; defaultValue: string; scope: string }>();

    // 1. Theme Tokens from @bestiary-ui/styles-core/tokens.json (single source of truth)
    const coreTokens = JSON.parse(readFileSync(stylesCoreTokensJsonPath, "utf8")) as {
        default: Record<string, Record<string, string> | string>;
    };

    for (const [category, group] of Object.entries(coreTokens.default)) {
        if (typeof group !== "object" || group === null) continue;
        for (const [name, defaultValue] of Object.entries(group)) {
            if (name.startsWith("--b-") && !INTERNAL_HELPER_TOKENS.has(name)) {
                tokens.set(name, { name, defaultValue, scope: `Theme Token (${category})` });
            }
        }
    }

    // Shared cross-component accent tokens (registered before component scan so they are not attributed to a single file)
    tokens.set("--b-accent", {
        name: "--b-accent",
        defaultValue: "var(--b-color-primary)",
        scope: "Shared Component Accent Token",
    });
    tokens.set("--b-on-accent", {
        name: "--b-on-accent",
        defaultValue: "var(--b-color-on-primary)",
        scope: "Shared Component On-Accent Token",
    });

    // 2. Component Tokens from src/components/*.css (declarations + consumer API var(--b-*) tokens)
    const tokenRe = /(--b-[a-z0-9-]+)\s*:\s*([^;]+);/g;
    for (const compFile of listCssFiles(join(srcDir, "components"))) {
        const compName = relative(join(srcDir, "components"), compFile).replace(/\.css$/, "");
        const css = readFileSync(compFile, "utf8");
        for (const match of css.matchAll(tokenRe)) {
            const name = match[1];
            if (INTERNAL_HELPER_TOKENS.has(name)) continue;
            const defaultValue = match[2].replace(/\s+/g, " ").trim();
            if (!tokens.has(name)) {
                tokens.set(name, { name, defaultValue, scope: `Component Token (${compName})` });
            }
        }
        for (const { name, fallback } of extractConsumerVars(css)) {
            if (INTERNAL_HELPER_TOKENS.has(name)) continue;
            if (!tokens.has(name)) {
                tokens.set(name, {
                    name,
                    defaultValue: fallback,
                    scope: `Component Token (${compName})`,
                });
            }
        }
    }

    // 3. Additional theme/core tokens declared in styles-core (e.g. --b-hc-ring-color)
    for (const coreCssFile of [
        join(stylesCoreDistDir, "tokens.css"),
        ...listCssFiles(join(stylesCoreDistDir, "themes")),
    ]) {
        if (!existsSync(coreCssFile)) continue;
        const css = readFileSync(coreCssFile, "utf8");
        for (const match of css.matchAll(tokenRe)) {
            const name = match[1];
            if (INTERNAL_HELPER_TOKENS.has(name)) continue;
            const defaultValue = match[2].replace(/\s+/g, " ").trim();
            if (!tokens.has(name)) {
                tokens.set(name, { name, defaultValue, scope: "Theme Token (core)" });
            }
        }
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
        "js-types-syntax": "typescript",
        "description-markup": "markdown",
        contributions: {
            html: {
                attributes: DATA_ATTRIBUTES.map((attr) => ({
                    name: attr.name,
                    description: attr.description,
                    value: {
                        kind: "plain",
                        type:
                            attr.values.length > 0
                                ? attr.values.map((v) => `"${v}"`).join(" | ")
                                : "string",
                    },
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
        globalAttributes: DATA_ATTRIBUTES.map((attr) =>
            attr.values.length > 0
                ? {
                      name: attr.name,
                      description: attr.description,
                      values: attr.values.map((v) => ({ name: v })),
                  }
                : {
                      name: attr.name,
                      description: attr.description,
                  }
        ),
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

    // 1. Full bundle: @bestiary-ui/styles-core (layers + reset + tokens + base) + all 55 components
    buildFullIndexBundle(join(srcDir, "index.css"), join(distDir, "index.css"));
    // Minimal side-effect type declaration for TS 5.6+ noUncheckedSideEffectImports
    writeFileSync(join(distDir, "index.d.ts"), "export {};\n", "utf8");
    builtCount++;

    // 1b. Components-only bundle (55 components without inlined styles-core)
    buildComponentsBundle(join(srcDir, "index.css"), join(distDir, "components.css"));
    builtCount++;

    // 2. Core standalone entries sourced from @bestiary-ui/styles-core
    for (const name of ["layers.css", "reset.css", "tokens.css", "base.css", "themes.css"]) {
        emitCoreFile(join(stylesCoreDistDir, name), join(distDir, name));
        builtCount++;
    }

    // 3. Built-in themes sourced from @bestiary-ui/styles-core
    for (const themeFile of listCssFiles(join(stylesCoreDistDir, "themes"))) {
        const name = relative(join(stylesCoreDistDir, "themes"), themeFile);
        emitCoreFile(themeFile, join(distDir, "themes", name));
        builtCount++;
    }

    // 4. Component standalone entries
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
