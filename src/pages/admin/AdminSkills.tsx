import { useEffect, useState } from 'react';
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
import { GlassSelect } from '../../components/ui/GlassSelect';
import { ActionButtons } from '../../components/admin/ActionButtons';
import { useSSE } from '../../hooks/useSSE';

interface Skill {
  id: string;
  name: string;
  category: string;
  level: number;
  order: number;
}

function SortableSkill({ skill, onEdit, onDelete }: { skill: Skill; onEdit: () => void; onDelete: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: skill.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <GlassCard className="cursor-move">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold">{skill.name}</h3>
            <p className="text-gray-400">{skill.category}</p>
            <div className="mt-2 w-full bg-gray-800 rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full"
                style={{ width: `${skill.level}%` }}
              />
            </div>
          </div>
          <ActionButtons onEdit={onEdit} onDelete={onDelete} />
        </div>
      </GlassCard>
    </div>
  );
}

export function AdminSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [editing, setEditing] = useState<Skill | null>(null);
  const [formData, setFormData] = useState<Partial<Skill>>({});
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadSkills();
  }, []);

  useSSE('/sse/admin', (event) => {
    if (event.type === 'skills.changed') {
      loadSkills();
    }
  });

  const loadSkills = () => {
    fetch('/api/admin/skills', { credentials: 'include' })
      .then((res) => res.json())
      .then(setSkills);
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = skills.findIndex((s) => s.id === active.id);
    const newIndex = skills.findIndex((s) => s.id === over.id);
    const newSkills = arrayMove(skills, oldIndex, newIndex);
    setSkills(newSkills);

    await fetch('/api/admin/skills/reorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ ids: newSkills.map((s) => s.id) }),
    });
  };

  const handleSave = async () => {
    const url = editing
      ? `/api/admin/skills/${editing.id}`
      : '/api/admin/skills';
    const method = editing ? 'PUT' : 'POST';

    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(formData),
    });

    setEditing(null);
    setFormData({});
    loadSkills();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/admin/skills/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    });
    loadSkills();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">Skills</h1>
        <GlassButton
          variant="primary"
          onClick={() => {
            setEditing(null);
            setFormData({});
            setEditing({} as Skill);
          }}
        >
          Add Skill
        </GlassButton>
      </div>

      {editing && (
        <GlassCard className="mb-6">
          <h2 className="text-2xl font-bold mb-4">{editing.id ? 'Edit' : 'New'} Skill</h2>
          <div className="space-y-4">
            <GlassInput
              label="Name"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <GlassInput
              label="Category"
              value={formData.category || ''}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
            <GlassInput
              label="Level (0-100)"
              type="number"
              min="0"
              max="100"
              value={formData.level || 50}
              onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
            />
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
        <SortableContext items={skills.map((s) => s.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {skills.map((skill) => (
              <SortableSkill
                key={skill.id}
                skill={skill}
                onEdit={() => {
                  setEditing(skill);
                  setFormData(skill);
                }}
                onDelete={() => handleDelete(skill.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}

