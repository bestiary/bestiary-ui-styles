import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "lightningcss";
import { describe, expect, it } from "vitest";
import { BESTIARY_CLASSES, BESTIARY_LAYER_PREAMBLE } from "../src/contract/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, "..");
const distDir = join(pkgRoot, "dist");

function collectCssFiles(dir: string): string[] {
    if (!existsSync(dir)) return [];
    const files: string[] = [];
    for (const entry of readdirSync(dir)) {
        const fullPath = join(dir, entry);
        if (statSync(fullPath).isDirectory()) {
            files.push(...collectCssFiles(fullPath));
        } else if (entry.endsWith(".css")) {
            files.push(fullPath);
        }
    }
    return files.sort();
}

describe("@bestiary-ui/styles build artifacts", () => {
    it("emits core CSS entry points", () => {
        for (const file of ["index.css", "layers.css", "reset.css", "tokens.css", "base.css"]) {
            expect(existsSync(join(distDir, file)), `missing dist/${file}`).toBe(true);
        }
    });

    it("prepends the exact @layer preamble to every CSS file in dist/", () => {
        const cssFiles = collectCssFiles(distDir);
        expect(cssFiles.length).toBeGreaterThan(0);

        for (const file of cssFiles) {
            const content = readFileSync(file, "utf8");
            expect(
                content.startsWith(BESTIARY_LAYER_PREAMBLE),
                `${relative(pkgRoot, file)} must start with exact @layer preamble`
            ).toBe(true);
        }
    });

    it("validates every built CSS file with lightningcss with zero warnings", () => {
        const cssFiles = collectCssFiles(distDir);
        for (const file of cssFiles) {
            const content = readFileSync(file, "utf8");
            const res = transform({
                filename: relative(pkgRoot, file),
                code: Buffer.from(content),
                minify: false,
                errorRecovery: false,
            });
            expect(res.warnings, `warnings in ${relative(pkgRoot, file)}`).toEqual([]);
        }
    });

    it("emits all built-in themes inside @layer bestiary.theme without component rules", () => {
        expect(existsSync(join(distDir, "themes.css")), "missing dist/themes.css").toBe(true);
        for (const theme of [
            "dark.css",
            "system.css",
            "high-contrast.css",
            "compact.css",
            "accents.css",
            "radius.css",
        ]) {
            const themePath = join(distDir, "themes", theme);
            expect(existsSync(themePath), `missing dist/themes/${theme}`).toBe(true);
            const content = readFileSync(themePath, "utf8");
            expect(content).toContain("@layer bestiary.theme");
            expect(content).not.toMatch(/\.b-[a-z]/);
        }
    });

    it("keeps BESTIARY_CLASSES 100% synchronized with built dist/index.css", () => {
        const bundleCss = readFileSync(join(distDir, "index.css"), "utf8");
        for (const [key, className] of Object.entries(BESTIARY_CLASSES)) {
            expect(
                bundleCss.includes(`.${className}`),
                `dist/index.css is missing .${className} (contract key: ${key})`
            ).toBe(true);
        }
    });

    it("emits standalone CSS for every component file inside @layer bestiary.components", () => {
        const compDir = join(distDir, "components");
        const files = readdirSync(compDir).filter((f) => f.endsWith(".css"));
        expect(files.length).toBe(55);
        for (const file of files) {
            const content = readFileSync(join(compDir, file), "utf8");
            expect(content).toContain("@layer bestiary.components");
        }
    });

    it("imports every src/components/*.css file in src/index.css", () => {
        const srcCompDir = join(pkgRoot, "src", "components");
        const indexCss = readFileSync(join(pkgRoot, "src", "index.css"), "utf8");
        const files = readdirSync(srcCompDir).filter((f) => f.endsWith(".css"));
        for (const file of files) {
            expect(
                indexCss.includes(`./components/${file}`),
                `src/index.css is missing @import "./components/${file}"`
            ).toBe(true);
        }
    });

    it('uses explicit [data-X="true"], [data-X=""] instead of bare boolean [data-X] selectors', () => {
        const srcCompDir = join(pkgRoot, "src", "components");
        const bareBooleanRe =
            /\[data-(loading|icon-only|dot|interactive|striped|hoverable|bordered|indeterminate|highlighted|today|selected|in-range|outside|filled|half|fluid|raised|disabled|invalid|active|dragging)\]/;
        for (const file of readdirSync(srcCompDir).filter((f) => f.endsWith(".css"))) {
            const raw = readFileSync(join(srcCompDir, file), "utf8");
            const stripped = raw.replace(/\/\*[\s\S]*?\*\//g, "");
            expect(stripped, `bare boolean data-* selector found in ${file}`).not.toMatch(
                bareBooleanRe
            );

            const lines = stripped.split("\n");
            for (let i = 0; i < lines.length; i++) {
                for (const match of lines[i].matchAll(/\[data-([a-z-]+)="true"\]/g)) {
                    const attr = `data-${match[1]}`;
                    const windowText = lines
                        .slice(Math.max(0, i - 1), Math.min(lines.length, i + 3))
                        .join(" ");
                    expect(
                        windowText.includes(`[${attr}=""]`),
                        `${file}:${i + 1} has [${attr}="true"] without paired [${attr}=""]`
                    ).toBe(true);
                }
            }
        }
    });

    it("enforces ARCHITECTURE.md z-index scale, closed modal/drawer hiding, and orthogonal compact density", () => {
        const tokensCss = readFileSync(join(distDir, "tokens.css"), "utf8");
        const indexCss = readFileSync(join(distDir, "index.css"), "utf8");
        expect(tokensCss).toContain(":where(:root)");
        expect(indexCss).toContain(":where(:root)");
        expect(tokensCss).toContain("--b-z-sticky:1000");
        expect(tokensCss).toContain("--b-z-drawer:1020");
        expect(tokensCss).toContain("--b-z-modal:1030");
        expect(tokensCss).toContain("--b-z-dropdown:1040");

        const modalCss = readFileSync(join(distDir, "components", "modal.css"), "utf8");
        expect(modalCss).toContain("height:fit-content");
        expect(modalCss).toContain("display:none");

        const compactCss = readFileSync(join(distDir, "themes", "compact.css"), "utf8");
        expect(compactCss).toContain("[data-density=compact]");
    });

    it("supports full xs..xl size scale and SVG half-star ratings", () => {
        for (const comp of [
            "select.css",
            "segmented.css",
            "pagination.css",
            "switch.css",
            "checkbox.css",
        ]) {
            const css = readFileSync(join(distDir, "components", comp), "utf8");
            expect(css, `${comp} missing data-size=xs`).toContain("[data-size=xs]");
            expect(css, `${comp} missing data-size=xl`).toContain("[data-size=xl]");
        }

        const ratingCss = readFileSync(join(distDir, "components", "rating.css"), "utf8");
        expect(ratingCss).toContain(":has(svg)");
        expect(ratingCss).toContain("mask-image:");
    });

    it("compiles CSS Nesting (&) for Safari 16.4 / Firefox 121 and includes forced-colors, prefers-contrast, print, and RTL fallbacks", () => {
        const indexCss = readFileSync(join(distDir, "index.css"), "utf8");
        expect(indexCss).not.toMatch(/&\[|&:|&>/);
        expect(indexCss).not.toContain("--lightningcss-");
        expect(indexCss).not.toMatch(/\[data-theme=["']?high-contrast["']?\]/);
        expect(indexCss).toContain("oklch(");
        expect(indexCss).toContain("color-mix(");
        expect(indexCss).toContain("@media (forced-colors:active)");
        expect(indexCss).toContain("@media (prefers-contrast:more)");
        expect(indexCss).toContain("@media print");
        expect(indexCss).toContain("[dir=rtl]");

        for (const comp of [
            "progress.css",
            "meter.css",
            "skeleton.css",
            "slider.css",
            "tabs.css",
            "segmented.css",
            "rating.css",
            "tooltip.css",
            "dropdown.css",
            "select.css",
            "avatar.css",
            "tree.css",
            "nav-menu.css",
            "command.css",
        ]) {
            const css = readFileSync(join(distDir, "components", comp), "utf8");
            expect(css, `${comp} missing forced-colors support`).toContain(
                "@media (forced-colors:active)"
            );
            expect(css, `${comp} contains dead [data-theme=high-contrast]`).not.toMatch(
                /\[data-theme=["']?high-contrast["']?\]/
            );
        }

        const selectCss = readFileSync(join(distDir, "components", "select.css"), "utf8");
        expect(selectCss).toContain("max(24px,");

        const contractFiles = readdirSync(join(distDir, "contract"));
        expect(contractFiles.filter((f) => f.endsWith(".map"))).toEqual([]);
    });

    it("emits components-only dist/components.css without inlined styles-core layers", () => {
        const componentsCss = readFileSync(join(distDir, "components.css"), "utf8");
        expect(componentsCss.startsWith(BESTIARY_LAYER_PREAMBLE)).toBe(true);
        const body = componentsCss.slice(BESTIARY_LAYER_PREAMBLE.length);
        expect(body).toContain("@layer bestiary.components");
        expect(body).not.toContain("@layer bestiary.reset");
        expect(body).not.toContain("@layer bestiary.tokens");
        expect(body).not.toContain("@layer bestiary.base");
        for (const className of Object.values(BESTIARY_CLASSES)) {
            expect(body).toContain(`.${className}`);
        }
    });

    it("generates valid IDE autocomplete metadata (web-types.json and VS Code custom data)", () => {
        const webTypes = JSON.parse(readFileSync(join(distDir, "web-types.json"), "utf8"));
        expect(webTypes.name).toBe("@bestiary-ui/styles");
        expect(webTypes.contributions.css.classes.length).toBe(
            Object.keys(BESTIARY_CLASSES).length
        );
        expect(webTypes.contributions.html.attributes.length).toBeGreaterThanOrEqual(20);
        expect(webTypes.contributions.css.properties.length).toBeGreaterThan(40);

        const vscodeHtml = JSON.parse(
            readFileSync(join(distDir, "vscode.html-custom-data.json"), "utf8")
        );
        expect(vscodeHtml.version).toBe(1.1);
        const themeAttr = vscodeHtml.globalAttributes.find(
            (a: { name: string }) => a.name === "data-theme"
        );
        expect(themeAttr.values.map((v: { name: string }) => v.name)).toEqual([
            "light",
            "dark",
            "system",
        ]);
        const contrastAttr = vscodeHtml.globalAttributes.find(
            (a: { name: string }) => a.name === "data-contrast"
        );
        expect(contrastAttr.values.map((v: { name: string }) => v.name)).toEqual([
            "normal",
            "high",
        ]);
        const densityAttr = vscodeHtml.globalAttributes.find(
            (a: { name: string }) => a.name === "data-density"
        );
        expect(densityAttr.values.map((v: { name: string }) => v.name)).toEqual([
            "normal",
            "compact",
        ]);
        expect(
            vscodeHtml.globalAttributes.some((a: { name: string }) => a.name === "data-variant")
        ).toBe(true);
        expect(
            vscodeHtml.globalAttributes.some((a: { name: string }) => a.name === "data-accent")
        ).toBe(true);
        expect(
            vscodeHtml.globalAttributes.some((a: { name: string }) => a.name === "data-radius")
        ).toBe(true);
        const dataLabelAttr = vscodeHtml.globalAttributes.find(
            (a: { name: string }) => a.name === "data-label"
        );
        expect(dataLabelAttr).toBeDefined();
        expect(dataLabelAttr.values).toBeUndefined();

        const webTypesLabel = webTypes.contributions.html.attributes.find(
            (a: { name: string }) => a.name === "data-label"
        );
        expect(webTypesLabel?.value?.type).toBe("string");

        const vscodeCss = JSON.parse(
            readFileSync(join(distDir, "vscode.css-custom-data.json"), "utf8")
        );
        expect(vscodeCss.version).toBe(1.1);
        for (const expectedToken of [
            "--b-color-primary",
            "--b-hc-ring-color",
            "--b-progress-value",
            "--b-meter-value",
            "--b-color-value",
            "--b-color-hue-value",
        ]) {
            expect(
                vscodeCss.properties.some((p: { name: string }) => p.name === expectedToken),
                `Missing ${expectedToken} in vscode.css-custom-data.json`
            ).toBe(true);
        }
    });

    it("has no @apply directives and no dependency on @bestiary-ui/styles-utils", () => {
        const pkgJson = JSON.parse(readFileSync(join(pkgRoot, "package.json"), "utf8"));
        const allDeps = {
            ...pkgJson.dependencies,
            ...pkgJson.devDependencies,
            ...pkgJson.peerDependencies,
        };
        expect(
            Object.keys(allDeps).some(
                (d) => d.includes("bestiary-ui/utils") || d.includes("bestiary-ui/styles-utils")
            )
        ).toBe(false);

        for (const file of collectCssFiles(distDir)) {
            const content = readFileSync(file, "utf8");
            expect(content).not.toMatch(/@apply\b/);
        }
    });
});
