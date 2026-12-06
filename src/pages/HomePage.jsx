import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  CloudSun,
  TrendingUp,
  ScanEye,
  Calculator,
  BookOpen,
  Sprout,
  CheckCircle2,
  Droplets,
  Landmark,
  Bot,
} from 'lucide-react';
import { LandingLayout } from '../layouts/LandingLayout';
import { FarmIllustration } from '../components/FarmIllustration';
import { LEARNING_HUB_ITEMS, DEMO_MANDI_PRICES } from '../data/agriData';

const MAIN_TOOLS = [
  { title: 'My Farm Intelligence', desc: 'Track farm plots, expenses, growth trends, water usage, and reminders.', path: '/dashboard', icon: Sprout },
  { title: 'AgriMed Database', desc: 'Safety-first crop protection reference with official PPQS & ICAR links.', path: '/agrimed', icon: ShieldCheck },
  { title: 'Smart Dosage Calculator', desc: 'Exact arithmetic conversions across acre, hectare, guntha, ml, L, g & kg.', path: '/dosage-calculator', icon: Calculator },
  { title: 'AI Crop Doctor', desc: 'Upload crop photos or videos for structured visual symptom inspection.', path: '/crop-doctor', icon: ScanEye },
  { title: 'AgriBot Assistant', desc: 'Multilingual farming assistant in English, Hindi, and Marathi.', path: '/agribot', icon: Bot },
  { title: 'Govt Scheme Finder', desc: 'Explore PM-KISAN, Soil Health Card, PMFBY & e-NAM official links.', path: '/schemes', icon: Landmark },
];

export function HomePage() {
  return (
    <LandingLayout>
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <span className="badge badge-lime">AgriSmart Intelligent Farming Companion</span>
            <h1 className="hero-title">Smart Farming. Better Harvests. Stronger Futures.</h1>
            <p className="hero-subtitle">
              Your intelligent farming companion. Make better decisions with AI-powered crop protection, soil insights, weather intelligence, and market information.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 28 }}>
              <a href="#tools" className="btn btn-lime">
                Explore AgriSmart <ArrowRight size={17} />
              </a>
              <Link
                to="/dashboard"
                className="btn btn-outline"
                style={{ color: '#FFFFFF', borderColor: 'rgba(243,240,231,0.4)' }}
              >
                Start Farming Smarter
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: 16,
                marginTop: 36,
                paddingTop: 24,
                borderTop: '1px solid rgba(165, 185, 164, 0.22)',
              }}
            >
              <div>
                <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#D7F36A' }}>24+</div>
                <div style={{ fontSize: '0.82rem', color: '#A5B9A4' }}>Integrated Farm Modules</div>
              </div>
              <div>
                <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#D7F36A' }}>3 Lang</div>
                <div style={{ fontSize: '0.82rem', color: '#A5B9A4' }}>English, Hindi & Marathi</div>
              </div>
              <div>
                <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#D7F36A' }}>100%</div>
                <div style={{ fontSize: '0.82rem', color: '#A5B9A4' }}>Safety-First Label Policy</div>
              </div>
            </div>
          </div>

          <FarmIllustration />
        </div>
      </section>

      {/* 2. Introduction to AgriSmart */}
      <section className="landing-section">
        <div className="container">
          <div className="card" style={{ padding: 34, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 28, alignItems: 'center' }}>
            <div>
              <span className="badge badge-success">Built for Real Agriculture</span>
              <h2 style={{ fontSize: '1.85rem', marginTop: 12 }}>
                Practical Decision Support Without Guesswork
              </h2>
              <p style={{ marginTop: 12, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                AgriSmart brings crop protection safety, soil health planning, irrigation scheduling, mandi price tracking, profit math, and government scheme guidance into one calm, accessible workspace.
              </p>
            </div>
            <div className="grid grid-2" style={{ gap: 14 }}>
              <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-surface-muted)' }}>
                <strong style={{ display: 'block', marginBottom: 4 }}>Transparent Data Labels</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Demo records are always separated from official verified sources.
                </span>
              </div>
              <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-surface-muted)' }}>
                <strong style={{ display: 'block', marginBottom: 4 }}>LocalStorage Ready</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Your farm profile, calendar tasks, and community posts save locally.
                </span>
              </div>
              <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-surface-muted)' }}>
                <strong style={{ display: 'block', marginBottom: 4 }}>Zero Invented Dosages</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Calculators compute strictly from verified or user-entered label rates.
                </span>
              </div>
              <div style={{ padding: 16, borderRadius: 14, background: 'var(--bg-surface-muted)' }}>
                <strong style={{ display: 'block', marginBottom: 4 }}>API-Ready Architecture</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  Prepared for IMD, AGMARKNET, and AI vision backend integrations.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Main Farming Tools */}
      <section id="tools" className="landing-section landing-section-alt">
        <div className="container">
          <div style={{ marginBottom: 28 }}>
            <span className="badge badge-info">Platform Modules</span>
            <h2 style={{ fontSize: '2rem', marginTop: 10 }}>Main Farming Tools</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
              Every card below opens a working interactive module inside AgriSmart.
            </p>
          </div>
          <div className="grid grid-3">
            {MAIN_TOOLS.map((tool) => {
              const Icon = tool.icon;
              return (
                <Link key={tool.path} to={tool.path} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="stat-icon">
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.12rem' }}>{tool.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1 }}>{tool.desc}</p>
                  <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--dark-forest)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    Open Tool <ArrowRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AI-Powered Crop Protection */}
      <section id="crop-protection" className="landing-section">
        <div className="container grid grid-2" style={{ alignItems: 'center', gap: 28 }}>
          <div>
            <span className="badge badge-warning">Safety-First Protection</span>
            <h2 style={{ fontSize: '1.95rem', marginTop: 10 }}>AI-Powered Crop Protection & AgriMed</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: 12, lineHeight: 1.7 }}>
              Inspect leaf photos or crop videos in AI Crop Doctor, cross-check bottle labels with the Product Label Scanner, and review PPE, pre-harvest intervals, and first-aid guidance inside AgriMed.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={18} color="#183D32" />
                <span>Never invents pesticide dosages or recommends banned chemicals</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={18} color="#183D32" />
                <span>Built-in video frame preparation & image symptom preview</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <CheckCircle2 size={18} color="#183D32" />
                <span>Links directly to PPQS & ICAR-NCIPM reference portals</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, marginTop: 22, flexWrap: 'wrap' }}>
              <Link to="/agrimed" className="btn btn-primary">Explore AgriMed</Link>
              <Link to="/crop-doctor" className="btn btn-outline">Open AI Crop Doctor</Link>
            </div>
          </div>

          <div className="card card-dark" style={{ padding: 28 }}>
            <span className="badge badge-lime">Arithmetic Calculator Preview</span>
            <h3 style={{ fontSize: '1.35rem', marginTop: 14 }}>Precision Tank & Area Math</h3>
            <p style={{ color: '#A5B9A4', marginTop: 8, fontSize: '0.92rem' }}>
              Convert between Acres, Hectares, and Gunthas accurately using verified label figures you enter.
            </p>
            <div style={{ marginTop: 18, padding: 16, borderRadius: 14, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(215,243,106,0.22)' }}>
              <div style={{ fontSize: '0.78rem', color: '#D7F36A', fontWeight: 700 }}>ARITHMETIC EXAMPLE ONLY</div>
              <div style={{ marginTop: 6, fontSize: '1rem', fontWeight: 600 }}>
                200 ml/acre × 2 acres = 400 ml total product
              </div>
              <div style={{ marginTop: 4, fontSize: '0.82rem', color: '#A5B9A4' }}>
                Always verify rate, crop, and water volume on the physical product leaflet.
              </div>
            </div>
            <Link to="/dosage-calculator" className="btn btn-lime" style={{ marginTop: 20 }}>
              Launch Dosage Calculator <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Smart Weather Intelligence & 6. Market Price Information */}
      <section id="weather-market" className="landing-section landing-section-alt">
        <div className="container grid grid-2" style={{ gap: 24 }}>
          <div className="card" style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="stat-icon"><CloudSun size={22} /></div>
              <span className="badge badge-demo">DEMO SAMPLE WEATHER</span>
            </div>
            <h3 style={{ fontSize: '1.45rem', marginTop: 14 }}>Smart Weather Intelligence</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
              Check sample temperature, humidity, wind speed, rainfall forecasts, and irrigation timing tips with IMD-ready architecture.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 18 }}>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-surface-muted)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Nashik Demo</div>
                <strong style={{ fontSize: '1.2rem' }}>27°C</strong>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-surface-muted)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Humidity</div>
                <strong style={{ fontSize: '1.2rem' }}>62%</strong>
              </div>
              <div style={{ padding: 12, borderRadius: 12, background: 'var(--bg-surface-muted)' }}>
                <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>Wind</div>
                <strong style={{ fontSize: '1.2rem' }}>11 km/h</strong>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
              <Link to="/weather" className="btn btn-primary btn-sm">Weather Dashboard</Link>
              <Link to="/irrigation" className="btn btn-outline btn-sm"><Droplets size={14} /> Irrigation Planner</Link>
            </div>
          </div>

          <div className="card" style={{ padding: 28 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="stat-icon"><TrendingUp size={22} /></div>
              <span className="badge badge-demo">DEMO MANDI DATA</span>
            </div>
            <h3 style={{ fontSize: '1.45rem', marginTop: 14 }}>Market Price Information</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>
              Search demonstration APMC mandi modal rates, state filters, and price trend charts prepared for AGMARKNET feeds.
            </p>
            <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {DEMO_MANDI_PRICES.slice(0, 3).map((m) => (
                <div
                  key={m.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'var(--bg-surface-muted)',
                    fontSize: '0.88rem',
                  }}
                >
                  <span><strong>{m.crop}</strong> • {m.district}</span>
                  <strong>₹{m.modalPrice}/qtl</strong>
                </div>
              ))}
            </div>
            <Link to="/mandi-prices" className="btn btn-primary btn-sm" style={{ marginTop: 18 }}>
              Open Mandi Tracker
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Agriculture Knowledge and Learning */}
      <section id="learning" className="landing-section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
            <div>
              <span className="badge badge-success">Knowledge Library</span>
              <h2 style={{ fontSize: '1.95rem', marginTop: 10 }}>Agriculture Knowledge & Learning</h2>
            </div>
            <Link to="/learning" className="btn btn-outline">
              <BookOpen size={16} /> View All Guides
            </Link>
          </div>
          <div className="grid grid-3">
            {LEARNING_HUB_ITEMS.slice(0, 3).map((art) => (
              <div key={art.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <span className="badge badge-info" style={{ alignSelf: 'flex-start' }}>{art.category}</span>
                <h3 style={{ fontSize: '1.08rem' }}>{art.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', flex: 1 }}>{art.summary}</p>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{art.readTime} • {art.source}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Why Choose AgriSmart? */}
      <section className="landing-section landing-section-alt">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 32px' }}>
            <span className="badge badge-lime">Why Choose AgriSmart</span>
            <h2 style={{ fontSize: '2rem', marginTop: 10 }}>Designed for Clarity, Safety & Daily Farm Utility</h2>
          </div>
          <div className="grid grid-4">
            {[
              { title: 'All-in-One Workspace', body: '24 connected modules from soil testing to profit math in one clean sidebar.' },
              { title: 'Honest AI & Data Policy', body: 'Demo numbers are clearly marked and no fake API claims are ever made.' },
              { title: 'Mobile & Field Friendly', body: 'Responsive layout works smoothly on phones, tablets, and desktops.' },
              { title: 'Indian Agri Focus', body: 'Supports Guntha/Acre/Hectare, ₹ INR math, Hindi/Marathi, and .gov.in links.' },
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>{item.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LandingLayout>
  );
}
