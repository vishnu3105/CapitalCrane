import { useState } from 'react';
import { ArrowUpRight, Box, Layers, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/capitalData';

export interface ChapterMeta {
  id: string;
  code: string;
  label: string;
  bayName: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { id: 'home', code: '01', label: 'Overhead LCS', bayName: 'Bay 01 · Overhead LCS' },
  { id: 'about', code: '02', label: 'About & EOT', bayName: 'Bay 02 · EOT Bridge' },
  { id: 'products', code: '03', label: 'Products', bayName: 'Bay 03 · Product Stage' },
  { id: 'precision', code: '04', label: 'Engineering', bayName: 'Bay 04 · Hoist Assembly' },
  { id: 'services', code: '05', label: 'Services', bayName: 'Bay 05 · Tandem Lift' },
  { id: 'contact', code: '06', label: 'Facilities', bayName: 'Bay 06 · Chennai Units' },
];

export function Header({
  activeChapter,
  blueprintMode,
  onNavigate,
  onOpenEnquiry,
  onOpenCareersBlogs,
}: {
  activeChapter: string;
  blueprintMode: boolean;
  onNavigate: (id: string) => void;
  onOpenEnquiry: () => void;
  onOpenCareersBlogs: (tab: 'careers' | 'blogs') => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { label: string; action: () => void; id?: string }[] = [
    { label: 'Home', id: 'home', action: () => onNavigate('home') },
    { label: 'About', id: 'about', action: () => onNavigate('about') },
    { label: 'Products', id: 'products', action: () => onNavigate('products') },
    { label: 'Services', id: 'services', action: () => onNavigate('services') },
    { label: 'Customers', id: 'customers', action: () => onNavigate('customers') },
    { label: 'Catalogues', id: 'catalogues', action: () => onNavigate('catalogues') },
    { label: 'Careers', action: () => onOpenCareersBlogs('careers') },
    { label: 'Blogs', action: () => onOpenCareersBlogs('blogs') },
    { label: 'Contact', id: 'contact', action: () => onNavigate('contact') },
  ];

  return (
    <header className="site-header">
      <button type="button" className="brand-mark" onClick={() => onNavigate('home')}>
        <img
          src={blueprintMode ? '/assets/brand/logo.webp' : '/assets/brand/capi.png'}
          alt="Capital Cranes®"
          className="brand-logo-img"
        />
        <span className="brand-iso">ISO 9001</span>
      </button>

      <nav className="nav-links" aria-label="Primary Navigation">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={`nav-link ${item.id && activeChapter === item.id ? 'is-active' : ''}`}
            onClick={item.action}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <a href={`tel:${COMPANY_INFO.phones.salesRaw}`} className="header-phone">
          {COMPANY_INFO.phones.sales}
        </a>
        <button type="button" className="btn-enquire" onClick={onOpenEnquiry}>
          <span>Enquire Now</span>
          <ArrowUpRight size={14} />
        </button>
        <button
          type="button"
          className="btn-mobile-menu"
          aria-label="Toggle Menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={17} /> : <Menu size={17} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            padding: '1.25rem 1.5rem 1.75rem',
            borderBottom: '1px solid var(--line)',
            background: 'rgba(250, 248, 244, 0.96)',
            backdropFilter: 'blur(12px)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.9rem 1.5rem',
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className="nav-link"
              onClick={() => {
                setMobileOpen(false);
                item.action();
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

export function TelemetryHUD({
  progress,
  activeChapter,
  blueprintMode,
  onToggleBlueprint,
  onNavigate,
}: {
  progress: number;
  activeChapter: string;
  blueprintMode: boolean;
  onToggleBlueprint: () => void;
  onNavigate: (id: string) => void;
}) {
  const currentMeta = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];
  const pct = Math.round(progress * 100);

  return (
    <>
      <aside className="telemetry-bar" aria-label="Chapter & View Mode">
        <button
          type="button"
          className={`mode-toggle-btn ${blueprintMode ? 'is-blueprint' : ''}`}
          onClick={onToggleBlueprint}
          title="Toggle CAD Blueprint View"
        >
          {blueprintMode ? <Box size={13} /> : <Layers size={13} />}
          <span>{blueprintMode ? 'CAD View' : 'Solid View'}</span>
        </button>
        <div className="telemetry-kv">
          <strong>{currentMeta.code} / 06</strong> — {currentMeta.label}
        </div>
        <div className="telemetry-kv">
          <strong>{pct}%</strong>
        </div>
      </aside>

      <nav className="chapter-rail" aria-label="Story Chapters">
        {CHAPTERS.map((chap) => (
          <button
            key={chap.id}
            type="button"
            className={`chapter-pip ${activeChapter === chap.id ? 'is-active' : ''}`}
            onClick={() => onNavigate(chap.id)}
          >
            <span className="chapter-pip-label">
              {chap.code} {chap.label}
            </span>
            <span className="chapter-pip-bar" />
          </button>
        ))}
      </nav>
    </>
  );
}
