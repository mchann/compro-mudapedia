import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/landing";
import { ProjectDetailView } from "@/components/ProjectDetailView";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);

  if (idx === -1) {
    notFound();
  }

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return <ProjectDetailView project={project} nextProject={nextProject} />;
}
