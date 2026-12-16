import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bySource,
  getPage,
  pages,
  parts,
  readingOrder,
  resolveBookLink,
  sidebar,
} from "../.vitepress/book.mjs";

const migrations = [
  ["agent/ccg-workflow.md", "programming/ccg-workflow", "agent"],
  ["agent/ai-dev-notes.md", "resources/ai-dev-notes", "agent"],
  ["programming/wsl.md", "practice/wsl", "programming"],
  ["practice/claude-code.md", "practice/best-practices", "practice"],
  ["programming/coding-tools.md", "programming/vb-code-tool", "programming"],
];

test("eight parts have distinct reader-facing names", () => {
  assert.deepEqual(parts.map((part) => part.title), [
    "AI 编程入门与选型篇",
    "Agent 工具篇",
    "Agent 工程篇",
    "Coding Agent 上手实战篇",
    "Vibe Coding 项目实战篇",
    "场景实战篇",
    "学习资源篇",
    "应用选型篇",
  ]);
});

for (const [source, route, partId] of migrations) {
  test(`${source}: correct ownership and stable public URL`, () => {
    const page = bySource.get(source);
    assert.ok(page, `Missing migrated source: ${source}`);
    const part = parts.find((part) => part.id === partId);
    assert.ok(part.pages.includes(page));
    assert.equal(page.href, `/${route}.html`);
    assert.equal(getPage(`${route}.md`), page);
    const inSidebar = sidebar
      .find((group) => group.text === part.title)
      .items.some((item) => item.link === page.href);
    if (page.hidden) {
      assert.ok(!readingOrder.includes(page));
      assert.ok(!inSidebar);
    } else {
      assert.ok(readingOrder.includes(page));
      assert.ok(inSidebar);
    }
  });

  test(`${source}: old and new Markdown links keep query and fragment`, () => {
    for (const target of [source, `${route}.md`]) {
      for (const prefix of ["/", "../"]) {
        assert.equal(
          resolveBookLink(`${prefix}${target}?from=guide#details`, "website/reading-guide.md"),
          `/${route}.html?from=guide#details`,
        );
      }
    }
  });
}

test("Rules and Workflow are visible in the engineering reading sequence", () => {
  const engineering = parts.find((part) => part.id === "agent");
  assert.deepEqual(engineering.pages.filter((page) => !page.hidden).map((page) => page.slug), [
    "prompt", "rules", "skills", "mcp", "hooks", "subagents", "workflow",
    "ccg-workflow", "ai-dev-notes",
  ]);
});

test("WSL stays published but off the programming sidebar", () => {
  const page = bySource.get("programming/wsl.md");
  assert.ok(page.hidden);
  assert.equal(page.href, "/practice/wsl.html");
  assert.ok(!readingOrder.includes(page));
  const programming = sidebar.find((group) => group.text === "AI 编程入门与选型篇");
  assert.ok(!programming.items.some((item) => item.link === page.href));
});

test("migration keeps a single page per source and public route", () => {
  assert.equal(pages.length, 69);
  assert.equal(new Set(pages.map((page) => page.route)).size, pages.length);
  assert.equal(new Set(pages.map((page) => page.source)).size, pages.length);
});
