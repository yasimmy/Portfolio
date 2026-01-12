import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard } from '../../components/ui/GlassCard';
import { useSSE } from '../../hooks/useSSE';

export function AdminDashboard() {
  const [stats, setStats] = useState({
    projects: 0,
    skills: 0,
    pages: 0,
    changelog: 0,
  });

  useEffect(() => {
    Promise.all([
      fetch('/api/admin/projects').then((r) => r.json()),
      fetch('/api/admin/skills').then((r) => r.json()),
      fetch('/api/admin/pages').then((r) => r.json()),
      fetch('/api/admin/changelog').then((r) => r.json()),
    ]).then(([projects, skills, pages, changelog]) => {
      setStats({
        projects: projects.length,
        skills: skills.length,
        pages: pages.length,
        changelog: changelog.length,
      });
    });
  }, []);

  useSSE('/sse/admin', (event) => {
    if (event.type === 'projects.changed' || event.type === 'skills.changed') {
      // Refresh stats
      Promise.all([
        fetch('/api/admin/projects').then((r) => r.json()),
        fetch('/api/admin/skills').then((r) => r.json()),
        fetch('/api/admin/pages').then((r) => r.json()),
        fetch('/api/admin/changelog').then((r) => r.json()),
      ]).then(([projects, skills, pages, changelog]) => {
        setStats({
          projects: projects.length,
          skills: skills.length,
          pages: pages.length,
          changelog: changelog.length,
        });
      });
    }
  });

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.projects}</div>
          <div className="text-gray-400 mb-4">Projects</div>
          <Link to="/admin/projects" className="text-accent hover:underline text-sm">
            Manage →
          </Link>
        </GlassCard>
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.skills}</div>
          <div className="text-gray-400 mb-4">Skills</div>
          <Link to="/admin/skills" className="text-accent hover:underline text-sm">
            Manage →
          </Link>
        </GlassCard>
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.pages}</div>
          <div className="text-gray-400 mb-4">Pages</div>
          <Link to="/admin/pages" className="text-accent hover:underline text-sm">
            Manage →
          </Link>
        </GlassCard>
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.changelog}</div>
          <div className="text-gray-400 mb-4">Changelog Entries</div>
          <Link to="/admin/changelog" className="text-accent hover:underline text-sm">
            Manage →
          </Link>
        </GlassCard>
      </div>
    </div>
  );
}

