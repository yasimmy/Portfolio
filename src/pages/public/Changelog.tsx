import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassBadge } from '../../components/ui/GlassBadge';

export function Changelog() {
  const [changelog, setChangelog] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/public/changelog')
      .then((res) => res.json())
      .then(setChangelog);
  }, []);

  const groupedByVersion = changelog.reduce((acc, item) => {
    if (!acc[item.version]) {
      acc[item.version] = [];
    }
    acc[item.version].push(item);
    return acc;
  }, {} as Record<string, any[]>);

  const getTypeVariant = (type: string) => {
    switch (type) {
      case 'feature':
        return 'primary';
      case 'fix':
        return 'success';
      case 'breaking':
        return 'danger';
      default:
        return 'default';
    }
  };

  return (
    <div className="container mx-auto px-6 py-20 max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <h1 className="text-5xl font-bold mb-4">Changelog</h1>
        <p className="text-xl text-gray-400">Recent updates and improvements</p>
      </motion.div>

      <div className="space-y-8">
        {Object.entries(groupedByVersion).map(([version, items], versionIndex) => (
          <motion.div
            key={version}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: versionIndex * 0.1 }}
          >
            <GlassCard>
              <div className="flex items-center gap-4 mb-6">
                <h2 className="text-3xl font-bold">v{version}</h2>
                <GlassBadge variant="default">{items.length} updates</GlassBadge>
              </div>
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="border-l-2 border-accent/30 pl-4">
                    <div className="flex items-center gap-2 mb-2">
                      <GlassBadge variant={getTypeVariant(item.type)}>
                        {item.type}
                      </GlassBadge>
                      {item.pinned && (
                        <GlassBadge variant="primary">Pinned</GlassBadge>
                      )}
                      <h3 className="font-semibold">{item.title}</h3>
                    </div>
                    <p className="text-gray-400">{item.description}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

