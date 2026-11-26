"use cache";

import fs from "node:fs/promises";
import path from "node:path";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { mdxComponents } from "@/components/blog/mdx-components";

export async function readBlogSource(slug: string): Promise<string> {
  return fs.readFile(
    path.join(process.cwd(), "src", "content", "blog", `${slug}.mdx`),
    "utf8",
  );
}

export async function compileBlogArticle(slug: string) {
  const source = await readBlogSource(slug);
  return compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        rehypePlugins: [[rehypePrettyCode, { theme: "github-dark" }]],
      },
      parseFrontmatter: true,
    },
  });
}
