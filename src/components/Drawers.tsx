import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Download, Mail, MapPin, Phone, X } from 'lucide-react';
import {
  BLOG_POSTS,
  CAREER_INFO,
  COMPANY_INFO,
  GALLERY_PHOTOS,
  PRODUCTS,
  type CatalogueItem,
} from '../data/capitalData';

export function EnquiryDrawer({
  open,
  defaultProduct,
  onClose,
}: {
  open: boolean;
  defaultProduct: string;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [swlTonnes, setSwlTonnes] = useState(10);
  const [spanMeters, setSpanMeters] = useState(18);
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    equipment: defaultProduct || 'Double Girder EOT Cranes',
    capacity: '10 Tonnes',
    span: '18 Meters',
    notes: '',
  });

  const recommendedSystem =
    swlTonnes <= 2
      ? 'Light Crane Systems (LCS)'
      : swlTonnes <= 15 && spanMeters <= 22
        ? 'Single Girder EOT Cranes'
        : 'Double Girder EOT Cranes';

  const recommendedDuty =
    swlTonnes >= 25 ? 'FEM 3m / IS 3177 Class III–IV' : 'FEM 2m / IS 3177 Class II';

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      if (defaultProduct) {
        setForm((prev) => ({ ...prev, equipment: defaultProduct }));
      }
    }
  }, [open, defaultProduct]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="drawer-backdrop" data-lenis-prevent onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>
              Request a Quote
            </span>
            <h3 className="display-h2" style={{ margin: 0 }}>
              Enquire With Capital Cranes®
            </h3>
          </div>
          <button type="button" className="overlay-close-btn" onClick={onClose}>
            <span>← Back</span>
            <X size={15} />
          </button>
        </div>

        <div className="overlay-split">
          <div>
            <p className="lead-copy" style={{ marginBottom: '1.5rem' }}>
              Configure your bay load and span below or send your exact crane specifications to
              our Chennai engineering desk.
            </p>
            <div className="bay-configurator">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  marginBottom: '0.75rem',
                }}
              >
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  Bay &amp; Load Configurator
                </span>
                <span className="product-code">{recommendedDuty}</span>
              </div>

              <div className="form-row-2" style={{ marginBottom: '0.85rem' }}>
                <label className="form-field">
                  <span className="form-label">
                    Required SWL: <strong>{swlTonnes} Tonnes</strong>
                  </span>
                  <input
                    type="range"
                    min={0.5}
                    max={100}
                    step={0.5}
                    value={swlTonnes}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setSwlTonnes(v);
                      setForm((prev) => ({ ...prev, capacity: `${v} Tonnes` }));
                    }}
                  />
                </label>
                <label className="form-field">
                  <span className="form-label">
                    Bay Span: <strong>{spanMeters} Meters</strong>
                  </span>
                  <input
                    type="range"
                    min={6}
                    max={35}
                    step={1}
                    value={spanMeters}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setSpanMeters(v);
                      setForm((prev) => ({ ...prev, span: `${v} Meters` }));
                    }}
                  />
                </label>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontSize: '0.84rem',
                }}
              >
                <span>
                  Recommended: <strong>{recommendedSystem}</strong>
                </span>
                <button
                  type="button"
                  className="btn-text-link"
                  style={{ fontSize: '0.76rem' }}
                  onClick={() => setForm((prev) => ({ ...prev, equipment: recommendedSystem }))}
                >
                  Apply to RFQ
                </button>
              </div>
            </div>

            <div
              style={{
                marginTop: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.45rem',
                fontSize: '0.82rem',
                color: 'var(--ink-muted)',
              }}
            >
              <span>Sales: {COMPANY_INFO.phones.sales} · {COMPANY_INFO.emails.sales}</span>
              <span>24/7 Service: {COMPANY_INFO.phones.service} · {COMPANY_INFO.emails.support}</span>
              <span>Design Desk: {COMPANY_INFO.emails.design}</span>
            </div>
          </div>

          <div>
            {submitted ? (
              <div style={{ borderTop: '2px solid var(--maroon)', paddingTop: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--maroon)' }}>
                  <CheckCircle2 size={22} />
                  <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                    Specification Brief Prepared
                  </strong>
                </div>
                <p className="lead-copy" style={{ marginTop: '0.75rem' }}>
                  Thank you, <strong>{form.name || 'Partner'}</strong>. Your requirement for{' '}
                  <strong>
                    {form.equipment} ({form.capacity} · {form.span})
                  </strong>{' '}
                  is ready for our Chennai engineering desk.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginTop: '1.5rem' }}>
                  <a
                    className="btn-primary"
                    href={`mailto:${COMPANY_INFO.emails.sales}?subject=${encodeURIComponent(
                      `RFQ: ${form.equipment} (${form.capacity})`
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nCompany: ${form.company}\nPhone: ${form.phone}\nEquipment: ${form.equipment}\nCapacity: ${form.capacity}\nSpan: ${form.span}\nNotes: ${form.notes}`
                    )}`}
                  >
                    <Mail size={15} />
                    <span>Send to {COMPANY_INFO.emails.sales}</span>
                  </a>
                  <a className="btn-text-link" href={`tel:${COMPANY_INFO.phones.salesRaw}`}>
                    <Phone size={14} />
                    <span>Call {COMPANY_INFO.phones.sales}</span>
                  </a>
                  <button type="button" className="btn-text-link" onClick={() => setSubmitted(false)}>
                    Edit Requirement
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <label className="form-field">
                    <span className="form-label">Your Name *</span>
                    <input
                      required
                      className="form-input"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                    />
                  </label>
                  <label className="form-field">
                    <span className="form-label">Company / Plant</span>
                    <input
                      className="form-input"
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Organization name"
                    />
                  </label>
                </div>

                <div className="form-row-2">
                  <label className="form-field">
                    <span className="form-label">Work Email *</span>
                    <input
                      required
                      type="email"
                      className="form-input"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                    />
                  </label>
                  <label className="form-field">
                    <span className="form-label">Phone / WhatsApp *</span>
                    <input
                      required
                      className="form-input"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 ..."
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span className="form-label">Equipment / Service Required</span>
                  <select
                    className="form-select"
                    value={form.equipment}
                    onChange={(e) => setForm({ ...form, equipment: e.target.value })}
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.capacity})
                      </option>
                    ))}
                    <option value="24/7 Emergency Breakdown / ASC">24/7 Emergency Breakdown / ASC</option>
                    <option value="Crane Retrofitting / Load Testing">Crane Retrofitting / Certified Load Testing</option>
                    <option value="Tandem Lifting & Automation">Tandem Lifting &amp; Crane Automation</option>
                  </select>
                </label>

                <div className="form-row-2">
                  <label className="form-field">
                    <span className="form-label">Safe Working Load (SWL)</span>
                    <input
                      className="form-input"
                      value={form.capacity}
                      onChange={(e) => setForm({ ...form, capacity: e.target.value })}
                      placeholder="e.g. 15 Tonnes"
                    />
                  </label>
                  <label className="form-field">
                    <span className="form-label">Bay Span / Lift Height</span>
                    <input
                      className="form-input"
                      value={form.span}
                      onChange={(e) => setForm({ ...form, span: e.target.value })}
                      placeholder="e.g. 20m Span / 9m Lift"
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span className="form-label">Bay Conditions &amp; Application Notes</span>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Indoor/outdoor, duty cycle, KITO/eepos integration, or location..."
                  />
                </label>

                <div>
                  <button type="submit" className="btn-primary">
                    <span>Request Engineering Proposal</span>
                    <ArrowUpRight size={15} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CatalogueDrawer({
  catalogue,
  onClose,
  onRequestQuote,
}: {
  catalogue: CatalogueItem | null;
  onClose: () => void;
  onRequestQuote: (subject: string) => void;
}) {
  if (!catalogue) return null;

  return (
    <div className="drawer-backdrop" data-lenis-prevent onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              {catalogue.publisher}
            </span>
            <h3 className="display-h2" style={{ margin: 0 }}>
              {catalogue.title}
            </h3>
          </div>
          <button type="button" className="overlay-close-btn" onClick={onClose}>
            <span>← Back</span>
            <X size={15} />
          </button>
        </div>

        <div className="overlay-split">
          <div>
            <div className="spec-table-3" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 0 }}>
              <div className="spec-table-cell">
                <div className="spec-table-label">Edition</div>
                <div className="spec-table-val">{catalogue.pages}</div>
              </div>
              <div className="spec-table-cell">
                <div className="spec-table-label">Compliance</div>
                <div className="spec-table-val">ISO 9001 Reference</div>
              </div>
            </div>
            <p className="lead-copy" style={{ marginTop: '1rem' }}>
              {catalogue.summary}
            </p>
          </div>

          <div>
            <h4 className="pillar-title" style={{ marginBottom: '0.75rem' }}>
              Included Engineering Tables &amp; Drawings
            </h4>
            <ul className="pillar-list" style={{ marginBottom: '1.75rem' }}>
              {catalogue.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
              {catalogue.pdfUrl && (
                <a href={catalogue.pdfUrl} download className="btn-primary">
                  <Download size={15} />
                  <span>Download Official PDF</span>
                </a>
              )}
              <button
                type="button"
                className={catalogue.pdfUrl ? 'btn-text-link' : 'btn-primary'}
                onClick={() => onRequestQuote(catalogue.title)}
              >
                <span>Request GA Drawings / Proposal</span>
                <ArrowUpRight size={14} />
              </button>
              <a
                className="btn-text-link"
                href={`mailto:${COMPANY_INFO.emails.design}?subject=${encodeURIComponent(
                  `Catalogue Request: ${catalogue.title}`
                )}`}
              >
                <span>Email {COMPANY_INFO.emails.design}</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CareersBlogsDrawer({
  tab,
  onChangeTab,
  onClose,
}: {
  tab: 'careers' | 'blogs' | null;
  onChangeTab: (t: 'careers' | 'blogs') => void;
  onClose: () => void;
  onApplyRole?: (roleTitle: string) => void;
}) {
  const [careerSubmitted, setCareerSubmitted] = useState(false);
  const [resumeName, setResumeName] = useState('');
  const [careerForm, setCareerForm] = useState({
    name: '',
    email: '',
    phone: '',
    position: 'Service Engineer',
    experience: '',
    message: '',
  });

  useEffect(() => {
    setCareerSubmitted(false);
  }, [tab]);

  if (!tab) return null;

  return (
    <div className="drawer-backdrop" data-lenis-prevent onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>
              Careers &amp; Insights
            </span>
            <div className="tabs-bar">
              <button
                type="button"
                className={`tab-btn ${tab === 'careers' ? 'is-active' : ''}`}
                onClick={() => onChangeTab('careers')}
              >
                Careers
              </button>
              <button
                type="button"
                className={`tab-btn ${tab === 'blogs' ? 'is-active' : ''}`}
                onClick={() => onChangeTab('blogs')}
              >
                Technical Blogs
              </button>
            </div>
          </div>
          <button type="button" className="overlay-close-btn" onClick={onClose}>
            <span>← Back</span>
            <X size={15} />
          </button>
        </div>

        {tab === 'careers' ? (
          <div className="overlay-split">
            <div>
              <h3 className="display-h2" style={{ marginBottom: '0.85rem' }}>
                {CAREER_INFO.heading}
              </h3>
              <p className="lead-copy">{CAREER_INFO.intro}</p>

              <ul className="career-locations-list">
                {CAREER_INFO.locations.map((loc, idx) => (
                  <li key={loc} className="career-location-item">
                    <span>
                      <MapPin size={15} color="var(--maroon)" />
                      {loc}
                    </span>
                    <span className="product-code">0{idx + 1}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              {careerSubmitted ? (
                <div style={{ borderTop: '2px solid var(--maroon)', paddingTop: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: 'var(--maroon)' }}>
                    <CheckCircle2 size={22} />
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
                      Application Ready
                    </strong>
                  </div>
                  <p className="lead-copy" style={{ marginTop: '0.75rem' }}>
                    Thank you, <strong>{careerForm.name}</strong>. Send your prepared application
                    and resume{resumeName ? ` (${resumeName})` : ''} directly to our hiring desk.
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginTop: '1.35rem' }}>
                    <a
                      className="btn-primary"
                      href={`mailto:${COMPANY_INFO.emails.sales}?subject=${encodeURIComponent(
                        `Career Application: ${careerForm.position} — ${careerForm.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${careerForm.name}\nEmail: ${careerForm.email}\nPhone: ${careerForm.phone}\nPosition: ${careerForm.position}\nExperience: ${careerForm.experience}\nResume File: ${resumeName || 'Attach resume before sending'}\nMessage: ${careerForm.message}`
                      )}`}
                    >
                      <Mail size={15} />
                      <span>Send Application via Email</span>
                    </a>
                    <button type="button" className="btn-text-link" onClick={() => setCareerSubmitted(false)}>
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  className="form-grid"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setCareerSubmitted(true);
                  }}
                >
                  <div className="form-row-2">
                    <label className="form-field">
                      <span className="form-label">Name *</span>
                      <input
                        required
                        className="form-input"
                        placeholder="Your full name"
                        value={careerForm.name}
                        onChange={(e) => setCareerForm({ ...careerForm, name: e.target.value })}
                      />
                    </label>
                    <label className="form-field">
                      <span className="form-label">Email *</span>
                      <input
                        required
                        type="email"
                        className="form-input"
                        placeholder="you@email.com"
                        value={careerForm.email}
                        onChange={(e) => setCareerForm({ ...careerForm, email: e.target.value })}
                      />
                    </label>
                  </div>

                  <div className="form-row-2">
                    <label className="form-field">
                      <span className="form-label">Phone *</span>
                      <input
                        required
                        className="form-input"
                        placeholder="+91 ..."
                        value={careerForm.phone}
                        onChange={(e) => setCareerForm({ ...careerForm, phone: e.target.value })}
                      />
                    </label>
                    <label className="form-field">
                      <span className="form-label">Position *</span>
                      <input
                        required
                        className="form-input"
                        placeholder="Service Engineer"
                        value={careerForm.position}
                        onChange={(e) => setCareerForm({ ...careerForm, position: e.target.value })}
                      />
                    </label>
                  </div>

                  <div className="form-row-2">
                    <label className="form-field">
                      <span className="form-label">Experience</span>
                      <input
                        className="form-input"
                        placeholder="Years of experience"
                        value={careerForm.experience}
                        onChange={(e) => setCareerForm({ ...careerForm, experience: e.target.value })}
                      />
                    </label>
                    <label className="form-field">
                      <span className="form-label">Upload Resume</span>
                      <div className="file-upload-line">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) => setResumeName(e.target.files?.[0]?.name || '')}
                        />
                      </div>
                    </label>
                  </div>

                  <label className="form-field">
                    <span className="form-label">Message</span>
                    <textarea
                      rows={3}
                      className="form-textarea"
                      placeholder="Preferred location (Chennai, Bangalore, Delhi, Mumbai, Hyderabad, Sricity) & brief background..."
                      value={careerForm.message}
                      onChange={(e) => setCareerForm({ ...careerForm, message: e.target.value })}
                    />
                  </label>

                  <div>
                    <button type="submit" className="btn-primary">
                      <span>Submit Now</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
            {BLOG_POSTS.map((post, idx) => (
              <article key={post.id} className="pillar-row" style={{ borderBottom: 'none' }}>
                <img
                  src={idx === 0 ? '/assets/photos/blog-01.webp' : '/assets/photos/blog-02.webp'}
                  alt={post.title}
                  style={{ width: '100%', height: 185, objectFit: 'cover', marginBottom: '0.9rem', borderRadius: 2 }}
                />
                <div className="service-meta" style={{ marginBottom: '0.35rem' }}>
                  <span>{post.tag}</span>
                  <span>{post.readTime}</span>
                </div>
                <h4 className="pillar-title" style={{ fontSize: '1.12rem', marginBottom: '0.5rem' }}>
                  {post.title}
                </h4>
                <p style={{ fontSize: '0.88rem', lineHeight: 1.58, color: 'var(--ink-muted)', margin: 0 }}>
                  {post.body}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function InstallationGalleryDrawer({
  open,
  featuredPhoto,
  featuredTitle,
  onClose,
  onEnquire,
}: {
  open: boolean;
  featuredPhoto?: string;
  featuredTitle?: string;
  onClose: () => void;
  onEnquire: (subject: string) => void;
}) {
  if (!open) return null;

  return (
    <div className="drawer-backdrop" data-lenis-prevent onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="eyebrow" style={{ marginBottom: '0.45rem' }}>
              Installation Gallery
            </span>
            <h3 className="display-h2" style={{ margin: 0 }}>
              Real Capital Cranes® Projects
            </h3>
          </div>
          <button type="button" className="overlay-close-btn" onClick={onClose}>
            <span>← Back</span>
            <X size={15} />
          </button>
        </div>

        {featuredPhoto && (
          <div style={{ borderBottom: '1px solid var(--line)', paddingBottom: '1.5rem' }}>
            <img
              src={featuredPhoto}
              alt={featuredTitle || 'Capital Cranes Installation'}
              style={{ width: '100%', maxHeight: 380, objectFit: 'cover', borderRadius: 2 }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.85rem' }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>
                {featuredTitle}
              </strong>
              <button
                type="button"
                className="btn-text-link"
                onClick={() => onEnquire(featuredTitle || 'Crane Installation')}
              >
                <span>Request similar system</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        )}

        <div
          className="gallery-drawer-grid"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}
        >
          {GALLERY_PHOTOS.map((item) => (
            <figure key={item.src} style={{ margin: 0 }}>
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                style={{ width: '100%', height: 175, objectFit: 'cover', borderRadius: 2, display: 'block' }}
              />
              <figcaption style={{ marginTop: '0.45rem' }}>
                <div style={{ fontSize: '0.68rem', color: 'var(--maroon)', fontWeight: 600, textTransform: 'uppercase' }}>
                  {item.category}
                </div>
                <div style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--ink)' }}>
                  {item.title}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
