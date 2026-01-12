import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/public/Navbar';
import { BackgroundEffects } from '../components/BackgroundEffects';
import { useEffect } from 'react';

interface PublicLayoutProps {
  settings: any;
}

export function PublicLayout({ settings }: PublicLayoutProps) {
  useEffect(() => {
    if (settings) {
      document.documentElement.style.setProperty('--accent-color', settings.accentColor || '#3b82f6');
    }
  }, [settings]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative">
      <div className="bg-noise" />
      {settings && (
        <BackgroundEffects
          type={settings.effectsEnabled ? (settings.effectsType as 'snow' | 'particles' | 'off') : 'off'}
          density={settings.effectsDensity || 50}
          speed={settings.effectsSpeed || 1.0}
        />
      )}
      <Navbar settings={settings} />
      <main className="pt-16">
        <Outlet />
      </main>
    </div>
  );
}

