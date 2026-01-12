import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/settings', async (req: Request, res: Response) => {
  try {
    const settings = await prisma.siteSettings.findFirst();
    if (!settings) {
      return res.status(404).json({ error: 'Settings not found' });
    }
    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/hero', async (req: Request, res: Response) => {
  try {
    const hero = await prisma.hero.findFirst({
      orderBy: { order: 'asc' },
    });
    res.json(hero || null);
  } catch (error) {
    console.error('Error fetching hero:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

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

router.get('/projects/:slug', async (req: Request, res: Response) => {
  try {
    const project = await prisma.project.findUnique({
      where: { slug: req.params.slug },
    });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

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

router.get('/pages', async (req: Request, res: Response) => {
  try {
    const pages = await prisma.page.findMany({
      where: { published: true },
      orderBy: { createdAt: 'desc' },
    });
    res.json(pages);
  } catch (error) {
    console.error('Error fetching pages:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.get('/pages/:slug', async (req: Request, res: Response) => {
  try {
    const page = await prisma.page.findFirst({
      where: {
        slug: req.params.slug,
        published: true,
      },
    });
    if (!page) {
      return res.status(404).json({ error: 'Page not found' });
    }
    res.json(page);
  } catch (error) {
    console.error('Error fetching page:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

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

export default router;

