import { useEffect, useState } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassInput } from '../../components/ui/GlassInput';
import { useSSE } from '../../hooks/useSSE';

export function AdminHero() {
  const [hero, setHero] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadHero();
  }, []);

  useSSE('/sse/admin', (event) => {
    if (event.type === 'site.updated') {
      loadHero();
    }
  });

  const loadHero = () => {
    fetch('/api/admin/hero', { credentials: 'include' })
      .then((res) => res.json())
      .then(setHero);
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(hero),
      });
      if (res.ok) {
        alert('Hero section saved successfully!');
      }
    } catch (error) {
      console.error('Error saving hero:', error);
      alert('Error saving hero section');
    } finally {
      setLoading(false);
    }
  };

  if (!hero) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Hero Section</h1>
      <GlassCard>
        <div className="space-y-6">
          <GlassInput
            label="Title"
            value={hero.title || ''}
            onChange={(e) => setHero({ ...hero, title: e.target.value })}
          />
          <GlassInput
            label="Subtitle"
            value={hero.subtitle || ''}
            onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
          />
          <GlassInput
            label="Primary CTA Text"
            value={hero.ctaPrimary || ''}
            onChange={(e) => setHero({ ...hero, ctaPrimary: e.target.value })}
          />
          <GlassInput
            label="Primary CTA Link"
            value={hero.ctaPrimaryLink || ''}
            onChange={(e) => setHero({ ...hero, ctaPrimaryLink: e.target.value })}
          />
          <GlassInput
            label="Secondary CTA Text"
            value={hero.ctaSecondary || ''}
            onChange={(e) => setHero({ ...hero, ctaSecondary: e.target.value })}
          />
          <GlassInput
            label="Secondary CTA Link"
            value={hero.ctaSecondaryLink || ''}
            onChange={(e) => setHero({ ...hero, ctaSecondaryLink: e.target.value })}
          />
          <GlassButton onClick={handleSave} variant="primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save Hero Section'}
          </GlassButton>
        </div>
      </GlassCard>
    </div>
  );
}

