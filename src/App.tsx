import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileText,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { SectionStops } from './three/BayScene';
import { type HoistPartId, type ScrollStateRef } from './three/CraneAssemblies';
import { Header, TelemetryHUD } from './components/HeaderAndHUD';
import {
  CareersBlogsDrawer,
  CatalogueDrawer,
  EnquiryDrawer,
  InstallationGalleryDrawer,
} from './components/Drawers';

const BayScene = lazy(() => import('./three/BayScene').then((m) => ({ default: m.BayScene })));
import {
  ABOUT_PILLARS,
  CATALOGUES,
  CLIENT_LOGO_TRACKS,
  COMPANY_INFO,
  CUSTOMER_SECTORS,
  GLOBAL_COUNTRIES,
  PARTNERS,
  PRODUCTS,
  SERVICES,
  WHY_CHOOSE_ITEMS,
  type CatalogueItem,
  type CranePresetId,
} from './data/capitalData';

gsap.registerPlugin(ScrollTrigger);

const HOIST_PARTS: { id: HoistPartId; label: string; spec: string }[] = [
  {
    id: 'frame',
    label: 'Side Frames',
    spec: 'Bolted Capital Maroon fabricated steel side-plates with high-tensile tie bars & sealed bearing seats.',
  },
  {
    id: 'drum',
    label: 'Rope Drum',
    spec: 'Precision CNC-grooved seamless steel drum with retaining end flanges and true-vertical lift routing.',
  },
  {
    id: 'motor',
    label: 'Drive Motor',
    spec: 'Finned IP55 squirrel-cage crane duty motor with Class-F insulation and thermal overload protection.',
  },
  {
    id: 'gearbox',
    label: 'Gearbox & Brake',
    spec: 'Case-hardened helical gearbox paired with a fail-safe DC electromagnetic disc brake.',
  },
  {
    id: 'hook',
    label: 'Hook Block',
    spec: 'Dual-sheave forged alloy steel hook block on axial thrust bearing with spring safety latch.',
  },
];

export function App() {
  const scrollRef = useRef<ScrollStateRef>({ progress: 0, velocity: 0 });
  const lenisRef = useRef<Lenis | null>(null);

  const [preloaderPct, setPreloaderPct] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const [progress, setProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<CranePresetId>('eot-double');
  const [openWhyIndex, setOpenWhyIndex] = useState(0);
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [highlightedHoistPart, setHighlightedHoistPart] = useState<HoistPartId | null>(null);
  const [sectionStops, setSectionStops] = useState<SectionStops>({
    home: 0,
    about: 0.16,
    products: 0.34,
    precision: 0.52,
    services: 0.72,
    contact: 0.9,
  });

  useEffect(() => {
    const computeStops = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const getStop = (id: string, fallback: number) => {
        const el = document.getElementById(id);
        if (!el) return fallback;
        return Math.min(0.98, Math.max(0, el.offsetTop / maxScroll));
      };
      setSectionStops({
        home: 0,
        about: getStop('about', 0.16),
        products: getStop('products', 0.34),
        precision: getStop('precision', 0.52),
        services: getStop('services', 0.72),
        contact: getStop('contact', 0.9),
      });
    };

    computeStops();
    const ro = new ResizeObserver(computeStops);
    ro.observe(document.body);
    window.addEventListener('resize', computeStops);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', computeStops);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-blueprint', blueprintMode);
    return () => document.body.classList.remove('is-blueprint');
  }, [blueprintMode]);

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryDefaultProduct, setEnquiryDefaultProduct] = useState('Double Girder EOT Cranes');
  const [activeCatalogue, setActiveCatalogue] = useState<CatalogueItem | null>(null);
  const [careersBlogsTab, setCareersBlogsTab] = useState<'careers' | 'blogs' | null>(null);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryFeatured, setGalleryFeatured] = useState<{ src?: string; title?: string }>({});

  const anyOverlayOpen = Boolean(enquiryOpen || activeCatalogue || careersBlogsTab || galleryOpen);

  // Lock background Lenis & page scroll whenever any full-viewport overlay (Gallery, Enquire, etc.) is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (anyOverlayOpen) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [anyOverlayOpen]);

  const closeAllOverlays = useCallback(() => {
    setEnquiryOpen(false);
    setActiveCatalogue(null);
    setCareersBlogsTab(null);
    setGalleryOpen(false);
  }, []);

  const openOverlay = useCallback(
    (kind: 'enquire' | 'careers' | 'blogs' | 'catalogue' | 'gallery', hash: string) => {
      if (window.history.state?.overlay !== kind) {
        window.history.pushState({ overlay: kind }, '', hash);
      }
    },
    []
  );

  const dismissOverlay = useCallback(() => {
    if (window.history.state?.overlay) {
      window.history.back();
    } else {
      closeAllOverlays();
    }
  }, [closeAllOverlays]);

  // Clear blue text selection cleanly when clicking blank space anywhere on the 3D bay,
  // and wire Browser Back / Forward + Escape key navigation.
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (e.detail !== 1) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isEditable = Boolean(target.closest('input, textarea, select'));
      const isBlankArea =
        target === document.documentElement ||
        target === document.body ||
        target.classList.contains('story-flow') ||
        target.classList.contains('story-section');
      if (!isEditable && isBlankArea) {
        window.getSelection()?.removeAllRanges();
      } else if (!isEditable && !target.closest('p, li, h1, h2, h3, h4, span')) {
        window.getSelection()?.removeAllRanges();
      }
    };

    const onPopState = (e: PopStateEvent) => {
      const st = e.state as { overlay?: string; section?: string } | null;
      if (!st?.overlay) {
        closeAllOverlays();
      }
      const sectionId = st?.section || window.location.hash.replace('#', '');
      if (sectionId && !st?.overlay) {
        const el = document.getElementById(sectionId);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -76, duration: 1.0 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismissOverlay();
      }
    };

    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [closeAllOverlays, dismissOverlay]);

  useEffect(() => {
    let val = 0;
    const timer = window.setInterval(() => {
      val += Math.floor(Math.random() * 24) + 14;
      if (val >= 100) {
        setPreloaderPct(100);
        window.clearInterval(timer);
        window.setTimeout(() => setPreloaderDone(true), 240);
      } else {
        setPreloaderPct(val);
      }
    }, 60);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const masterTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const vel = self.getVelocity();
        scrollRef.current.progress = self.progress;
        scrollRef.current.velocity = vel;
        setProgress(self.progress);

        // Accelerate moving marquee bars smoothly with scroll inertia
        const rate = 1 + Math.min(1.6, Math.abs(vel) / 1400);
        document.querySelectorAll('.marquee-track').forEach((el) => {
          el.getAnimations().forEach((anim) => {
            anim.playbackRate = rate;
          });
        });
      },
    });

    const sectionIds = ['home', 'about', 'products', 'precision', 'services', 'contact'];
    const sectionTriggers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 52%',
        end: 'bottom 48%',
        onEnter: () => setActiveChapter(id),
        onEnterBack: () => setActiveChapter(id),
      });
    });

    const revealEls = gsap.utils.toArray<HTMLElement>('.js-reveal');
    const revealTweens = revealEls.map((el) =>
      gsap.fromTo(
        el,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      )
    );

    return () => {
      masterTrigger.kill();
      sectionTriggers.forEach((st) => st?.kill());
      revealTweens.forEach((tw) => tw.kill());
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  const navigateTo = useCallback((id: string) => {
    closeAllOverlays();
    if (window.location.hash !== `#${id}`) {
      window.history.pushState({ section: id }, '', `#${id}`);
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -76, duration: 1.35 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, [closeAllOverlays]);

  const openEnquiryWith = useCallback(
    (subject: string) => {
      setEnquiryDefaultProduct(subject);
      setEnquiryOpen(true);
      openOverlay('enquire', '#enquire');
    },
    [openOverlay]
  );

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  return (
    <>
      {/* Preloader */}
      <div className={`preloader ${preloaderDone ? 'is-done' : ''}`} aria-hidden={preloaderDone}>
        <div className="preloader-top">
          <span>Capital Cranes® · {COMPANY_INFO.certification}</span>
          <span>Chennai · South India · MENA</span>
        </div>
        <div className="preloader-center">
          <h2 className="preloader-title">
            Engineered to Lift. Built to Endure.
          </h2>
          <div className="preloader-bar-wrap">
            <div className="preloader-bar-fill" style={{ width: `${preloaderPct}%` }} />
          </div>
        </div>
        <div className="preloader-bottom">
          <span>Initializing overhead bay &amp; hoist kinematics</span>
          <span className="preloader-pct">{String(preloaderPct).padStart(3, '0')}%</span>
        </div>
      </div>

      {/* Fixed Full-Viewport 3D Crane Bay (Code-Split) */}
      <Suspense fallback={null}>
        <BayScene
          scrollRef={scrollRef}
          sectionStops={sectionStops}
          selectedProduct={selectedProductId}
          blueprintMode={blueprintMode}
          highlightedHoistPart={highlightedHoistPart}
        />
      </Suspense>

      {/* Floating Unboxed Navigation & Telemetry */}
      <Header
        activeChapter={activeChapter}
        blueprintMode={blueprintMode}
        onNavigate={navigateTo}
        onOpenEnquiry={() => openEnquiryWith(selectedProduct.name)}
        onOpenCareersBlogs={(tab) => {
          setCareersBlogsTab(tab);
          openOverlay(tab, `#${tab}`);
        }}
      />
      <TelemetryHUD
        progress={progress}
        activeChapter={activeChapter}
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode((b) => !b)}
        onNavigate={navigateTo}
      />

      {/* Unboxed Scroll-Driven Narrative */}
      <main className="story-flow">
        {/* ACT 1: HERO — Pure Open Typography Over Overhead LCS */}
        <section id="home" className="story-section hero-section">
          <div className="hero-open mist-left interactive-panel">
            <span className="eyebrow">
              {COMPANY_INFO.certification} · {COMPANY_INFO.foundedNote}
            </span>
            <h1 className="display-h1">
              Precision Lifting.
              <br />
              Engineered in Motion.
            </h1>
            <p className="lead-copy">
              {COMPANY_INFO.aboutIntro} Scroll to traverse our overhead bay—from curved
              aluminium Light Crane Systems to full-span Double Girder EOTs and tandem lifts.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigateTo('products')}
              >
                <span>Explore Crane Systems</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn-text-link"
                onClick={() => navigateTo('about')}
              >
                <span>Scroll the bay</span>
                <ArrowDown size={14} />
              </button>
            </div>
          </div>

          <div className="hero-meta-strip interactive-panel">
            <div>
              <div className="meta-item-label">Installations</div>
              <div className="meta-item-val">200+ Industrial Clients</div>
            </div>
            <div>
              <div className="meta-item-label">Lifting Range</div>
              <div className="meta-item-val">125 kg – 100+ Tonnes</div>
            </div>
            <div>
              <div className="meta-item-label">Global Alliances</div>
              <div className="meta-item-val">KITO · eepos · Gunnebo</div>
            </div>
            <div>
              <div className="meta-item-label">24/7 Service Desk</div>
              <div className="meta-item-val">{COMPANY_INFO.phones.service}</div>
            </div>
          </div>
        </section>

        {/* ACT 2: ABOUT US — Unboxed Editorial Band */}
        <section id="about" className="story-section story-section--tall">
          <div className="mist-band interactive-panel js-reveal">
            <div className="about-layout">
              <div>
                <span className="eyebrow">02 · About Capital Cranes®</span>
                <h2 className="display-h2">Welcome To Capital Cranes®</h2>
                <p className="lead-copy" style={{ marginBottom: '0.85rem' }}>
                  {COMPANY_INFO.aboutIntro}
                </p>
                <p className="lead-copy" style={{ fontSize: '0.9rem' }}>
                  Backed by over 20 years of collective industry expertise, our Chennai
                  manufacturing units deliver ISO 9001-certified material handling systems across
                  South India, Pan-India, and MENA markets.
                </p>

                <div className="tri-strip">
                  <button type="button" className="btn-text-link" onClick={() => navigateTo('products')}>
                    <span>Explore Our Products</span>
                    <ArrowUpRight size={14} />
                  </button>
                  <button type="button" className="btn-text-link" onClick={() => navigateTo('services')}>
                    <span>Discover Our Services</span>
                    <ArrowUpRight size={14} />
                  </button>
                  <button type="button" className="btn-text-link" onClick={() => navigateTo('precision')}>
                    <span>Our Partnerships</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>

              <div className="pillars-stack">
                {ABOUT_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="pillar-row">
                    <div className="pillar-header">
                      <h3 className="pillar-title">{pillar.title}</h3>
                      <span className="pillar-idx">{pillar.index}</span>
                    </div>
                    {pillar.points ? (
                      <ul className="pillar-list">
                        {pillar.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        style={{
                          margin: 0,
                          fontSize: '0.88rem',
                          lineHeight: 1.54,
                          color: 'var(--ink-muted)',
                        }}
                      >
                        {pillar.body}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACT 3: PRODUCTS — Unboxed Typographic Switcher Left + Wide Open 3D Stage Right */}
        <section id="products" className="story-section story-section--tall">
          <div className="products-layout">
            <div className="mist-left interactive-panel js-reveal">
              <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>
                03 · Product Showcase
              </span>
              <h2 className="display-h2" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', marginBottom: 0 }}>
                Crane &amp; Hoist Systems
              </h2>

              <div className="product-typo-list" role="tablist" aria-label="Crane Products">
                {PRODUCTS.map((prod) => (
                  <button
                    key={prod.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedProductId === prod.id}
                    className={`product-typo-btn ${
                      selectedProductId === prod.id ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedProductId(prod.id)}
                  >
                    <span className="product-typo-left">
                      <span className="product-typo-dot" />
                      <span className="product-typo-name">{prod.name}</span>
                    </span>
                    <span className="product-typo-cap">{prod.capacity}</span>
                  </button>
                ))}
              </div>

              <div className="product-spec-strip">
                <div className="product-thumb-row">
                  <button
                    type="button"
                    className="product-thumb-btn"
                    onClick={() => {
                      setGalleryFeatured({ src: selectedProduct.photo, title: selectedProduct.name });
                      setGalleryOpen(true);
                      openOverlay('gallery', '#gallery');
                    }}
                    title="Inspect field installation photo"
                  >
                    <img src={selectedProduct.photo} alt={selectedProduct.name} />
                  </button>
                  <p
                    style={{
                      fontSize: '0.84rem',
                      lineHeight: 1.5,
                      color: 'var(--ink-muted)',
                      margin: 0,
                    }}
                  >
                    {selectedProduct.description}
                  </p>
                </div>

                <div className="spec-inline-meta">
                  <span>
                    <strong>SWL</strong> {selectedProduct.capacity}
                  </span>
                  <span>
                    <strong>SPAN</strong> {selectedProduct.span}
                  </span>
                  <span>
                    <strong>CODE</strong> {selectedProduct.code}
                  </span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.35rem', alignItems: 'center' }}>
                  <button
                    type="button"
                    className="btn-text-link"
                    onClick={() => openEnquiryWith(selectedProduct.name)}
                  >
                    <span>Request Specification</span>
                    <ArrowUpRight size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn-text-link"
                    onClick={() => {
                      setGalleryFeatured({ src: selectedProduct.photo, title: selectedProduct.name });
                      setGalleryOpen(true);
                      openOverlay('gallery', '#gallery');
                    }}
                  >
                    <span>Installation Photo</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </div>

            <div />
          </div>
        </section>

        {/* ACT 4: EXPLODED PRECISION — Unboxed Right Editorial + Partners */}
        <section id="precision" className="story-section story-section--tall">
          <div className="precision-layout">
            <div />

            <div className="mist-right interactive-panel js-reveal">
              <span className="eyebrow">04 · Engineering Breakdown</span>
              <h2 className="display-h2">Why Choose Capital Cranes®</h2>
              <p className="lead-copy" style={{ fontSize: '0.88rem' }}>
                Hover or select a hoist sub-assembly to inspect it live on the 3D test rig:
              </p>

              <div className="hoist-parts-inline" role="group" aria-label="Hoist Sub-Assemblies">
                {HOIST_PARTS.map((part) => (
                  <button
                    key={part.id}
                    type="button"
                    className={`hoist-part-link ${highlightedHoistPart === part.id ? 'is-active' : ''}`}
                    onMouseEnter={() => setHighlightedHoistPart(part.id)}
                    onMouseLeave={() => setHighlightedHoistPart(null)}
                    onClick={() =>
                      setHighlightedHoistPart((prev) => (prev === part.id ? null : part.id))
                    }
                  >
                    {part.label}
                  </button>
                ))}
              </div>

              {highlightedHoistPart && (
                <div className="hoist-part-readout">
                  {HOIST_PARTS.find((p) => p.id === highlightedHoistPart)?.spec}
                </div>
              )}

              <div className="accordion-list">
                {WHY_CHOOSE_ITEMS.map((item, idx) => {
                  const isOpen = openWhyIndex === idx;
                  return (
                    <div key={item.code} className="accordion-item">
                      <button
                        type="button"
                        className="accordion-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenWhyIndex(isOpen ? -1 : idx)}
                      >
                        <span className="accordion-trigger-left">
                          <span className="product-code" style={{ minWidth: 26 }}>
                            {item.code}
                          </span>
                          <span>{item.title}</span>
                        </span>
                        <ChevronDown
                          size={15}
                          style={{
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.25s ease',
                          }}
                        />
                      </button>
                      {isOpen && <div className="accordion-body">{item.summary}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mist-band interactive-panel js-reveal" style={{ marginTop: '1.5rem', padding: '1.5rem 0' }}>
            <div className="partners-row" style={{ marginTop: 0 }}>
              {PARTNERS.map((partner) => (
                <div key={partner.name}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.55rem' }}>
                    <img src={partner.logo} alt={partner.name} className="partner-logo-img" />
                    <span className="partner-origin">{partner.origin}</span>
                  </div>
                  <div
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: 500,
                      color: 'var(--maroon)',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {partner.specialty}
                  </div>
                  <p style={{ margin: '0 0 0.7rem', fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--ink-muted)' }}>
                    {partner.description}
                  </p>
                  <button
                    type="button"
                    className="btn-text-link"
                    onClick={() => {
                      setGalleryFeatured({ src: partner.photo, title: `${partner.name} · ${partner.specialty}` });
                      setGalleryOpen(true);
                      openOverlay('gallery', '#gallery');
                    }}
                  >
                    <span>Inspect {partner.name} hardware</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACT 5: SERVICES & TANDEM SYNCHRONIZATION — Unboxed Editorial Rows */}
        <section id="services" className="story-section story-section--tall">
          <div className="mist-band interactive-panel js-reveal">
            <div style={{ maxWidth: 620 }}>
              <span className="eyebrow">05 · Services &amp; Lifecycle Support</span>
              <h2 className="display-h2">Engineering Services &amp; 24/7 Support</h2>
              <p className="lead-copy" style={{ fontSize: '0.92rem' }}>
                Synchronized multi-crane tandem lifts, 24/7 emergency breakdown assistance, Annual
                Service Contracts (ASC), retrofitting, and certified load testing.
              </p>
            </div>

            <div className="services-editorial-grid">
              {SERVICES.map((srv) => (
                <article key={srv.code} className="service-row">
                  <div>
                    <div className="service-meta">
                      <span>{srv.code}</span>
                      <span>{srv.metric}</span>
                    </div>
                    <h3 className="service-title">{srv.title}</h3>
                    <p className="service-desc">{srv.description}</p>
                  </div>

                  <button
                    type="button"
                    className="btn-text-link"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => openEnquiryWith(srv.title)}
                  >
                    <span>Book service consultation</span>
                    <ArrowUpRight size={14} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ACT 6: FULL-BLEED EDITORIAL BAND — GLOBAL PRESENCE, CUSTOMERS, CATALOGUES & CHENNAI UNITS */}
        <section id="contact" className="editorial-band-section interactive-panel">
          <div id="customers" className="js-reveal">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <span className="eyebrow">06 · Global Reach &amp; Clients</span>
                <h2 className="display-h2" style={{ marginBottom: '0.35rem' }}>
                  Engineered in Chennai. Trusted Across 9 Nations.
                </h2>
                <p className="lead-copy" style={{ fontSize: '0.94rem' }}>
                  Delivering overhead cranes and lifting systems to 200+ automotive, aerospace,
                  heavy engineering, and infrastructure leaders across India, MENA, and Africa.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-text-link"
                  onClick={() => {
                    setGalleryFeatured({});
                    setGalleryOpen(true);
                    openOverlay('gallery', '#gallery');
                  }}
                >
                  <span>Installation Gallery</span>
                  <ArrowUpRight size={14} />
                </button>
                <button
                  type="button"
                  className="btn-text-link"
                  onClick={() => {
                    setCareersBlogsTab('careers');
                    openOverlay('careers', '#careers');
                  }}
                >
                  <span>Careers</span>
                  <ArrowUpRight size={14} />
                </button>
                <button
                  type="button"
                  className="btn-text-link"
                  onClick={() => {
                    setCareersBlogsTab('blogs');
                    openOverlay('blogs', '#blogs');
                  }}
                >
                  <span>Engineering Blogs</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>

            {/* Moving Global Presence Export Bar with Official Flags */}
            <div className="global-strip" aria-label="Our Global Presence">
              <div className="marquee-viewport">
                <div className="marquee-track marquee-track--left">
                  {[0, 1].map((dup) => (
                    <div key={dup} style={{ display: 'flex', alignItems: 'center' }}>
                      {GLOBAL_COUNTRIES.map((item) => (
                        <div key={`${dup}-${item.code}`} className="global-item">
                          {item.flag && (
                            <img src={item.flag} alt={item.country} className="global-flag-img" />
                          )}
                          <span className="global-code">{item.code}</span>
                          <span className="global-country">{item.country}</span>
                          <span className="global-role">{item.role}</span>
                          <span className="global-sep">/</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3 Counter-Scrolling Real Client Logo Marquee Bars (Monochrome -> Color on Hover) */}
            <div className="customer-marquee-stack" aria-label="Our Customers">
              {CLIENT_LOGO_TRACKS.map((logos, rowIdx) => {
                const trackClass =
                  rowIdx === 1
                    ? 'marquee-track marquee-track--right'
                    : rowIdx === 2
                      ? 'marquee-track marquee-track--left-slow'
                      : 'marquee-track marquee-track--left';

                return (
                  <div key={rowIdx} className="customer-marquee-row">
                    <div className="marquee-viewport">
                      <div className={trackClass}>
                        {[0, 1].map((dup) => (
                          <div key={dup} style={{ display: 'flex', alignItems: 'center' }}>
                            {logos.map((logoSrc, idx) => (
                              <div key={`${dup}-${rowIdx}-${idx}`} className="client-logo-cell">
                                <img
                                  src={logoSrc}
                                  alt="Capital Cranes Industrial Client"
                                  className="client-logo-img"
                                  loading="lazy"
                                />
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="sectors-row">
              {CUSTOMER_SECTORS.map((sec) => (
                <div key={sec.sector}>
                  <div className="product-code" style={{ marginBottom: '0.28rem' }}>
                    {sec.count}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, marginBottom: '0.3rem' }}>
                    {sec.sector}
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', lineHeight: 1.48 }}>
                    {sec.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="catalogues" className="js-reveal" style={{ marginTop: '3.5rem', paddingTop: '2.5rem', borderTop: '1px solid var(--line-strong)' }}>
            <span className="eyebrow">Downloads &amp; Specifications</span>
            <h3 className="display-h2" style={{ fontSize: '1.75rem', marginBottom: 0 }}>
              Engineering Catalogues
            </h3>
            <div className="catalogues-row">
              {CATALOGUES.map((cat) => (
                <div key={cat.id} className="catalogue-row-item">
                  <div>
                    <div className="service-meta" style={{ marginBottom: '0.35rem' }}>
                      <span>{cat.publisher}</span>
                    </div>
                    <h4 className="pillar-title" style={{ fontSize: '1.05rem', marginBottom: '0.4rem' }}>
                      {cat.title}
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.84rem', lineHeight: 1.5, color: 'var(--ink-muted)' }}>
                      {cat.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-text-link"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => {
                      setActiveCatalogue(cat);
                      openOverlay('catalogue', '#catalogues');
                    }}
                  >
                    <FileText size={14} />
                    <span>Inspect specifications</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="facilities-grid js-reveal">
            {COMPANY_INFO.units.map((unit) => (
              <div key={unit.name}>
                <div className="service-meta" style={{ marginBottom: '0.4rem' }}>
                  <span>{unit.name}</span>
                  <span>{unit.coords}</span>
                </div>
                <h3 className="display-h2" style={{ fontSize: '1.45rem', marginBottom: '0.45rem' }}>
                  {unit.city}
                </h3>
                <p
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.55rem',
                    fontSize: '0.9rem',
                    lineHeight: 1.55,
                    color: 'var(--ink-muted)',
                    margin: 0,
                  }}
                >
                  <MapPin size={16} style={{ flexShrink: 0, marginTop: 3, color: 'var(--maroon)' }} />
                  <span>{unit.address}</span>
                </p>
              </div>
            ))}
          </div>

          <div
            className="js-reveal"
            style={{
              marginTop: '3rem',
              paddingTop: '2.5rem',
              borderTop: '1px solid var(--line-strong)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <div>
              <span className="eyebrow">Engineering &amp; Sales Desk · {COMPANY_INFO.hours}</span>
              <h3 className="display-h2" style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>
                Ready to Engineer Your Next Lifting Bay?
              </h3>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.35rem',
                  fontSize: '0.84rem',
                  color: 'var(--ink-muted)',
                }}
              >
                <a href={`tel:${COMPANY_INFO.phones.salesRaw}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Phone size={14} color="var(--maroon)" />
                  Sales: {COMPANY_INFO.phones.sales}
                </a>
                <a href={`tel:${COMPANY_INFO.phones.serviceRaw}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Phone size={14} color="var(--maroon)" />
                  24/7 Service: {COMPANY_INFO.phones.service}
                </a>
                <a href={`mailto:${COMPANY_INFO.emails.sales}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Mail size={14} color="var(--maroon)" />
                  {COMPANY_INFO.emails.sales}
                </a>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary"
              onClick={() => openEnquiryWith('Double Girder EOT Cranes')}
            >
              <span>Enquire Now</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <img
              src="/assets/brand/logo.webp"
              alt="Capital Cranes®"
              style={{ height: 28, width: 'auto', display: 'block', marginBottom: '0.85rem' }}
            />
            <p style={{ margin: '0 0 0.85rem', fontSize: '0.86rem', lineHeight: 1.55, color: 'rgba(236,233,226,0.92)', maxWidth: '34ch' }}>
              {COMPANY_INFO.legalName} — {COMPANY_INFO.certification}. {COMPANY_INFO.tagline}.
            </p>
            <div style={{ fontSize: '0.74rem', color: 'rgba(236,233,226,0.84)' }}>
              Authorized Partners: KITO · eepos · Gunnebo
            </div>
          </div>

          <div>
            <div className="footer-heading">Navigation</div>
            <ul className="footer-links">
              <li><button type="button" onClick={() => navigateTo('home')}>Home</button></li>
              <li><button type="button" onClick={() => navigateTo('about')}>About Us</button></li>
              <li><button type="button" onClick={() => navigateTo('products')}>Products</button></li>
              <li><button type="button" onClick={() => navigateTo('services')}>Services</button></li>
              <li><button type="button" onClick={() => navigateTo('customers')}>Our Customers</button></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Resources</div>
            <ul className="footer-links">
              <li><button type="button" onClick={() => navigateTo('catalogues')}>Catalogues</button></li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setCareersBlogsTab('careers');
                    openOverlay('careers', '#careers');
                  }}
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setCareersBlogsTab('blogs');
                    openOverlay('blogs', '#blogs');
                  }}
                >
                  Blogs
                </button>
              </li>
              <li><button type="button" onClick={() => openEnquiryWith('Double Girder EOT Cranes')}>Enquire Now</button></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Contact Desk</div>
            <ul className="footer-links">
              <li><a href={`tel:${COMPANY_INFO.phones.salesRaw}`}>{COMPANY_INFO.phones.sales}</a></li>
              <li><a href={`tel:${COMPANY_INFO.phones.serviceRaw}`}>24/7: {COMPANY_INFO.phones.service}</a></li>
              <li><a href={`mailto:${COMPANY_INFO.emails.sales}`}>{COMPANY_INFO.emails.sales}</a></li>
              <li><a href={`mailto:${COMPANY_INFO.emails.support}`}>{COMPANY_INFO.emails.support}</a></li>
              <li><a href={`mailto:${COMPANY_INFO.emails.design}`}>{COMPANY_INFO.emails.design}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {COMPANY_INFO.brand} ({COMPANY_INFO.legalName}). All rights reserved.</span>
          <span>{COMPANY_INFO.hours}</span>
        </div>
      </footer>

      {/* Interactive Overlays */}
      <EnquiryDrawer
        open={enquiryOpen}
        defaultProduct={enquiryDefaultProduct}
        onClose={dismissOverlay}
      />
      <CatalogueDrawer
        catalogue={activeCatalogue}
        onClose={dismissOverlay}
        onRequestQuote={(title) => {
          setActiveCatalogue(null);
          openEnquiryWith(title);
        }}
      />
      <CareersBlogsDrawer
        tab={careersBlogsTab}
        onChangeTab={(t) => {
          setCareersBlogsTab(t);
          openOverlay(t, `#${t}`);
        }}
        onClose={dismissOverlay}
      />
      <InstallationGalleryDrawer
        open={galleryOpen}
        featuredPhoto={galleryFeatured.src}
        featuredTitle={galleryFeatured.title}
        onClose={dismissOverlay}
        onEnquire={(subject) => {
          setGalleryOpen(false);
          openEnquiryWith(subject);
        }}
      />
    </>
  );
}

export default App;
