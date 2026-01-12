import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken } from '../middleware/auth.js';

const router = Router();
const prisma = new PrismaClient();

router.use(authenticateToken);

// Dashboard stats
router.get('/dashboard', async (req: Request, res: Response) => {
  try {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [totalVisits, uniqueVisitors, todayVisits, weekVisits, monthVisits] = await Promise.all([
      prisma.visit.count(),
      prisma.visit.groupBy({
        by: ['visitorId'],
        _count: true,
      }),
      prisma.visit.count({
        where: { createdAt: { gte: today } },
      }),
      prisma.visit.count({
        where: { createdAt: { gte: weekAgo } },
      }),
      prisma.visit.count({
        where: { createdAt: { gte: monthAgo } },
      }),
    ]);

    // Get visits per day for the last 30 days for chart
    const visitsByDay = await prisma.visit.groupBy({
      by: ['createdAt'],
      where: {
        createdAt: { gte: monthAgo },
      },
      _count: true,
    });

    res.json({
      totalVisits,
      uniqueVisitors: uniqueVisitors.length,
      todayVisits,
      weekVisits,
      monthVisits,
      visitsByDay: visitsByDay.map((v) => ({
        date: v.createdAt.toISOString().split('T')[0],
        count: v._count,
      })),
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Top pages
router.get('/pages', async (req: Request, res: Response) => {
  try {
    const pageViews = await prisma.pageView.groupBy({
      by: ['url'],
      _count: true,
      orderBy: {
        _count: {
          url: 'desc',
        },
      },
      take: 20,
    });

    res.json(pageViews.map((pv) => ({ url: pv.url, count: pv._count })));
  } catch (error) {
    console.error('Error fetching top pages:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Visitors list
router.get('/visitors', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 50;
    const skip = (page - 1) * limit;

    const [visits, total] = await Promise.all([
      prisma.visit.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          pageViews: {
            take: 1,
            orderBy: { createdAt: 'desc' },
          },
        },
      }),
      prisma.visit.count(),
    ]);

    res.json({
      visits,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching visitors:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Sources (referrers)
router.get('/sources', async (req: Request, res: Response) => {
  try {
    const referrers = await prisma.visit.groupBy({
      by: ['referrer'],
      _count: true,
      orderBy: {
        _count: {
          referrer: 'desc',
        },
      },
    });

    const sources = referrers.map((r) => {
      const referrer = r.referrer || 'Direct';
      return {
        source: referrer === 'Direct' ? 'Direct' : new URL(referrer).hostname,
        count: r._count,
        referrer: r.referrer,
      };
    });

    res.json(sources);
  } catch (error) {
    console.error('Error fetching sources:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Device/Browser/OS stats
router.get('/devices', async (req: Request, res: Response) => {
  try {
    const [deviceTypes, browsers, os] = await Promise.all([
      prisma.visit.groupBy({
        by: ['deviceType'],
        _count: true,
      }),
      prisma.visit.groupBy({
        by: ['browser'],
        _count: true,
      }),
      prisma.visit.groupBy({
        by: ['os'],
        _count: true,
      }),
    ]);

    res.json({
      deviceTypes: deviceTypes.map((d) => ({ type: d.deviceType, count: d._count })),
      browsers: browsers.map((b) => ({ browser: b.browser, count: b._count })),
      os: os.map((o) => ({ os: o.os, count: o._count })),
    });
  } catch (error) {
    console.error('Error fetching device stats:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Clear analytics data
router.delete('/clear', async (req: Request, res: Response) => {
  try {
    const { days } = req.body;
    if (days && typeof days === 'number') {
      const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
      await prisma.pageView.deleteMany({
        where: { createdAt: { lt: cutoffDate } },
      });
      await prisma.visit.deleteMany({
        where: { createdAt: { lt: cutoffDate } },
      });
    } else {
      // Clear all
      await prisma.pageView.deleteMany();
      await prisma.visit.deleteMany();
    }
    res.json({ success: true });
  } catch (error) {
    console.error('Error clearing analytics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

