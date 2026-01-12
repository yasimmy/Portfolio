import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { SkillCard } from '../../components/public/SkillCard';

export function Home() {
  const [hero, setHero] = useState<any>(null);
  const [skills, setSkills] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/public/hero').then((r) => r.json()),
      fetch('/api/public/skills').then((r) => r.json()),
      fetch('/api/public/projects').then((r) => r.json()),
      fetch('/api/public/settings').then((r) => r.json()),
    ]).then(([heroData, skillsData, projectsData, settingsData]) => {
      setHero(heroData);
      setSkills(skillsData);
      setProjects(projectsData.filter((p: any) => p.pinned).slice(0, 3));
      setSettings(settingsData);
    });
  }, []);

  if (!hero) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="container mx-auto px-6 py-20">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-32 relative"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
        
        <motion.h1 
          className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {hero.title}
        </motion.h1>
        <motion.p 
          className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {hero.subtitle}
        </motion.p>
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Link to={hero.ctaPrimaryLink || '/projects'}>
            <GlassButton variant="primary" className="min-w-[180px]">
              {hero.ctaPrimary}
            </GlassButton>
          </Link>
          <Link to={hero.ctaSecondaryLink || '/p/contacts'}>
            <GlassButton className="min-w-[180px]">
              {hero.ctaSecondary}
            </GlassButton>
          </Link>
        </motion.div>
      </motion.section>

      {/* Skills Section */}
      {skills.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-32 relative"
        >
          {/* Background decoration */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-gradient-to-b from-accent/5 to-transparent rounded-full blur-3xl -z-10" />
          
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="inline-block mb-4"
            >
              <span className="text-sm text-accent font-semibold uppercase tracking-wider">
                Technical Skills
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent"
            >
              Skills & Expertise
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 text-lg max-w-2xl mx-auto"
            >
              Technologies and tools I work with to build amazing experiences
            </motion.p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {skills.map((skill, index) => (
              <SkillCard key={skill.id} skill={skill} index={index} />
            ))}
          </div>
        </motion.section>
      )}

      {/* Featured Projects */}
      {projects.length > 0 && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-32"
        >
          <div className="flex items-center justify-between mb-12">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
            >
              Featured Projects
            </motion.h2>
            <Link 
              to="/projects" 
              className="group relative glass-button-primary px-6 py-3 flex items-center gap-2 overflow-hidden"
            >
              <span className="relative z-10 font-medium">View All</span>
              <motion.span
                className="relative z-10"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent/30 to-blue-600/30"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
              >
                <GlassCard delay={index * 0.1} className="h-full group">
                  <Link to={`/projects/${project.slug}`} className="block h-full">
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 mb-4 leading-relaxed">
                      {project.shortDescription}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.techStack.split(',').map((tech: string) => (
                        <span
                          key={tech}
                          className="glass-badge text-xs hover:bg-accent/20 transition-colors"
                        >
                          {tech.trim()}
                        </span>
                      ))}
                    </div>
                  </Link>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      {/* About Section */}
      {settings?.aboutMe && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mb-32"
        >
          <GlassCard className="relative overflow-hidden group">
            {/* Decorative gradients */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-accent/15 to-purple-500/15 rounded-full blur-3xl -z-10 group-hover:opacity-80 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl -z-10" />
            
            {/* Animated border gradient */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent/20 via-purple-500/20 to-blue-600/20 blur-xl" />
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="relative z-10"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <motion.div
                  className="w-1.5 h-12 bg-gradient-to-b from-accent via-blue-500 to-purple-500 rounded-full"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 0.9, duration: 0.5 }}
                />
                <div>
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.95 }}
                    className="text-sm text-accent font-semibold uppercase tracking-wider mb-1"
                  >
                    Personal Story
                  </motion.div>
                  <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent">
                    About Me
                  </h2>
                </div>
              </div>

              {/* Content */}
              <div className="prose prose-invert max-w-none">
                {settings.aboutMe.split('\n\n').map((paragraph: string, index: number) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    className="relative pl-6 mb-6 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-accent/50 before:to-transparent"
                  >
                    <p className="text-gray-300 leading-relaxed text-lg">
                      {paragraph}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </GlassCard>
        </motion.section>
      )}
    </div>
  );
}

