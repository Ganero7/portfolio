import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectDetail from "@/components/ProjectDetail";
import { getProject, projects } from "@/content/projects";

type Params = { slug: string };

// Erzeugt statische Seiten für alle Projekte aus content/projects.ts (ein Eintrag pro slug).
export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

// Pro-Projekt SEO-Metadaten.
export function generateMetadata({ params }: { params: Params }): Metadata {
  const project = getProject(params.slug);
  if (!project) return { title: "Projekt nicht gefunden" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
    },
  };
}

export default function ProjectPage({ params }: { params: Params }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <>
      <Header />
      <main>
        <ProjectDetail project={project} />
      </main>
      <Footer />
    </>
  );
}
