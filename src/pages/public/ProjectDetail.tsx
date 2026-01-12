import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassBadge } from '../../components/ui/GlassBadge';

export function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState<any>(null);

  useEffect(() => {
    if (slug) {
      fetch(`/api/public/projects/${slug}`)
        .then((res) => res.json())
        .then(setProject);
    }
  }, [slug]);

  if (!project) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="container mx-auto px-6 py-20 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Link to="/projects" className="text-accent hover:underline mb-6 inline-block">
          ← Back to Projects
        </Link>

        <GlassCard className="mb-6">
          {project.pinned && (
            <GlassBadge variant="primary" className="mb-4">
              Pinned
            </GlassBadge>
          )}
          <h1 className="text-4xl font-bold mb-4">{project.title}</h1>
          <p className="text-xl text-gray-400 mb-6">{project.shortDescription}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techStack.split(',').map((tech: string) => (
              <GlassBadge key={tech}>{tech.trim()}</GlassBadge>
            ))}
          </div>
          <div className="flex gap-4">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <GlassButton variant="primary">View on GitHub</GlassButton>
              </a>
            )}
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                <GlassButton>Live Demo</GlassButton>
              </a>
            )}
          </div>
        </GlassCard>

        <GlassCard>
          <div className="prose prose-invert max-w-none">
            <ReactMarkdown>{project.fullDescription}</ReactMarkdown>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

