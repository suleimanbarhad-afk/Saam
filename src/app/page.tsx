import { Header } from "@/components/layout/header";
import { Hero } from "@/components/home/hero";
import { AboutPreview } from "@/components/home/about-preview";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { TechnologyStack } from "@/components/home/technology-stack";
import { LatestArticles } from "@/components/home/latest-articles";
import { CallToAction } from "@/components/home/call-to-action";
import { Footer } from "@/components/layout/footer";
import { StructuredData } from "@/components/seo/structured-data";

export default function Home() {
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Suleiman Osman Dahir",
          alternateName: "Suleiman",
          description:
            "Computer Science graduate interested in software engineering and emerging technologies.",
          knowsAbout: [
            "Software Engineering",
            "Full-Stack Development",
            "Python",
            "Machine Learning",
            "Artificial Intelligence",
            "Cloud Computing",
            "Data Engineering",
          ],
        }}
      />
      <Header />
      <main id="main-content">
        <Hero />
        <AboutPreview />
        <FeaturedProjects />
        <TechnologyStack />
        <LatestArticles />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
