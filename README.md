# Portfolio CMS

Production-ready Portfolio CMS with auto-generated content, admin panel, and analytics.

## Features

- 🎨 Modern glassmorphism UI design
- 📊 Admin dashboard with analytics
- 🔐 Secure authentication system
- 📝 Content management system
- 🎯 Skills and projects management
- 📈 Real-time analytics tracking
- 🚀 Server-Sent Events (SSE) for live updates
- 📱 Responsive design

## Tech Stack

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Radix UI components

### Backend
- Node.js
- Express
- TypeScript
- Prisma ORM
- SQLite database
- JWT authentication
- Server-Sent Events (SSE)

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Portfolio Website"
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npm run db:generate
npm run db:push
```

4. Create a `.env` file in the root directory:
```env
JWT_SECRET=your-secret-key-here
PORT=3000
```

### Development

Run both frontend and backend in development mode:
```bash
npm run dev
```

Or run them separately:
```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:3000

### Building for Production

Build both frontend and backend:
```bash
npm run build
```

Start production server:
```bash
npm start
```

## Database Commands

- Generate Prisma Client: `npm run db:generate`
- Push schema changes: `npm run db:push`
- Run migrations: `npm run db:migrate`
- Open Prisma Studio: `npm run db:studio`

## Project Structure

```
├── src/
│   ├── components/      # React components
│   │   ├── admin/       # Admin components
│   │   ├── public/      # Public components
│   │   └── ui/          # UI components
│   ├── hooks/           # Custom React hooks
│   ├── layouts/         # Layout components
│   ├── pages/           # Page components
│   │   ├── admin/       # Admin pages
│   │   └── public/      # Public pages
│   └── server/          # Backend server
│       ├── middleware/  # Express middleware
│       ├── routes/      # API routes
│       └── utils/       # Utility functions
├── prisma/              # Prisma schema and database
├── index.html           # HTML entry point
└── package.json         # Dependencies and scripts
```

## Scripts

- `npm run dev` - Run both frontend and backend in development mode
- `npm run dev:backend` - Run backend only
- `npm run dev:frontend` - Run frontend only
- `npm run build` - Build for production
- `npm run build:backend` - Build backend only
- `npm run build:frontend` - Build frontend only
- `npm start` - Start production server
- `npm run db:generate` - Generate Prisma Client
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio

## License

MIT

