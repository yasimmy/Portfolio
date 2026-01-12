import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, AuthRequest } from '../middleware/auth.js';
import { sseManager } from '../utils/sse.js';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticateToken);

// Site Settings
router.get('/settings', async (req: Request, res: Response) => {
  try {
    const settings = await prisma.siteSettings.findFirst();
    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/settings', async (req: Request, res: Response) => {
  try {
    const existing = await prisma.siteSettings.findFirst();
    const settings = existing
      ? await prisma.siteSettings.update({
          where: { id: existing.id },
          data: req.body,
        })
      : await prisma.siteSettings.create({ data: req.body });

    sseManager.broadcast({ type: 'site.updated', data: settings });
    res.json(settings);
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Hero
router.get('/hero', async (req: Request, res: Response) => {
  try {
    const hero = await prisma.hero.findFirst();
    res.json(hero);
  } catch (error) {
    console.error('Error fetching hero:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/hero', async (req: Request, res: Response) => {
  try {
    const existing = await prisma.hero.findFirst();
    const hero = existing
      ? await prisma.hero.update({
          where: { id: existing.id },
          data: req.body,
        })
      : await prisma.hero.create({ data: req.body });

    sseManager.broadcast({ type: 'site.updated', data: hero });
    res.json(hero);
  } catch (error) {
    console.error('Error updating hero:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Skills
router.get('/skills', async (req: Request, res: Response) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: { order: 'asc' },
    });
    res.json(skills);
  } catch (error) {
    console.error('Error fetching skills:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/skills', async (req: Request, res: Response) => {
  try {
    const skill = await prisma.skill.create({ data: req.body });
    sseManager.broadcast({ type: 'skills.changed', data: skill });
    res.json(skill);
  } catch (error) {
    console.error('Error creating skill:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/skills/:id', async (req: Request, res: Response) => {
  try {
    const skill = await prisma.skill.update({
      where: { id: req.params.id },
      data: req.body,
    });
    sseManager.broadcast({ type: 'skills.changed', data: skill });
    res.json(skill);
  } catch (error) {
    console.error('Error updating skill:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/skills/:id', async (req: Request, res: Response) => {
  try {
    await prisma.skill.delete({ where: { id: req.params.id } });
    sseManager.broadcast({ type: 'skills.changed', data: { deleted: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting skill:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/skills/reorder', async (req: Request, res: Response) => {
  try {
    const { ids } = req.body;
    await Promise.all(
      ids.map((id: string, index: number) =>
        prisma.skill.update({
          where: { id },
          data: { order: index },
        })
      )
    );
    sseManager.broadcast({ type: 'skills.changed', data: {} });
    res.json({ success: true });
  } catch (error) {
    console.error('Error reordering skills:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Projects
router.get('/projects', async (req: Request, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ pinned: 'desc' }, { order: 'asc' }],
    });
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/projects/:id', async (req: Request, res: Response) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
    });
    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/projects', async (req: Request, res: Response) => {
  try {
    const project = await prisma.project.create({ data: req.body });
    sseManager.broadcast({ type: 'projects.changed', data: project });
    res.json(project);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/projects/:id', async (req: Request, res: Response) => {
  try {
    const project = await prisma.project.update({
      where: { id: req.params.id },
      data: req.body,
    });
    sseManager.broadcast({ type: 'projects.changed', data: project });
    res.json(project);
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/projects/:id', async (req: Request, res: Response) => {
  try {
    await prisma.project.delete({ where: { id: req.params.id } });
    sseManager.broadcast({ type: 'projects.changed', data: { deleted: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/projects/reorder', async (req: Request, res: Response) => {
  try {
    const { ids } = req.body;
    await Promise.all(
      ids.map((id: string, index: number) =>
        prisma.project.update({
          where: { id },
          data: { order: index },
        })
      )
    );
    sseManager.broadcast({ type: 'projects.changed', data: {} });
    res.json({ success: true });
  } catch (error) {
    console.error('Error reordering projects:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Experience
router.get('/experience', async (req: Request, res: Response) => {
  try {
    const experience = await prisma.experience.findMany({
      orderBy: { order: 'asc' },
    });
    res.json(experience);
  } catch (error) {
    console.error('Error fetching experience:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/experience', async (req: Request, res: Response) => {
  try {
    const exp = await prisma.experience.create({ data: req.body });
    res.json(exp);
  } catch (error) {
    console.error('Error creating experience:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/experience/:id', async (req: Request, res: Response) => {
  try {
    const exp = await prisma.experience.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(exp);
  } catch (error) {
    console.error('Error updating experience:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/experience/:id', async (req: Request, res: Response) => {
  try {
    await prisma.experience.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting experience:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Pages
router.get('/pages', async (req: Request, res: Response) => {
  try {
    const pages = await prisma.page.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json(pages);
  } catch (error) {
    console.error('Error fetching pages:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/pages/:id', async (req: Request, res: Response) => {
  try {
    const page = await prisma.page.findUnique({
      where: { id: req.params.id },
    });
    res.json(page);
  } catch (error) {
    console.error('Error fetching page:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/pages', async (req: Request, res: Response) => {
  try {
    const page = await prisma.page.create({ data: req.body });
    res.json(page);
  } catch (error) {
    console.error('Error creating page:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/pages/:id', async (req: Request, res: Response) => {
  try {
    const page = await prisma.page.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(page);
  } catch (error) {
    console.error('Error updating page:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/pages/:id', async (req: Request, res: Response) => {
  try {
    await prisma.page.delete({ where: { id: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting page:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Changelog
router.get('/changelog', async (req: Request, res: Response) => {
  try {
    const changelog = await prisma.changelog.findMany({
      orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
    });
    res.json(changelog);
  } catch (error) {
    console.error('Error fetching changelog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/changelog', async (req: Request, res: Response) => {
  try {
    const log = await prisma.changelog.create({ data: req.body });
    sseManager.broadcast({ type: 'changelog.changed', data: log });
    res.json(log);
  } catch (error) {
    console.error('Error creating changelog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/changelog/:id', async (req: Request, res: Response) => {
  try {
    const log = await prisma.changelog.update({
      where: { id: req.params.id },
      data: req.body,
    });
    sseManager.broadcast({ type: 'changelog.changed', data: log });
    res.json(log);
  } catch (error) {
    console.error('Error updating changelog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/changelog/:id', async (req: Request, res: Response) => {
  try {
    await prisma.changelog.delete({ where: { id: req.params.id } });
    sseManager.broadcast({ type: 'changelog.changed', data: { deleted: req.params.id } });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting changelog:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

