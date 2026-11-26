import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { BlogExplorer } from "@/components/blog/blog-explorer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles and learning notes.",
};

export default function BlogPage() {
  return (
    <PageShell
      eyebrow="Journal"
      title="Technical blog"
      description="Draft articles and technical learning notes. Draft status is shown until content is reviewed and published."
    >
      <BlogExplorer />
    </PageShell>
  );
}
