import { useEffect, useState } from 'react';
import { GlassCard } from '../../components/ui/GlassCard';
import { GlassButton } from '../../components/ui/GlassButton';
import { useSSE } from '../../hooks/useSSE';

interface DashboardStats {
  totalVisits: number;
  uniqueVisitors: number;
  todayVisits: number;
  weekVisits: number;
  monthVisits: number;
  visitsByDay: Array<{ date: string; count: number }>;
}

interface Visitor {
  id: string;
  ip: string;
  deviceType: string;
  browser: string;
  os: string;
  country: string | null;
  referrer: string | null;
  createdAt: string;
  pageViews: Array<{ url: string }>;
}

export function AdminAnalytics() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [topPages, setTopPages] = useState<Array<{ url: string; count: number }>>([]);
  const [sources, setSources] = useState<Array<{ source: string; count: number }>>([]);
  const [devices, setDevices] = useState<any>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    loadDashboard();
    loadVisitors();
    loadTopPages();
    loadSources();
    loadDevices();
  }, [page]);

  useSSE('/sse/admin', (event) => {
    if (event.type === 'analytics.visit') {
      loadDashboard();
      loadVisitors();
    }
  });

  const loadDashboard = () => {
    fetch('/api/admin/analytics/dashboard', { credentials: 'include' })
      .then((res) => res.json())
      .then(setStats);
  };

  const loadVisitors = () => {
    fetch(`/api/admin/analytics/visitors?page=${page}&limit=50`, { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => setVisitors(data.visits || []));
  };

  const loadTopPages = () => {
    fetch('/api/admin/analytics/pages', { credentials: 'include' })
      .then((res) => res.json())
      .then(setTopPages);
  };

  const loadSources = () => {
    fetch('/api/admin/analytics/sources', { credentials: 'include' })
      .then((res) => res.json())
      .then(setSources);
  };

  const loadDevices = () => {
    fetch('/api/admin/analytics/devices', { credentials: 'include' })
      .then((res) => res.json())
      .then(setDevices);
  };

  const handleClearData = async (days?: number) => {
    if (!confirm(`Are you sure you want to clear analytics data${days ? ` older than ${days} days` : ''}?`)) return;
    await fetch('/api/admin/analytics/clear', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ days }),
    });
    loadDashboard();
    loadVisitors();
  };

  if (!stats) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8">Analytics</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.totalVisits}</div>
          <div className="text-gray-400">Total Visits</div>
        </GlassCard>
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.uniqueVisitors}</div>
          <div className="text-gray-400">Unique Visitors</div>
        </GlassCard>
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.todayVisits}</div>
          <div className="text-gray-400">Today</div>
        </GlassCard>
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.weekVisits}</div>
          <div className="text-gray-400">This Week</div>
        </GlassCard>
        <GlassCard>
          <div className="text-3xl font-bold mb-2">{stats.monthVisits}</div>
          <div className="text-gray-400">This Month</div>
        </GlassCard>
      </div>

      {/* Top Pages */}
      <GlassCard className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Top Pages</h2>
        <div className="space-y-2">
          {topPages.slice(0, 10).map((page, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-gray-300">{page.url}</span>
              <span className="text-accent font-bold">{page.count}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Sources */}
      <GlassCard className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Traffic Sources</h2>
        <div className="space-y-2">
          {sources.slice(0, 10).map((source, index) => (
            <div key={index} className="flex items-center justify-between">
              <span className="text-gray-300">{source.source}</span>
              <span className="text-accent font-bold">{source.count}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Device Stats */}
      {devices && (
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <GlassCard>
            <h3 className="text-xl font-bold mb-4">Device Types</h3>
            <div className="space-y-2">
              {devices.deviceTypes.map((d: any, index: number) => (
                <div key={index} className="flex justify-between">
                  <span>{d.type}</span>
                  <span>{d.count}</span>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <h3 className="text-xl font-bold mb-4">Browsers</h3>
            <div className="space-y-2">
              {devices.browsers.map((b: any, index: number) => (
                <div key={index} className="flex justify-between">
                  <span>{b.browser}</span>
                  <span>{b.count}</span>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard>
            <h3 className="text-xl font-bold mb-4">Operating Systems</h3>
            <div className="space-y-2">
              {devices.os.map((o: any, index: number) => (
                <div key={index} className="flex justify-between">
                  <span>{o.os}</span>
                  <span>{o.count}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* Visitors Table */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Recent Visitors</h2>
          <div className="flex gap-2">
            <GlassButton onClick={() => handleClearData(30)} variant="secondary" size="sm">
              Clear 30+ days
            </GlassButton>
            <GlassButton onClick={() => handleClearData()} variant="secondary" size="sm">
              Clear All
            </GlassButton>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left p-2">IP</th>
                <th className="text-left p-2">Device</th>
                <th className="text-left p-2">Browser</th>
                <th className="text-left p-2">OS</th>
                <th className="text-left p-2">Referrer</th>
                <th className="text-left p-2">Time</th>
              </tr>
            </thead>
            <tbody>
              {visitors.map((visitor) => (
                <tr key={visitor.id} className="border-b border-white/5">
                  <td className="p-2 text-sm">{visitor.ip}</td>
                  <td className="p-2 text-sm">{visitor.deviceType}</td>
                  <td className="p-2 text-sm">{visitor.browser}</td>
                  <td className="p-2 text-sm">{visitor.os}</td>
                  <td className="p-2 text-sm text-gray-400">
                    {visitor.referrer ? new URL(visitor.referrer).hostname : 'Direct'}
                  </td>
                  <td className="p-2 text-sm text-gray-400">
                    {new Date(visitor.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-between items-center mt-4">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg glass-button disabled:opacity-50"
          >
            Previous
          </button>
          <span className="text-gray-400">Page {page}</span>
          <button
            onClick={() => setPage(page + 1)}
            className="px-4 py-2 rounded-lg glass-button"
          >
            Next
          </button>
        </div>
      </GlassCard>
    </div>
  );
}

