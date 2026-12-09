import { Hero } from "@/components/Hero";
import { BentoOverview } from "@/components/BentoOverview";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { WritingSection } from "@/components/WritingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactSection } from "@/components/ContactSection";
import { getGitHubStats } from "@/lib/github";
import { getAllPosts } from "@/lib/blog";

export default async function HomePage() {
  const [github, posts] = await Promise.all([
    getGitHubStats(),
    Promise.resolve(getAllPosts()),
  ]);

  return (
    <>
      <Hero />
      <BentoOverview github={github} />
      <ProjectsSection />
      <ExperienceSection />
      <WritingSection posts={posts} />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
