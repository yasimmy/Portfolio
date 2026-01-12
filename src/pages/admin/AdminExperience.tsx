import { useEffect, useState } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassInput } from '../../components/ui/GlassInput';
import { GlassTextarea } from '../../components/ui/GlassTextarea';
import { ActionButtons } from '../../components/admin/ActionButtons';

interface Experience {
  id: string;
  title: string;
  company: string;
  description: string;
  startDate: string;
  endDate: string | null;
  current: boolean;
}

export function AdminExperience() {
  const [experience, setExperience] = useState<Experience[]>([]);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [formData, setFormData] = useState<Partial<Experience>>({});

  useEffect(() => {
    loadExperience();
  }, []);

  const loadExperience = () => {
    fetch('/api/admin/experience', { credentials: 'include' })
      .then((res) => res.json())
      .then(setExperience);
  };

  const handleSave = async () => {
    const url = editing
      ? `/api/admin/experience/${editing.id}`
      : '/api/admin/experience';
    const method = editing ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(formData),
    });

    setEditing(null);
    setFormData({});
    loadExperience();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/admin/experience/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    loadExperience();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Experience</h1>
        <GlassButton
          variant="primary"
          onClick={() => {
            setEditing(null);
            setFormData({});
            setEditing({} as Experience);
          }}
        >
          Add Experience
        </GlassButton>
      </div>

      {editing && (
        <GlassCard className="mb-6">
          <h2 className="text-2xl font-bold mb-4">{editing.id ? 'Edit' : 'New'} Experience</h2>
          <div className="space-y-4">
            <GlassInput
              label="Title"
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <GlassInput
              label="Company"
              value={formData.company || ''}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            />
            <GlassTextarea
              label="Description"
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            <GlassInput
              label="Start Date (YYYY-MM)"
              value={formData.startDate || ''}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            />
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.current || false}
                onChange={(e) => {
                  setFormData({
                    ...formData,
                    current: e.target.checked,
                    endDate: e.target.checked ? null : formData.endDate,
                  });
                }}
              />
              <span>Current Position</span>
            </label>
            {!formData.current && (
              <GlassInput
                label="End Date (YYYY-MM)"
                value={formData.endDate || ''}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            )}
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
        {experience.map((exp) => (
          <GlassCard key={exp.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-xl font-bold">{exp.title}</h3>
                <p className="text-gray-400">{exp.company}</p>
                <p className="text-sm text-gray-500 mt-2">
                  {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                </p>
                <p className="text-gray-300 mt-2">{exp.description}</p>
              </div>
              <ActionButtons
                onEdit={() => {
                  setEditing(exp);
                  setFormData(exp);
                }}
                onDelete={() => handleDelete(exp.id)}
              />
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

