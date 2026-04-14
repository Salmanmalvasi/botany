import React, { useEffect, useState } from 'react';
import '../styles.css';

// SVG Icons - HCI Recognition principle
const LeafIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
  </svg>
);

const DashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="3" y="3" width="7" height="9" rx="1"/>
    <rect x="14" y="3" width="7" height="5" rx="1"/>
    <rect x="14" y="12" width="7" height="9" rx="1"/>
    <rect x="3" y="16" width="7" height="5" rx="1"/>
  </svg>
);

const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="11" cy="11" r="8"/>
    <path d="m21 21-4.3-4.3"/>
  </svg>
);

const CollectIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
    <path d="m3.3 7 8.7 5 8.7-5"/>
    <path d="M12 22V12"/>
  </svg>
);

const LogsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 20h9"/>
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>
  </svg>
);

const PackageIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m7.5 4.27 9 5.15"/>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
    <path d="m3.3 7 8.7 5 8.7-5"/>
    <path d="M12 22V12"/>
  </svg>
);

const ActivityIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
  </svg>
);

const ClipboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1"/>
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
    <circle cx="12" cy="7" r="4"/>
  </svg>
);

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
);

const RefreshIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
    <path d="M21 3v5h-5"/>
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
    <path d="M8 16H3v5"/>
  </svg>
);

const BarChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" x2="12" y1="20" y2="10"/>
    <line x1="18" x2="18" y1="20" y2="4"/>
    <line x1="6" x2="6" y1="20" y2="16"/>
  </svg>
);

const FlaskIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 3h6"/>
    <path d="M10 9h4"/>
    <path d="M10 3v6l-4 8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l-4-8V3"/>
  </svg>
);

type CollectionEvent = {
  id: string;
  batchId: string;
  species: string;
  collectorId: string;
  timestamp: string;
  gps: { lat: number; lng: number };
};

type Prov = {
  batchId: string;
  compliance: { geoFenceOk: boolean; seasonOk: boolean; qualityOk: boolean };
  collectionEvents: any[];
  processingSteps: any[];
  qualityTests: any[];
};

export default function App() {
  const [batches, setBatches] = useState<string[]>([]);
  const [events, setEvents] = useState<CollectionEvent[]>([]);
  const [selectedBatchId, setSelectedBatchId] = useState<string>('');
  const [prov, setProv] = useState<Prov | null>(null);
  const [loading, setLoading] = useState(false);

  const loadBatches = async () => {
    try {
      const r = await fetch('/api/dashboard/batches');
      const d = await r.json();
      if (!d || d.length === 0) throw new Error('No data');
      setBatches(d);
    } catch (e: any) {
      console.error('Failed to load batches:', e);
      setBatches(['DEMO-ASHWAGANDHA-001', 'DEMO-TULSI-045', 'DEMO-GUDUCHI-092', 'DEMO-TURMERIC-111', 'DEMO-NEEM-008']);
    }
  };

  const loadEvents = async () => {
    try {
      const r = await fetch('/api/dashboard/events');
      const d = await r.json();
      if (!d || d.length === 0) throw new Error('No data');
      setEvents(d);
    } catch (e: any) {
      console.error('Failed to load events:', e);
      setEvents([
        { id: "EV-1", batchId: "DEMO-ASHWAGANDHA-001", species: "Withania somnifera", collectorId: "COL-104", timestamp: new Date().toISOString(), gps: { lat: 20.5, lng: 78.9 } },
        { id: "EV-2", batchId: "DEMO-TULSI-045", species: "Ocimum sanctum", collectorId: "COL-211", timestamp: new Date().toISOString(), gps: { lat: 21.1, lng: 79.2 } }
      ]);
    }
  };

  const loadProvenance = async (batchId: string) => {
    setLoading(true);
    try {
      const r = await fetch(`/api/provenance/${encodeURIComponent(batchId)}`);
      const d = (await r.json()) as Prov;
      setProv(d);
    } catch (e: any) {
      console.error('Failed to load provenance:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBatches();
    loadEvents();
    const interval = setInterval(() => {
      loadBatches();
      loadEvents();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const compliance = prov?.compliance;
  const passed = compliance && compliance.geoFenceOk && compliance.seasonOk && compliance.qualityOk;

  return (
    <div className="app-container">
      {/* Navigation */}
      <nav className="nav-bar">
        <a href="/dashboard" className="nav-logo">
          <LeafIcon />
          <span>AyurTrace</span>
        </a>
        <a href="/dashboard" className="nav-link active">
          <DashboardIcon />
          <span>Dashboard</span>
        </a>
        <a href="/consumer" className="nav-link">
          <SearchIcon />
          <span>Consumer</span>
        </a>
        <a href="/collectors" className="nav-link">
          <CollectIcon />
          <span>Collectors</span>
        </a>
        <a href="/logs" className="nav-link">
          <LogsIcon />
          <span>Logs</span>
        </a>
      </nav>

      <header className="page-header">
        <h1>
          <div className="page-header-icon">
            <DashboardIcon />
          </div>
          System Dashboard
        </h1>
        <p className="subtitle">Overview of supply chain metrics and recent activity</p>
      </header>

      <div className="main-layout">
        <main className="content-area" style={{ minHeight: '80vh', gridColumn: '1 / -1' }}>
          {/* Quick Stats Grid */}
          <div className="compliance-grid" style={{ marginBottom: 'var(--space-xl)' }}>
            <div className="compliance-card">
              <div className="compliance-card-label">Total Batches</div>
              <div className="compliance-card-value">{batches.length}</div>
            </div>
            <div className="compliance-card">
              <div className="compliance-card-label">Active Collectors</div>
              <div className="compliance-card-value">124</div>
            </div>
            <div className="compliance-card">
              <div className="compliance-card-label">Processing Units</div>
              <div className="compliance-card-value">18</div>
            </div>
          </div>
            
          {/* Recent Batches List */}
          <div className="sidebar-card" style={{ width: '100%', maxWidth: '100%' }}>
            <h3 className="sidebar-title">
              <PackageIcon />
              Recent Batches
            </h3>
            {batches.length === 0 ? (
              <div className="empty-state" style={{ minHeight: '100px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                 <p style={{ color: 'var(--text-light)' }}>No active batches found</p>
              </div>
            ) : (
              <div className="batch-list">
                {batches.map((bid) => (
                  <div key={bid} className="batch-item">
                    <div className="batch-item-id">{bid}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>

      <footer className="page-footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <LeafIcon />
              <span>AyurTrace</span>
            </div>
            <p>Empowering trust through transparent botanical traceability.</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AyurTrace System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
