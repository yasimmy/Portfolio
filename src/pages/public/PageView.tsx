import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { GlassCard } from '../../components/ui/GlassCard';

export function PageView() {
  const { slug } = useParams();
  const [page, setPage] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);

  useEffect(() => {
    if (slug) {
      Promise.all([
        fetch(`/api/public/pages/${slug}`).then((r) => r.json()),
        fetch('/api/public/settings').then((r) => r.json()),
      ]).then(([pageData, settingsData]) => {
        setPage(pageData);
        setSettings(settingsData);
      });
    }
  }, [slug]);

  if (!page) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const isContact = slug === 'contacts';

  return (
    <div className="container mx-auto px-6 py-20 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <GlassCard className="relative overflow-hidden group">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-accent/15 to-purple-500/15 rounded-full blur-3xl -z-10 group-hover:opacity-80 transition-opacity" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl -z-10" />
          
          {/* Animated border glow */}
          <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent/20 via-purple-500/20 to-blue-600/20 blur-xl" />
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative z-10"
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <motion.div
                className="w-1.5 h-12 bg-gradient-to-b from-accent via-blue-500 to-purple-500 rounded-full"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              />
              <div>
                {isContact && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="text-sm text-accent font-semibold uppercase tracking-wider mb-1"
                  >
                    Let's Connect
                  </motion.div>
                )}
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-gray-200 to-gray-300 bg-clip-text text-transparent">
                  {page.title}
                </h1>
              </div>
            </div>

            {/* Content with improved styling */}
            <div className="prose prose-invert max-w-none mb-8">
              <div className="text-gray-300 leading-relaxed space-y-4 text-lg">
                <ReactMarkdown
                  components={{
                    p: ({ children }) => (
                      <p className="mb-4 text-gray-300 leading-relaxed">{children}</p>
                    ),
                    strong: ({ children }) => (
                      <strong className="text-white font-semibold">{children}</strong>
                    ),
                    em: ({ children }) => (
                      <em className="text-gray-200 italic">{children}</em>
                    ),
                    a: ({ href, children }) => (
                      <a href={href} className="text-accent hover:text-blue-400 underline transition-colors">
                        {children}
                      </a>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                        {children}
                      </ul>
                    ),
                    li: ({ children }) => (
                      <li className="text-gray-300">{children}</li>
                    ),
                  }}
                >
                  {page.content}
                </ReactMarkdown>
              </div>
            </div>

            {/* Contact Info - Smaller cards */}
            {isContact && settings && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-12 pt-8 border-t border-white/10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1 h-6 bg-gradient-to-b from-accent to-blue-600 rounded-full" />
                  <h3 className="text-xl font-bold text-white">Get in Touch</h3>
                </div>
                
                <div className="grid md:grid-cols-3 gap-3">
                  {settings.email && (
                    <motion.a
                      href={`mailto:${settings.email}`}
                      className="group glass-card p-4 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
                      whileHover={{ y: -2 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-blue-600/20 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                          ✉️
                        </div>
                        <div className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Email</div>
                        <div className="text-white text-sm font-medium group-hover:text-accent transition-colors break-all">
                          {settings.email}
                        </div>
                      </div>
                    </motion.a>
                  )}
                  
                  {settings.github && (
                    <motion.a
                      href={settings.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group glass-card p-4 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
                      whileHover={{ y: -2 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                          💻
                        </div>
                        <div className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">GitHub</div>
                        <div className="text-white text-sm font-medium group-hover:text-purple-400 transition-colors">
                          View Profile →
                        </div>
                      </div>
                    </motion.a>
                  )}
                  
                  {settings.telegram && (
                    <motion.a
                      href={`https://t.me/${settings.telegram.replace('@', '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group glass-card p-4 hover:scale-[1.02] transition-all duration-300 relative overflow-hidden"
                      whileHover={{ y: -2 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="relative z-10">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-xl mb-3 group-hover:scale-110 transition-transform">
                          ✈️
                        </div>
                        <div className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">Telegram</div>
                        <div className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors">
                          {settings.telegram}
                        </div>
                      </div>
                    </motion.a>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
