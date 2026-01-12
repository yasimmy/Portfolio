import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Fallback content templates (used when AI is disabled)
const fallbackContent = {
  siteSettings: {
    siteName: 'Portfolio',
    metaTitle: 'Portfolio - Creative Developer',
    metaDescription: 'Portfolio of a creative developer specializing in modern web applications and digital experiences.',
    aboutMe: `I'm a passionate full-stack developer with a focus on creating beautiful, performant web applications. I love working with modern technologies and turning complex problems into elegant solutions.

My journey in software development started with curiosity and has evolved into a career dedicated to crafting exceptional digital experiences. I believe in writing clean, maintainable code and always staying up-to-date with the latest industry trends.

When I'm not coding, I enjoy exploring new technologies, contributing to open-source projects, and sharing knowledge with the developer community.`,
    email: 'contact@example.com',
    github: 'https://github.com/username',
    telegram: '@username',
  },
  hero: {
    title: 'Building Digital Experiences',
    subtitle: 'I create modern web applications that combine beautiful design with powerful functionality.',
    ctaPrimary: 'View Projects',
    ctaSecondary: 'Get in Touch',
  },
  skills: [
    { name: 'React', category: 'Frontend', level: 90 },
    { name: 'TypeScript', category: 'Language', level: 85 },
    { name: 'Node.js', category: 'Backend', level: 80 },
    { name: 'Express', category: 'Backend', level: 75 },
    { name: 'Prisma', category: 'Database', level: 80 },
    { name: 'TailwindCSS', category: 'Frontend', level: 85 },
    { name: 'Framer Motion', category: 'Animation', level: 70 },
    { name: 'PostgreSQL', category: 'Database', level: 75 },
    { name: 'Docker', category: 'DevOps', level: 65 },
    { name: 'Git', category: 'Tools', level: 90 },
  ],
  projects: [
    {
      title: 'E-Commerce Platform',
      slug: 'ecommerce-platform',
      shortDescription: 'Modern e-commerce solution with real-time inventory management',
      fullDescription: `# E-Commerce Platform

A full-featured e-commerce platform built with modern web technologies. This project demonstrates advanced state management, payment integration, and real-time updates.

## Features

- Product catalog with advanced filtering
- Shopping cart and checkout process
- User authentication and profiles
- Order management system
- Admin dashboard
- Real-time inventory updates

## Technologies

- React 18 with TypeScript
- Node.js and Express backend
- PostgreSQL database
- Stripe payment integration
- WebSocket for real-time updates`,
      techStack: 'React, TypeScript, Node.js, Express, PostgreSQL, Stripe',
      githubUrl: 'https://github.com/username/ecommerce-platform',
      demoUrl: 'https://ecommerce-demo.example.com',
      pinned: true,
    },
    {
      title: 'Task Management App',
      slug: 'task-management-app',
      shortDescription: 'Collaborative task management with real-time synchronization',
      fullDescription: `# Task Management App

A collaborative task management application that helps teams stay organized and productive.

## Features

- Create and organize tasks
- Real-time collaboration
- Drag and drop interface
- Task assignments and due dates
- Progress tracking
- Team workspaces

## Technologies

- React with TypeScript
- Socket.io for real-time updates
- MongoDB for data storage
- JWT authentication`,
      techStack: 'React, TypeScript, Socket.io, MongoDB, JWT',
      githubUrl: 'https://github.com/username/task-manager',
      demoUrl: 'https://tasks-demo.example.com',
      pinned: true,
    },
    {
      title: 'Portfolio Website',
      slug: 'portfolio-website',
      shortDescription: 'Personal portfolio website with CMS integration',
      fullDescription: `# Portfolio Website

A modern portfolio website showcasing projects and skills with an integrated content management system.

## Features

- Responsive design
- Dark mode support
- CMS for content management
- Project showcase
- Blog integration
- Contact form

## Technologies

- Next.js 14
- TypeScript
- TailwindCSS
- Prisma ORM
- SQLite`,
      techStack: 'Next.js, TypeScript, TailwindCSS, Prisma',
      githubUrl: 'https://github.com/username/portfolio',
      demoUrl: 'https://portfolio.example.com',
      pinned: false,
    },
    {
      title: 'Analytics Dashboard',
      slug: 'analytics-dashboard',
      shortDescription: 'Real-time analytics dashboard with data visualization',
      fullDescription: `# Analytics Dashboard

A comprehensive analytics dashboard for tracking and visualizing data in real-time.

## Features

- Real-time data updates
- Interactive charts and graphs
- Custom date ranges
- Export functionality
- Multiple data sources
- Responsive design

## Technologies

- React with TypeScript
- Chart.js for visualizations
- WebSocket for real-time data
- PostgreSQL database`,
      techStack: 'React, TypeScript, Chart.js, WebSocket, PostgreSQL',
      githubUrl: 'https://github.com/username/analytics-dashboard',
      demoUrl: 'https://analytics-demo.example.com',
      pinned: false,
    },
  ],
  experience: [
    {
      title: 'Senior Full-Stack Developer',
      company: 'Tech Company Inc.',
      description: 'Leading development of web applications using React, Node.js, and modern cloud infrastructure. Mentoring junior developers and contributing to architectural decisions.',
      startDate: '2022-01',
      endDate: null,
      current: true,
    },
    {
      title: 'Full-Stack Developer',
      company: 'Startup Co.',
      description: 'Developed and maintained multiple web applications. Collaborated with design team to implement pixel-perfect UIs. Optimized application performance and improved user experience.',
      startDate: '2020-06',
      endDate: '2021-12',
      current: false,
    },
  ],
  pages: [
    {
      slug: 'about',
      title: 'About Me',
      content: `# About Me

Welcome to my portfolio! I'm a passionate developer who loves creating digital experiences.

## My Journey

My interest in programming started during my university years, and since then, I've been continuously learning and growing in the field of software development.

## Skills & Expertise

I specialize in modern web development, focusing on creating scalable, maintainable applications that provide excellent user experiences.

## What I Do

- Full-stack web development
- UI/UX design
- Performance optimization
- Code architecture and best practices`,
    },
    {
      slug: 'contacts',
      title: 'Contact',
      content: `# Get in Touch

I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.

Feel free to reach out through any of the following channels:

- Email: contact@example.com
- GitHub: [github.com/username](https://github.com/username)
- Telegram: @username

Looking forward to hearing from you!`,
    },
  ],
  changelog: [
    {
      version: '1.0.0',
      type: 'feature',
      title: 'Initial Release',
      description: 'Launch of the portfolio website with full CMS functionality, project showcase, and admin panel.',
      pinned: true,
    },
    {
      version: '0.3.0',
      type: 'feature',
      title: 'Analytics System',
      description: 'Added built-in analytics system for tracking visitors and page views without external dependencies.',
      pinned: false,
    },
    {
      version: '0.2.0',
      type: 'update',
      title: 'Design System Improvements',
      description: 'Enhanced Liquid Glass design system with improved animations and motion effects.',
      pinned: false,
    },
    {
      version: '0.1.0',
      type: 'feature',
      title: 'Core Features',
      description: 'Implemented core CMS functionality, admin panel, and public website.',
      pinned: false,
    },
  ],
};

export async function generateInitialContent() {
  try {
    // Check if content already exists
    const existingSettings = await prisma.siteSettings.findFirst();
    if (existingSettings) {
      return { generated: false, message: 'Content already exists' };
    }

    // Generate site settings
    const settings = await prisma.siteSettings.create({
      data: fallbackContent.siteSettings,
    });

    // Generate hero
    await prisma.hero.create({
      data: fallbackContent.hero,
    });

    // Generate skills
    await prisma.skill.createMany({
      data: fallbackContent.skills.map((skill, index) => ({
        ...skill,
        order: index,
      })),
    });

    // Generate projects
    await prisma.project.createMany({
      data: fallbackContent.projects.map((project, index) => ({
        ...project,
        order: index,
      })),
    });

    // Generate experience
    await prisma.experience.createMany({
      data: fallbackContent.experience.map((exp, index) => ({
        ...exp,
        order: index,
      })),
    });

    // Generate pages
    await prisma.page.createMany({
      data: fallbackContent.pages,
    });

    // Generate changelog
    await prisma.changelog.createMany({
      data: fallbackContent.changelog.map((log, index) => ({
        ...log,
        order: index,
      })),
    });

    // Create default admin (root/root)
    const bcrypt = await import('bcrypt');
    const hashedPassword = await bcrypt.default.hash('root', 10);
    await prisma.admin.create({
      data: {
        login: 'root',
        password: hashedPassword,
      },
    });

    return { generated: true, message: 'Initial content generated successfully' };
  } catch (error) {
    console.error('Error generating initial content:', error);
    throw error;
  }
}

