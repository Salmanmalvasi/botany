import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, Marker, TileLayer, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import '../styles.css';

// SVG Icons for HCI Recognition principle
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

const ShieldCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
    <path d="m9 12 2 2 4-4"/>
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

const RouteIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="6" cy="19" r="3"/>
    <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>
    <circle cx="18" cy="5" r="3"/>
  </svg>
);

const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const GlobeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
    <path d="M2 12h20"/>
  </svg>
);

const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
    <line x1="16" x2="16" y1="2" y2="6"/>
    <line x1="8" x2="8" y1="2" y2="6"/>
    <line x1="3" x2="21" y1="10" y2="10"/>
  </svg>
);

const FlaskIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 3h6"/>
    <path d="M10 9h4"/>
    <path d="M10 3v6l-4 8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l-4-8V3"/>
  </svg>
);

const FactoryIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/>
    <path d="M17 18h1"/>
    <path d="M12 18h1"/>
    <path d="M7 18h1"/>
  </svg>
);

const AlertCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const ListIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <line x1="8" y1="6" x2="21" y2="6"/>
    <line x1="8" y1="12" x2="21" y2="12"/>
    <line x1="8" y1="18" x2="21" y2="18"/>
    <line x1="3" y1="6" x2="3.01" y2="6"/>
    <line x1="3" y1="12" x2="3.01" y2="12"/>
    <line x1="3" y1="18" x2="3.01" y2="18"/>
  </svg>
);

type GeoPoint = { lat: number; lng: number };
type CollectionEvent = { 
  id: string; 
  gps: GeoPoint; 
  timestamp: string; 
  species: string; 
  collectorId: string; 
  initialQuality?: { moisturePercent?: number; weightKg?: number } 
};
type ProcessingStep = { id: string; stepType: string; timestamp: string; facilityId: string };
type QualityTest = { 
  id: string; 
  timestamp: string; 
  tests: { moisturePercent?: number; pesticidePpm?: number; dnaAuthenticated?: boolean }; 
  labId: string 
};
type Provenance = {
  batchId: string;
  collectionEvents: CollectionEvent[];
  processingSteps: ProcessingStep[];
  qualityTests: QualityTest[];
  compliance: { geoFenceOk: boolean; seasonOk: boolean; qualityOk: boolean };
};

const dummyProv: Provenance = {
  batchId: "DEMO-ASHWAGANDHA-001",
  collectionEvents: [
    {
      id: "COL-001",
      gps: { lat: 20.5937, lng: 78.9629 }, // Central India
      timestamp: "2024-02-15T08:30:00Z",
      species: "Withania somnifera (Ashwagandha)",
      collectorId: "COLLECTOR-104",
      initialQuality: { moisturePercent: 8.5, weightKg: 150 }
    }
  ],
  processingSteps: [
    {
      id: "PROC-001",
      stepType: "Washing and Drying",
      timestamp: "2024-02-16T10:00:00Z",
      facilityId: "FACILITY-A1"
    },
    {
      id: "PROC-002",
      stepType: "Extract Preparation",
      timestamp: "2024-02-18T14:20:00Z",
      facilityId: "FACILITY-A1"
    }
  ],
  qualityTests: [
    {
      id: "TEST-001",
      timestamp: "2024-02-20T09:15:00Z",
      tests: { moisturePercent: 4.2, pesticidePpm: 0.01, dnaAuthenticated: true },
      labId: "AYUSH-LAB-MUMBAI"
    }
  ],
  compliance: { geoFenceOk: true, seasonOk: true, qualityOk: true }
};

export default function App() {
  const [batchId, setBatchId] = useState('DEMO-ASHWAGANDHA-001');
  const [batches, setBatches] = useState<string[]>(['DEMO-ASHWAGANDHA-001']);
  const [prov, setProv] = useState<Provenance | null>(dummyProv);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      const q = url.searchParams.get('batchId');
      if (q) {
        setBatchId(q);
        fetchProv(q);
      }
    } catch {}
    loadBatches();
    const interval = setInterval(loadBatches, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadBatches = async () => {
    try {
      const res = await fetch('/api/dashboard/batches');
      const data = await res.json();
      if (!data || data.length === 0) {
        setBatches(['DEMO-ASHWAGANDHA-001']);
      } else {
        setBatches(Array.from(new Set(['DEMO-ASHWAGANDHA-001', ...data])));
      }
    } catch (e) {
      console.error('Failed to load batches:', e);
      setBatches(['DEMO-ASHWAGANDHA-001']);
    }
  };

  const mapCenter: [number, number] = useMemo(() => {
    if (prov?.collectionEvents?.length) return [prov.collectionEvents[0].gps.lat, prov.collectionEvents[0].gps.lng];
    return [20.5937, 78.9629];
  }, [prov]);

  const fetchProv = async (id?: string) => {
    const targetBatchId = id || batchId;
    if (!targetBatchId) return;

    if (targetBatchId === 'DEMO-ASHWAGANDHA-001') {
      setProv(dummyProv);
      setBatchId('DEMO-ASHWAGANDHA-001');
      return;
    }
    
    setError(null);
    setLoading(true);
    setProv(null); // Clear previous result while loading to indicate change
    try {
      const res = await fetch(`/api/provenance/${encodeURIComponent(targetBatchId)}`);
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || 'Batch not found');
      }
      const data = (await res.json()) as Provenance;
      setProv(data);
    } catch (e: any) {
      setError(e.message || 'Failed to fetch provenance');
    } finally {
      setLoading(false);
    }
  };

  const allEvents = useMemo(() => {
    if (!prov) return [];
    const events: Array<{ type: string; timestamp: string; data: any }> = [];
    prov.collectionEvents.forEach(e => events.push({ type: 'Collection', timestamp: e.timestamp, data: e }));
    prov.processingSteps.forEach(p => events.push({ type: 'Processing', timestamp: p.timestamp, data: p }));
    prov.qualityTests.forEach(q => events.push({ type: 'Quality Test', timestamp: q.timestamp, data: q }));
    return events.sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  }, [prov]);

  const complianceStatus = prov ? (prov.compliance.geoFenceOk && prov.compliance.seasonOk && prov.compliance.qualityOk ? 'PASS' : 'FAIL') : null;

  const getEventIcon = (type: string) => {
    switch(type) {
      case 'Collection': return <CollectIcon />;
      case 'Processing': return <FactoryIcon />;
      case 'Quality Test': return <FlaskIcon />;
      default: return <PackageIcon />;
    }
  };

  const clearSearch = () => {
    setBatchId('');
    setProv(null);
    setError(null);
    // Clear URL param without reloading
    window.history.pushState({}, '', window.location.pathname);
  };

  return (
    <div className="app-container">
      {/* Navigation - Consistency */}
      <nav className="nav-bar">
        <a href="/dashboard" className="nav-logo">
          <LeafIcon />
          <span>AyurTrace</span>
        </a>
        <a href="/dashboard" className="nav-link">
          <DashboardIcon />
          <span>Dashboard</span>
        </a>
        <a href="/consumer" className="nav-link active">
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

      {/* Page Header */}
      <header className="page-header">
        <h1>
          <div className="page-header-icon">
            <ShieldCheckIcon />
          </div>
          Product Verification
        </h1>
        <p className="subtitle">
          Scan a QR code or enter a batch ID to verify the authenticity and journey of your Ayurvedic herbs
        </p>
      </header>

      {/* Main Layout */}
      <div className="main-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-card">
            <h3 className="sidebar-title">
              <ListIcon />
              Available Batches
            </h3>
            {batches.length === 0 ? (
              <div className="empty-state">
                <PackageIcon />
                <p>No batches recorded yet</p>
              </div>
            ) : (
              <div className="batch-list">
                {batches.map((bid) => (
                  <div
                    key={bid}
                    className={`batch-item ${batchId === bid ? 'active' : ''}`}
                    onClick={() => { setBatchId(bid); fetchProv(bid); }}
                  >
                    <div className="batch-item-id">{bid}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="sidebar-card">
            <h3 className="sidebar-title">
              <SearchIcon />
              Manual Search
            </h3>
            <div className="search-group">
              <input
                className="form-input"
                placeholder="Enter batch ID..."
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && fetchProv()}
              />
              <button 
                className="btn btn-primary"
                onClick={() => fetchProv()} 
                disabled={!batchId || loading}
                title="Search Batch"
                aria-label="Search"
              >
                {loading ? <span className="spinner" /> : <SearchIcon />}
              </button>
              {(batchId || prov) && (
                <button 
                  className="btn btn-secondary"
                  onClick={clearSearch}
                  title="Clear Search"
                  aria-label="Clear Search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="content-area">
          {!prov && !loading && (
             <div className="empty-state" style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                <SearchIcon style={{ width: 64, height: 64, color: 'var(--text-light)', marginBottom: '1rem' }} />
                <h3>No Batch Selected</h3>
                <p style={{ color: 'var(--text-light)' }}>Enter a batch ID or select one from the sidebar to view its full supply chain journey.</p>
             </div>
          )}

          {prov && (
            <>
              {/* Header with Compliance Badge */}
              <div className="prov-header">
                <div className="prov-title">
                  <h2>
                    <PackageIcon />
                    Batch: {prov.batchId}
                  </h2>
                  <div className="prov-species">
                    <LeafIcon />
                    {prov.collectionEvents[0]?.species || 'Unknown Species'}
                  </div>
                </div>
                <div className={`compliance-badge ${complianceStatus === 'PASS' ? 'pass' : 'fail'}`}>
                  <div className="compliance-label">Compliance Status</div>
                  <div className="compliance-status">{complianceStatus}</div>
                </div>
              </div>

              {/* Supply Chain Timeline */}
              <div className="timeline-section">
                <h3 className="section-title">
                  <RouteIcon />
                  Supply Chain Journey
                </h3>
                <div className="timeline">
                  {allEvents.map((event, idx) => (
                    <div key={idx} className="timeline-item">
                      <div className="timeline-dot" />
                      <div className="timeline-card">
                        <div className="timeline-header">
                          <span className="timeline-type">
                            {getEventIcon(event.type)}
                            {event.type}
                          </span>
                          <span className="timeline-time">
                            {new Date(event.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <div className="timeline-details">
                          {event.type === 'Collection' && (
                            <>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">Collector</span>
                                <span>{event.data.collectorId}</span>
                              </div>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">Location</span>
                                <span>{event.data.gps.lat.toFixed(4)}°, {event.data.gps.lng.toFixed(4)}°</span>
                              </div>
                              {event.data.initialQuality?.weightKg && (
                                <div className="timeline-detail">
                                  <span className="timeline-detail-label">Weight</span>
                                  <span>{event.data.initialQuality.weightKg} kg</span>
                                </div>
                              )}
                            </>
                          )}
                          {event.type === 'Processing' && (
                            <>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">Step</span>
                                <span>{event.data.stepType}</span>
                              </div>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">Facility</span>
                                <span>{event.data.facilityId}</span>
                              </div>
                            </>
                          )}
                          {event.type === 'Quality Test' && (
                            <>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">Lab</span>
                                <span>{event.data.labId}</span>
                              </div>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">Moisture</span>
                                <span>{event.data.tests.moisturePercent ?? 'N/A'}%</span>
                              </div>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">Pesticide</span>
                                <span>{event.data.tests.pesticidePpm ?? 'N/A'} ppm</span>
                              </div>
                              <div className="timeline-detail">
                                <span className="timeline-detail-label">DNA Auth</span>
                                <span>{event.data.tests.dnaAuthenticated !== false ? '✓ Verified' : '✗ Failed'}</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map Section */}
              <div className="map-section">
                <h3 className="section-title">
                  <MapPinIcon />
                  Collection Origins
                </h3>
                <div className="map-container">
                  <MapContainer 
                    center={mapCenter} 
                    zoom={prov.collectionEvents.length > 1 ? 6 : 8} 
                    style={{ height: 400, width: '100%' }}
                  >
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    {prov.collectionEvents.map((e) => (
                      <Marker key={e.id} position={e.gps}>
                        <Popup>
                          <div>
                            <strong>{e.species}</strong><br />
                            Collected: {new Date(e.timestamp).toLocaleDateString()}<br />
                            Collector: {e.collectorId}
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                </div>
              </div>

              {/* Compliance Grid */}
              <div className="compliance-grid">
                <div className="compliance-card">
                  <div className="compliance-card-label">
                    <GlobeIcon style={{ width: 16, height: 16, display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
                    Geo-fence Compliance
                  </div>
                  <div className={`compliance-card-value ${prov.compliance.geoFenceOk ? 'pass' : 'fail'}`}>
                    {prov.compliance.geoFenceOk ? 'PASS' : 'FAIL'}
                  </div>
                </div>
                <div className="compliance-card">
                  <div className="compliance-card-label">
                    <CalendarIcon style={{ width: 16, height: 16, display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
                    Season Compliance
                  </div>
                  <div className={`compliance-card-value ${prov.compliance.seasonOk ? 'pass' : 'fail'}`}>
                    {prov.compliance.seasonOk ? 'PASS' : 'FAIL'}
                  </div>
                </div>
                <div className="compliance-card">
                  <div className="compliance-card-label">
                    <FlaskIcon style={{ width: 16, height: 16, display: 'inline', marginRight: 6, verticalAlign: 'middle' }} />
                    Quality Compliance
                  </div>
                  <div className={`compliance-card-value ${prov.compliance.qualityOk ? 'pass' : 'fail'}`}>
                    {prov.compliance.qualityOk ? 'PASS' : 'FAIL'}
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
      
      {/* Footer - Closure */}
      <footer className="page-footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <LeafIcon />
              <span>AyurChain</span>
            </div>
            <p>Empowering trust in Ayurvedic medicine through blockchain traceability and transparency.</p>
          </div>
          <div className="footer-links">
            <a href="/consumer">Consumer Link</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Support</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} AyurChain. All rights reserved. Blockchain verification active.</p>
        </div>
      </footer>
    </div>
  );
}