import { useEffect, useState } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassInput } from '../../components/ui/GlassInput';

export function AdminAppearance() {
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
        // Update CSS variables
        if (settings.accentColor) {
          document.documentElement.style.setProperty('--accent-color', settings.accentColor);
        }
        alert('Appearance settings saved!');
      }
    } catch (error) {
      console.error('Error saving appearance:', error);
      alert('Error saving appearance settings');
    } finally {
      setLoading(false);
    }
  };

  if (!settings) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Appearance & Design</h1>

      <GlassCard className="mb-6">
        <h2 className="text-2xl font-bold mb-6">Colors</h2>
        <div className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">Accent Color</label>
            <div className="flex gap-4 items-center">
              <input
                type="color"
                value={settings.accentColor || '#3b82f6'}
                onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
                className="w-20 h-10 rounded-lg cursor-pointer"
              />
              <GlassInput
                value={settings.accentColor || '#3b82f6'}
                onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
                className="flex-1"
              />
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mb-6">
        <h2 className="text-2xl font-bold mb-6">Glass Effects</h2>
        <div className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Glass Intensity: {settings.glassIntensity || 0.12}
            </label>
            <input
              type="range"
              min="0"
              max="0.3"
              step="0.01"
              value={settings.glassIntensity || 0.12}
              onChange={(e) => setSettings({ ...settings, glassIntensity: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Blur Strength: {settings.blurStrength || 12}px
            </label>
            <input
              type="range"
              min="4"
              max="32"
              step="2"
              value={settings.blurStrength || 12}
              onChange={(e) => setSettings({ ...settings, blurStrength: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mb-6">
        <h2 className="text-2xl font-bold mb-6">Animations</h2>
        <div className="space-y-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.animationsEnabled !== false}
              onChange={(e) => setSettings({ ...settings, animationsEnabled: e.target.checked })}
            />
            <span>Enable Animations</span>
          </label>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Motion Intensity: {settings.motionIntensity || 1.0}
            </label>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={settings.motionIntensity || 1.0}
              onChange={(e) => setSettings({ ...settings, motionIntensity: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mb-6">
        <h2 className="text-2xl font-bold mb-6">Background Effects</h2>
        <div className="space-y-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.effectsEnabled !== false}
              onChange={(e) => setSettings({ ...settings, effectsEnabled: e.target.checked })}
            />
            <span>Enable Effects</span>
          </label>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">Effect Type</label>
            <select
              className="glass-input"
              value={settings.effectsType || 'particles'}
              onChange={(e) => setSettings({ ...settings, effectsType: e.target.value })}
            >
              <option value="snow">Snow</option>
              <option value="particles">Particles</option>
              <option value="off">Off</option>
            </select>
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Density: {settings.effectsDensity || 50}%
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={settings.effectsDensity || 50}
              onChange={(e) => setSettings({ ...settings, effectsDensity: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">
              Speed: {settings.effectsSpeed || 1.0}
            </label>
            <input
              type="range"
              min="0.1"
              max="3"
              step="0.1"
              value={settings.effectsSpeed || 1.0}
              onChange={(e) => setSettings({ ...settings, effectsSpeed: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>
      </GlassCard>

      <GlassCard>
        <GlassButton onClick={handleSave} variant="primary" disabled={loading} className="w-full">
          {loading ? 'Saving...' : 'Save Appearance Settings'}
        </GlassButton>
      </GlassCard>
    </div>
  );
}

