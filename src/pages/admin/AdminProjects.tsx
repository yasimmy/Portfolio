import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { GlassInput } from '../../components/ui/GlassInput';
import { GlassTextarea } from '../../components/ui/GlassTextarea';
import { ActionButtons } from '../../components/admin/ActionButtons';
import { useSSE } from '../../hooks/useSSE';

interface Project {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  techStack: string;
  githubUrl: string;
  demoUrl: string;
  pinned: boolean;
  order: number;
}

function SortableProject({ project, onEdit, onDelete }: { project: Project; onEdit: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: project.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <GlassCard className="cursor-move">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-2">{project.title}</h3>
            <p className="text-gray-400 mb-2">{project.shortDescription}</p>
            <div className="flex gap-2">
              {project.pinned && <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Pinned</span>}
            </div>
          </div>
          <ActionButtons onEdit={onEdit} onDelete={onDelete} />
        </div>
      </GlassCard>
    </div>
  );
}

export function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [formData, setFormData] = useState<Partial<Project>>({});
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadProjects();
  }, []);

  useSSE('/sse/admin', (event) => {
    if (event.type === 'projects.changed') {
      loadProjects();
    }
  });

  const loadProjects = () => {
    fetch('/api/admin/projects', { credentials: 'include' })
      .then((res) => res.json())
      .then(setProjects);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = projects.findIndex((p) => p.id === active.id);
    const newIndex = projects.findIndex((p) => p.id === over.id);
    const newProjects = arrayMove(projects, oldIndex, newIndex);
    setProjects(newProjects);

    await fetch('/api/admin/projects/reorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ ids: newProjects.map((p) => p.id) }),
    });
  };

  const handleSave = async () => {
    const url = editing
      ? `/api/admin/projects/${editing.id}`
      : '/api/admin/projects';
    const method = editing ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(formData),
    });

    setEditing(null);
    setFormData({});
    loadProjects();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    loadProjects();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Projects</h1>
        <GlassButton
          variant="primary"
          onClick={() => {
            setEditing(null);
            setFormData({});
            setEditing({} as Project);
          }}
        >
          Add Project
        </GlassButton>
      </div>

      {editing && (
        <GlassCard className="mb-6">
          <h2 className="text-2xl font-bold mb-4">{editing.id ? 'Edit' : 'New'} Project</h2>
          <div className="space-y-4">
            <GlassInput
              label="Title"
              value={formData.title || ''}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <GlassInput
              label="Slug"
              value={formData.slug || ''}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            />
            <GlassTextarea
              label="Short Description"
              value={formData.shortDescription || ''}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
            />
            <GlassTextarea
              label="Full Description (Markdown)"
              value={formData.fullDescription || ''}
              onChange={(e) => setFormData({ ...formData, fullDescription: e.target.value })}
            />
            <GlassInput
              label="Tech Stack (comma-separated)"
              value={formData.techStack || ''}
              onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
            />
            <GlassInput
              label="GitHub URL"
              value={formData.githubUrl || ''}
              onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
            />
            <GlassInput
              label="Demo URL"
              value={formData.demoUrl || ''}
              onChange={(e) => setFormData({ ...formData, demoUrl: e.target.value })}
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

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={projects.map((p) => p.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {projects.map((project) => (
              <SortableProject
                key={project.id}
                project={project}
                onEdit={() => {
                  setEditing(project);
                  setFormData(project);
                }}
                onDelete={() => handleDelete(project.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}

