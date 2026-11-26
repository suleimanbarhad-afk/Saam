import { describe, expect, it } from "vitest";
import { articles } from "./articles";
import { projects } from "./projects";

describe("content contracts", () => {
  it("uses unique project slugs", () => {
    expect(new Set(projects.map((project) => project.slug)).size).toBe(
      projects.length,
    );
  });

  it("includes the required project set", () => {
    expect(projects.map((project) => project.slug).sort()).toEqual([
      "hostel-management-system",
      "stocksense-ai",
      "unimind",
    ]);
  });

  it("uses unique article slugs and draft metadata", () => {
    expect(new Set(articles.map((article) => article.slug)).size).toBe(
      articles.length,
    );
    expect(articles.every((article) => article.date === "Draft")).toBe(true);
  });

  it("includes all five requested article topics", () => {
    expect(articles.map((article) => article.slug).sort()).toEqual([
      "building-my-first-full-stack-application",
      "introduction-to-cloud-computing-with-aws",
      "learning-python-from-zero-to-hero",
      "lessons-learned-from-building-unimind",
      "understanding-data-pipelines-in-machine-learning",
    ]);
  });
});
