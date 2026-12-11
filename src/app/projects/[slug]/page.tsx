import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import ThemeToggle from "@/components/ThemeToggle";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? `${project.title} | Rahmet Abdela` : "Project | Rahmet Abdela",
    description: project?.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="case-page">
      <nav className="case-nav">
        <Link href="/#projects"><ArrowLeft size={16} /> Back to selected work</Link>
        <ThemeToggle />
      </nav>
      <header className="case-header">
        <h1>{project.title}</h1>
        <p>{project.category}</p>
        {project.status && <div className="status">{project.status}</div>}
        <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
      </header>
      <div className="case-gallery">
        <div aria-label={`${project.title} project preview`} />
      </div>
      <div className="case-content">
        <section>
          <div>Overview</div>
          <p>{project.description}</p>
        </section>
        <section>
          <div>Technologies</div>
          <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </section>
        <section>
          <div>Repository</div>
          <a className="repository-link" href={project.repository} target="_blank" rel="noreferrer">
            View source on GitHub <ArrowUpRight size={16} />
          </a>
        </section>
      </div>
    </main>
  );
}
