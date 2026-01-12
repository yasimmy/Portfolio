import { useEffect, useState } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassInput } from '../../components/ui/GlassInput';
import { GlassTextarea } from '../../components/ui/GlassTextarea';
import { ActionButtons } from '../../components/admin/ActionButtons';

interface Page {
  id: string;
  slug: string;
  title: string;
  content: string;
  published: boolean;
}

export function AdminPages() {
  const [pages, setPages] = useState<Page[]>([]);
  const [editing, setEditing] = useState<Page | null>(null);
  const [formData, setFormData] = useState<Partial<Page>>({});

  useEffect(() => {
    loadPages();
  }, []);

  const loadPages = () => {
    fetch('/api/admin/pages', { credentials: 'include' })
      .then((res) => res.json())
      .then(setPages);
  };

  const handleSave = async () => {
    const url = editing
      ? `/api/admin/pages/${editing.id}`
      : '/api/admin/pages';
    const method = editing ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(formData),
    });

    setEditing(null);
    setFormData({});
    loadPages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/admin/pages/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    loadPages();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Pages</h1>
        <GlassButton
          variant="primary"
          onClick={() => {
            setEditing(null);
            setFormData({});
            setEditing({} as Page);
          }}
        >
          Add Page
        </GlassButton>
      </div>

      {editing && (
        <GlassCard className="mb-6">
          <h2 className="text-2xl font-bold mb-4">{editing.id ? 'Edit' : 'New'} Page</h2>
          <div className="space-y-4">
            <GlassInput
              label="Slug"
              value={formData.slug || ''}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            />
            <GlassInput
              label="Title"
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <GlassTextarea
              label="Content (Markdown)"
              value={formData.content || ''}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              className="min-h-[300px]"
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.published || false}
                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
              />
              <span>Published</span>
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
        {pages.map((page) => (
          <GlassCard key={page.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-bold">{page.title}</h3>
                <p className="text-gray-400">/{page.slug}</p>
                {!page.published && (
                  <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded mt-2 inline-block">
                    Draft
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={`/p/${page.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 hover:border-blue-500/50 transition-all duration-200 text-sm font-medium"
                >
                  View
                </a>
                <ActionButtons
                  onEdit={() => {
                    setEditing(page);
                    setFormData(page);
                  }}
                  onDelete={() => handleDelete(page.id)}
                />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

