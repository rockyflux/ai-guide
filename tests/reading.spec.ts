import { test, expect } from "@playwright/test";
import { parts } from "../.vitepress/book.mjs";

test("home, contents, stable deep links and source edit link", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("./");
  await expect(page.locator("#book-title")).toBeVisible();
  await page.getByRole("link", { name: "浏览全书目录" }).click();
  await expect(page.locator(".contents-part")).toHaveCount(parts.length);
  await page
    .locator(".contents-part")
    .filter({ hasText: "AI 编程入门与选型篇" })
    .getByRole("link", { name: /全流程总览/ })
    .first()
    .click();
  await page.reload();
  await expect(page.locator(".vp-doc h1")).toContainText("全流程总览");
  await expect(
    page.getByRole("link", { name: "在 GitHub 上完善本页" }),
  ).toHaveAttribute("href", /\/edit\/main\/programming\//);
  await expect(page.locator(".pager-link.next")).toHaveAttribute(
    "href",
    /programming\/leaderboard.html$/,
  );
  expect(errors).toEqual([]);
});

for (const query of ["全流程", "Skills", "Cursor"]) {
  test(`local search: ${query}`, async ({ page }) => {
    await page.goto("./");
    await page.getByRole("button", { name: "搜索全书" }).click();
    await page.locator("#localsearch-input").fill(query);
    const result = page.locator(".VPLocalSearchBox .result").first();
    await expect(result).toBeVisible();
    await result.click();
    await expect(page.locator(".vp-doc h1")).toBeVisible();
    expect(page.url()).toContain(process.env.SITE_BASE || "/ai-guide/");
  });
}

test("reading controls, image viewer and resume", async ({ page }) => {
  await page.goto("programming/full-pipeline.html");
  await page.getByRole("button", { name: "大号字" }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-reading-size",
    "large",
  );
  const heading = page.locator(".vp-doc h2").nth(1);
  await heading.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      page.evaluate(
        () => JSON.parse(localStorage.getItem("aiguide:last") || "{}").href,
      ),
    )
    .toContain("#");
  await page.goto("./");
  await expect(page.locator(".continue-reading")).toBeVisible();
  await page.locator(".continue-reading").click();
  await expect(page.locator(".vp-doc h1")).toContainText("全流程总览");
  await expect(page.getByRole("button", { name: "大号字" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  const img = page.locator('.vp-doc img[role="button"]').first();
  if (await img.count()) {
    await img.scrollIntoViewIfNeeded();
    await img.click();
    await expect(page.getByRole("dialog", { name: "图片预览" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: "图片预览" }),
    ).not.toBeVisible();
  }
});

test("mobile navigation and readable width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("./");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("link", { name: "开始阅读", exact: false }).click();
  await page.getByRole("button", { name: "全书目录" }).click();
  await expect(page.locator(".VPSidebar")).toBeVisible();
  const guide = page
    .locator(".VPSidebar")
    .getByRole("link", { name: "阅读指南", exact: true });
  // 侧栏可滚动；篇章变多后链接常在视口外，需滚到侧栏容器内再点。
  await guide.evaluate((el) => {
    el.scrollIntoView({ block: "center", inline: "nearest" });
  });
  await guide.click();
  await expect(page.locator(".vp-doc h1")).toHaveText("阅读指南");
});

test("desktop and dark reading previews", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("./");
  await page.goto("programming/full-pipeline.html");
  await page.getByRole("switch", { name: "切换深色主题" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

for (const [route, source, title, part, sidebarVisible = true] of [
  ["programming/ccg-workflow.html", "agent/ccg-workflow.md", "多 Agent 协作工作流", "Agent 工程篇"],
  ["resources/ai-dev-notes.html", "agent/ai-dev-notes.md", "Agent 日常开发实践", "Agent 工程篇"],
  ["practice/wsl.html", "programming/wsl.md", "WSL 开发环境", "AI 编程入门与选型篇", false],
  ["practice/best-practices.html", "practice/claude-code.md", "Claude Code 实战上手指南", "Coding Agent 上手实战篇"],
  ["programming/vb-code-tool.html", "programming/coding-tools.md", "IDE 与编程工具", "AI 编程入门与选型篇"],
]) {
  test(`migrated chapter keeps deep link and edit source: ${route}`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await page.reload();
    await expect(page.locator(".vp-doc h1")).toContainText(title);
    await expect(page.getByRole("link", { name: "在 GitHub 上完善本页" }))
      .toHaveAttribute("href", `https://github.com/rockyflux/ai-guide/edit/main/${source}`);
    if (!sidebarVisible) return;
    const group = page.locator(".VPSidebar .group").filter({ hasText: part });
    await expect(group.locator(".is-active > .item > a")).toContainText(title);
  });
}
