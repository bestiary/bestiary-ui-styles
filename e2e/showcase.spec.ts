import { expect, test } from "@playwright/test";

test.describe("@bestiary-ui/styles Docs & Showcase Portal E2E", () => {
    test.beforeEach(async ({ page }) => {
        await page.goto("/");
    });

    test("renders all 55 components and filters via live search", async ({ page }) => {
        const cards = page.locator("[data-component-card]");
        await expect(cards).toHaveCount(55);

        // Regression check: no unescaped form/dialog tags leaked into card descriptions, and all cards stay inside .docs-grid
        const leakedTags = await page
            .locator(".b-card-header p select, .b-card-header p input, .b-card-header p button")
            .count();
        expect(leakedTags).toBe(0);
        await expect(page.locator("#section-forms .docs-grid > #comp-slider")).toHaveCount(1);
        await expect(page.locator("#section-forms .docs-grid > #comp-input-number")).toHaveCount(1);

        const search = page.locator("#docs-search");
        await search.fill("modal");
        const visibleCards = page.locator("[data-component-card]:not([hidden])");
        expect(await visibleCards.count()).toBeGreaterThanOrEqual(1);
        expect(await visibleCards.count()).toBeLessThan(10);
        await expect(page.locator("#comp-modal")).toBeVisible();

        await search.fill("");
        await expect(page.locator("[data-component-card]:not([hidden])")).toHaveCount(55);
    });

    test("switches Preview | HTML Code tabs and updates live Playground", async ({ page }) => {
        const btnCard = page.locator("#comp-button");
        await btnCard.locator('[data-card-tab="code"]').click();
        await expect(btnCard.locator('[data-card-panel="code"]')).toBeVisible();
        await expect(btnCard.locator('[data-card-panel="preview"]')).toBeHidden();

        const copyBtn = btnCard.locator("[data-copy-code]").first();
        await copyBtn.click();
        await expect(copyBtn).toHaveText("Copied!");

        await btnCard.locator('[data-card-tab="preview"]').click();
        await expect(btnCard.locator('[data-card-panel="preview"]')).toBeVisible();

        // Live playground: toggle fluid on button
        await btnCard.locator('[data-pg-toggle="fluid"]').check();
        await expect(btnCard.locator("[data-pg-target]")).toHaveAttribute("data-fluid", "true");
    });

    test("Interactive Token Studio updates :root tokens live and resets cleanly", async ({
        page,
    }) => {
        const getVar = (name: string) =>
            page.evaluate(
                (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim(),
                name
            );

        const initialPrimary = await getVar("--b-color-primary");
        expect(initialPrimary).toContain("164");

        await page.click('[data-preset-primary="oklch(58% 0.21 25)"]');
        expect(await getVar("--b-color-primary")).toContain("25");

        await page.locator("#studio-radius").fill("1.1");
        await page.locator("#studio-radius").dispatchEvent("input");
        expect(Number.parseFloat(await getVar("--b-radius-md"))).toBeCloseTo(1.1, 1);

        await page.click("#studio-reset");
        expect(await getVar("--b-color-primary")).toContain("164");
        expect(Number.parseFloat(await getVar("--b-radius-md"))).toBeCloseTo(0.5, 1);
    });

    test("applies Emerald Green primary and computed styles across all 4 themes", async ({
        page,
    }) => {
        const getBodyBg = () =>
            page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        const getRootVar = (name: string) =>
            page.evaluate(
                (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim(),
                name
            );

        const defaultBg = await getBodyBg();
        expect(await getRootVar("--b-color-primary")).toContain("164");
        expect(Number.parseFloat(await getRootVar("--b-space-unit"))).toBeCloseTo(0.25, 2);
        expect(await getRootVar("--b-border-width")).toBe("1px");

        await page.locator('.docs-theme-switcher [data-theme-pick="dark"]').click();
        await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
        expect(await getBodyBg()).not.toBe(defaultBg);
        expect(await getRootVar("--b-color-primary")).toContain("68%");

        await page.locator('.docs-theme-switcher [data-theme-pick="high-contrast"]').click();
        await expect(page.locator("html")).toHaveAttribute("data-contrast", "high");
        expect(await getRootVar("--b-border-width")).toBe("2px");
        expect(await getRootVar("--b-color-primary")).toContain("37%");

        await page.locator('.docs-theme-switcher [data-theme-pick="compact"]').click();
        await expect(page.locator("html")).toHaveAttribute("data-density", "compact");
        expect(Number.parseFloat(await getRootVar("--b-space-unit"))).toBeCloseTo(0.2, 2);
    });

    test("opens native <dialog> modal/drawer and reacts via :has() in field & float-label", async ({
        page,
    }) => {
        await page.click("#open-modal");
        await expect(page.locator("#demo-modal")).toBeVisible();
        await page.locator("#demo-modal [data-close-modal]").first().click();
        await expect(page.locator("#demo-modal")).not.toBeVisible();

        await page.click("#open-drawer-right");
        await expect(page.locator("#demo-drawer")).toBeVisible();
        await page.locator("#demo-drawer [data-close-drawer]").first().click();
        await expect(page.locator("#demo-drawer")).not.toBeVisible();

        const invalidLabelColor = await page.evaluate(() => {
            const el = document.querySelector('label[for="inp-err"]');
            return el ? getComputedStyle(el).color : "";
        });
        const normalLabelColor = await page.evaluate(() => {
            const el = document.querySelector('label[for="inp-domain"]');
            return el ? getComputedStyle(el).color : "";
        });
        expect(invalidLabelColor).not.toBe("");
        expect(invalidLabelColor).not.toBe(normalLabelColor);

        const floatLabel = page.locator("#demo-float-label > label");
        const initialTop = await floatLabel.evaluate((el) =>
            Number.parseFloat(getComputedStyle(el).top)
        );
        expect(initialTop).toBeGreaterThan(5);
        await page.fill("#float-input", "Bestiary");
        await page.waitForTimeout(180);
        const floatedTop = await floatLabel.evaluate((el) =>
            Number.parseFloat(getComputedStyle(el).top)
        );
        expect(floatedTop).toBeLessThan(initialTop);
    });

    test("verifies Component Composition and @bestiary-ui/styles-utils @layer cascade", async ({
        page,
    }) => {
        expect(
            await page
                .locator("#comp-input-group > .b-input")
                .evaluate((el) => getComputedStyle(el).borderRadius)
        ).toBe("0px");
        expect(
            await page
                .locator("#comp-btn-group-v")
                .evaluate((el) => getComputedStyle(el).flexDirection)
        ).toBe("column");
        expect(
            await page
                .locator("#comp-avatar-wrap > .b-badge")
                .evaluate((el) => getComputedStyle(el).position)
        ).toBe("absolute");
        expect(
            await page
                .locator("#comp-table-card > .b-card-footer")
                .evaluate((el) => getComputedStyle(el).justifyContent)
        ).toBe("space-between");

        const readBtn = () =>
            page.locator("#utils-compat-btn").evaluate((el) => {
                const cs = getComputedStyle(el);
                return {
                    bg: cs.backgroundColor,
                    fontSize: Number.parseFloat(cs.fontSize),
                    paddingTop: Number.parseFloat(cs.paddingTop),
                    shadow: cs.boxShadow,
                };
            });

        const def = await readBtn();
        expect(def.fontSize).toBeCloseTo(16, 1);
        expect(def.paddingTop).toBeCloseTo(32, 1);
        expect(def.shadow).not.toBe("none");

        await page.locator('.docs-theme-switcher [data-theme-pick="compact"]').click();
        const compact = await readBtn();
        expect(compact.fontSize).toBeCloseTo(14, 1);
        expect(compact.paddingTop).toBeCloseTo(25.6, 1);
    });

    test("has zero horizontal overflow across all 4 themes on Desktop (1280px) and Mobile (390px)", async ({
        page,
    }) => {
        // Desktop
        await page.setViewportSize({ width: 1280, height: 800 });
        for (const theme of ["default", "dark", "high-contrast", "compact"]) {
            await page.locator(`.docs-theme-switcher [data-theme-pick="${theme}"]`).click();
            const overflow = await page.evaluate(
                () => document.documentElement.scrollWidth - document.documentElement.clientWidth
            );
            expect(overflow, `Desktop overflow in theme ${theme}`).toBeLessThanOrEqual(1);
        }

        // Mobile
        await page.setViewportSize({ width: 390, height: 844 });
        await expect(page.locator("#mobile-menu-btn")).toBeVisible();
        await page.click("#mobile-menu-btn");
        await expect(page.locator("#mobile-nav-drawer")).toBeVisible();
        await page.locator("#mobile-nav-drawer [data-close-mobile-nav]").click();
        await expect(page.locator("#mobile-nav-drawer")).not.toBeVisible();

        const mobileOverflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(mobileOverflow, "Mobile horizontal overflow").toBeLessThanOrEqual(1);
    });

    test("regression: data-loading='false', closed non-dialog modal, and dark + compact density", async ({
        page,
    }) => {
        // 1. data-loading="false" must NOT trigger loading state on .b-btn
        const loadingFalseOpacity = await page.evaluate(() => {
            const btn = document.createElement("button");
            btn.className = "b-btn";
            btn.setAttribute("data-loading", "false");
            document.body.appendChild(btn);
            const opacity = getComputedStyle(btn).opacity;
            btn.remove();
            return opacity;
        });
        expect(loadingFalseOpacity).toBe("1");

        // 2. Closed non-<dialog> .b-modal must be display: none
        const closedModalDisplay = await page.evaluate(() => {
            const el = document.createElement("div");
            el.className = "b-modal";
            el.setAttribute("data-state", "closed");
            document.body.appendChild(el);
            const display = getComputedStyle(el).display;
            el.remove();
            return display;
        });
        expect(closedModalDisplay).toBe("none");

        // 3. Orthogonal dark + compact (data-theme="dark" data-density="compact")
        await page.evaluate(() => {
            document.documentElement.setAttribute("data-theme", "dark");
            document.documentElement.setAttribute("data-density", "compact");
        });
        const spaceUnit = await page.evaluate(() =>
            Number.parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue("--b-space-unit")
            )
        );
        expect(spaceUnit).toBeCloseTo(0.2, 2);
    });
});
