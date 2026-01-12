import { useEffect, useState } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassInput } from '../../components/ui/GlassInput';
import { GlassTextarea } from '../../components/ui/GlassTextarea';
import { GlassButton } from '../../components/ui/GlassButton';

export function AdminSettings() {
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings')
      .then((res) => res.json())
      .then(setSettings);
  }, []);

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        alert('Settings saved successfully!');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      alert('Error saving settings');
    } finally {
      setLoading(false);
    }
  };

  if (!settings) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Site Settings</h1>
      <GlassCard>
        <div className="space-y-6">
          <GlassInput
            label="Site Name"
            value={settings.siteName || ''}
            onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
          />
          <GlassInput
            label="Meta Title"
            value={settings.metaTitle || ''}
            onChange={(e) => setSettings({ ...settings, metaTitle: e.target.value })}
          />
          <GlassTextarea
            label="Meta Description"
            value={settings.metaDescription || ''}
            onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
          />
          <GlassTextarea
            label="About Me"
            value={settings.aboutMe || ''}
            onChange={(e) => setSettings({ ...settings, aboutMe: e.target.value })}
          />
          <GlassInput
            label="Email"
            type="email"
            value={settings.email || ''}
            onChange={(e) => setSettings({ ...settings, email: e.target.value })}
          />
          <GlassInput
            label="GitHub"
            value={settings.github || ''}
            onChange={(e) => setSettings({ ...settings, github: e.target.value })}
          />
          <GlassInput
            label="Telegram"
            value={settings.telegram || ''}
            onChange={(e) => setSettings({ ...settings, telegram: e.target.value })}
          />
          <GlassButton onClick={handleSave} variant="primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save Settings'}
          </GlassButton>
        </div>
      </GlassCard>
    </div>
  );
}

