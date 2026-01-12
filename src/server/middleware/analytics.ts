import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { parseUserAgent, DeviceInfo } from '../utils/deviceParser.js';
import { generateVisitorId, anonymizeIP, hashString } from '../utils/crypto.js';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

export async function trackVisit(req: Request, res: Response, next: NextFunction) {
  // Skip tracking for admin routes
  if (req.path.startsWith('/api/admin') || req.path.startsWith('/admin')) {
    return next();
  }

  // Skip if analytics is disabled
  if (process.env.ANALYTICS_ENABLED === 'false') {
    return next();
  }

  // Track asynchronously to not block the request
  setImmediate(async () => {
    try {
      const ip = req.ip || req.socket.remoteAddress || 'unknown';
      const userAgent = req.get('user-agent') || 'unknown';
      const referrer = req.get('referer') || null;
      const url = req.originalUrl || req.url;

      const anonymize = process.env.ANALYTICS_IP_ANONYMIZATION !== 'false';
      const processedIP = anonymize ? anonymizeIP(ip) : ip;
      const visitorId = generateVisitorId(processedIP, userAgent);
      const sessionId = uuidv4();

      const deviceInfo: DeviceInfo = parseUserAgent(userAgent);

      // Create visit
      const visit = await prisma.visit.create({
        data: {
          ip: processedIP,
          ipHash: hashString(`${processedIP}:${userAgent}`),
          userAgent,
          deviceType: deviceInfo.deviceType,
          os: deviceInfo.os,
          browser: deviceInfo.browser,
          referrer,
          sessionId,
          visitorId,
        },
      });

      // Create page view
      await prisma.pageView.create({
        data: {
          visitId: visit.id,
          url,
        },
      });

      // Emit SSE event for admin dashboard
      const { sseManager } = await import('../utils/sse.js');
      sseManager.broadcast(
        {
          type: 'analytics.visit',
          data: {
            visitId: visit.id,
            url,
            deviceType: deviceInfo.deviceType,
            browser: deviceInfo.browser,
          },
        },
        true
      );
    } catch (error) {
      console.error('Error tracking visit:', error);
      // Don't throw - analytics errors shouldn't break the app
    }
  });

  next();
}

