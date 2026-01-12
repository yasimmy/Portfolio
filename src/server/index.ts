import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { PrismaClient } from '@prisma/client';
import { generateInitialContent } from './utils/contentGenerator.js';
import { trackVisit } from './middleware/analytics.js';
import { sseManager } from './utils/sse.js';

// Routes
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';
import analyticsRoutes from './routes/analytics.js';
import sseRoutes from './routes/sse.js';

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Adjust for SSE
}));
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.use(trackVisit);

// Trust proxy for accurate IP addresses
app.set('trust proxy', true);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/admin/analytics', analyticsRoutes);
app.use('/sse', sseRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Initialize database and generate content if needed
async function initialize() {
  try {
    // Check if content exists
    const settings = await prisma.siteSettings.findFirst();
    
    if (!settings) {
      console.log('First run detected. Generating initial content...');
      const result = await generateInitialContent();
      
      if (result.generated) {
        console.log('✅ Initial content generated successfully');
        sseManager.broadcast({
          type: 'initial.content.generated',
          data: { message: 'Initial content generated' },
        });
      }
    } else {
      console.log('✅ Content already exists, skipping generation');
    }

    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📊 Admin panel: http://localhost:3000/admin`);
    });
  } catch (error) {
    console.error('❌ Error initializing server:', error);
    process.exit(1);
  }
}

initialize();

// Graceful shutdown
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

