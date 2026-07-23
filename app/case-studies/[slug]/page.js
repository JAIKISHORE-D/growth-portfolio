import projects from '@/data/projects.json';
import profile from '@/data/profile.json';
import { notFound } from 'next/navigation';
import CaseStudyClient from './CaseStudyClient';

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Case Study Not Found' };
  return {
    title: `${project.title} — Case Study | ${profile.name}`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project || !project.caseStudy) notFound();
  return <CaseStudyClient project={project} />;
}
