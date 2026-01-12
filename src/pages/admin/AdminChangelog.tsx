import { useEffect, useState } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassInput } from '../../components/ui/GlassInput';
import { GlassTextarea } from '../../components/ui/GlassTextarea';
import { GlassSelect } from '../../components/ui/GlassSelect';
import { ActionButtons } from '../../components/admin/ActionButtons';
import { useSSE } from '../../hooks/useSSE';

interface Changelog {
  id: string;
  version: string;
  type: string;
  title: string;
  description: string;
  pinned: boolean;
}

export function AdminChangelog() {
  const [changelog, setChangelog] = useState<Changelog[]>([]);
  const [editing, setEditing] = useState<Changelog | null>(null);
  const [formData, setFormData] = useState<Partial<Changelog>>({});

  useEffect(() => {
    loadChangelog();
  }, []);

  useSSE('/sse/admin', (event) => {
    if (event.type === 'changelog.changed') {
      loadChangelog();
    }
  });

  const loadChangelog = () => {
    fetch('/api/admin/changelog', { credentials: 'include' })
      .then((res) => res.json())
      .then(setChangelog);
  };

  const handleSave = async () => {
    const url = editing
      ? `/api/admin/changelog/${editing.id}`
      : '/api/admin/changelog';
    const method = editing ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(formData),
    });

    setEditing(null);
    setFormData({});
    loadChangelog();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/admin/changelog/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    loadChangelog();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Changelog</h1>
        <GlassButton
          variant="primary"
          onClick={() => {
            setEditing(null);
            setFormData({});
            setEditing({} as Changelog);
          }}
        >
          Add Entry
        </GlassButton>
      </div>

      {editing && (
        <GlassCard className="mb-6">
          <h2 className="text-2xl font-bold mb-4">{editing.id ? 'Edit' : 'New'} Changelog Entry</h2>
          <div className="space-y-4">
            <GlassInput
              label="Version"
              value={formData.version || ''}
              onChange={(e) => setFormData({ ...formData, version: e.target.value })}
            />
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-300">Type</label>
              <select
                className="glass-input"
                value={formData.type || 'update'}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              >
                <option value="feature">Feature</option>
                <option value="fix">Fix</option>
                <option value="update">Update</option>
                <option value="breaking">Breaking</option>
              </select>
            </div>
            <GlassInput
              label="Title"
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <GlassTextarea
              label="Description"
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.pinned || false}
                onChange={(e) => setFormData({ ...formData, pinned: e.target.checked })}
              />
              <span>Pinned</span>
            </label>
            <div className="flex gap-4">
              <GlassButton onClick={handleSave} variant="primary">
                Save
              </GlassButton>
              <GlassButton onClick={() => setEditing(null)}>Cancel</GlassButton>
            </div>
          </div>
        </GlassCard>
      )}

      <div className="space-y-4">
        {changelog.map((entry) => (
          <GlassCard key={entry.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-mono text-gray-400">v{entry.version}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    entry.type === 'feature' ? 'bg-blue-500/20 text-blue-400' :
                    entry.type === 'fix' ? 'bg-green-500/20 text-green-400' :
                    entry.type === 'breaking' ? 'bg-red-500/20 text-red-400' :
                    'bg-gray-500/20 text-gray-400'
                  }`}>
                    {entry.type}
                  </span>
                  {entry.pinned && (
                    <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Pinned</span>
                  )}
                </div>
                <h3 className="text-xl font-bold">{entry.title}</h3>
                <p className="text-gray-400 mt-2">{entry.description}</p>
              </div>
              <ActionButtons
                onEdit={() => {
                  setEditing(entry);
                  setFormData(entry);
                }}
                onDelete={() => handleDelete(entry.id)}
              />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

