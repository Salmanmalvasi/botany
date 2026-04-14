import React, { useEffect, useState } from 'react';
import '../styles.css';

// SVG Icons as components for better HCI (Recognition over recall)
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

const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const CheckCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <path d="m9 11 3 3L22 4"/>
  </svg>
);

const AlertCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const InfoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 16v-4"/>
    <path d="M12 8h.01"/>
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m22 2-7 20-4-9-9-4Z"/>
    <path d="M22 2 11 13"/>
  </svg>
);

export default function App() {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [manualLat, setManualLat] = useState<string>('');
  const [manualLng, setManualLng] = useState<string>('');
  const [useManualLocation, setUseManualLocation] = useState(false);
  const [species, setSpecies] = useState('Ashwagandha');
  const [batchId, setBatchId] = useState('DEMO-BATCH-888');
  const [collectorId, setCollectorId] = useState('COL-999');
  const [moisturePercent, setMoisturePercent] = useState<number | ''>(12);
  const [weightKg, setWeightKg] = useState<number | ''>(150);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | 'info' | 'loading'; message: string } | null>(null);

  useEffect(() => {
    if (!useManualLocation && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setStatus({ type: 'info', message: 'GPS unavailable - please enter location manually' }),
        { enableHighAccuracy: true, timeout: 8000 }
      );
    }
  }, [useManualLocation]);

  const submit = async () => {
    setStatus({ type: 'loading', message: 'Recording collection event...' });
    
    // Validate required fields
    if (!batchId.trim()) {
      setStatus({ type: 'error', message: 'Batch ID is required to proceed' });
      return;
    }
    if (!species.trim()) {
      setStatus({ type: 'error', message: 'Species name is required' });
      return;
    }
    if (!collectorId.trim()) {
      setStatus({ type: 'error', message: 'Collector ID is required for traceability' });
      return;
    }

    let finalCoords: { lat: number; lng: number };
    
    if (useManualLocation) {
      const lat = parseFloat(manualLat);
      const lng = parseFloat(manualLng);
      
      if (isNaN(lat) || isNaN(lng)) {
        setStatus({ type: 'error', message: 'Please enter valid latitude and longitude values' });
        return;
      }
      
      if (lat < -90 || lat > 90) {
        setStatus({ type: 'error', message: 'Latitude must be between -90° and 90°' });
        return;
      }
      
      if (lng < -180 || lng > 180) {
        setStatus({ type: 'error', message: 'Longitude must be between -180° and 180°' });
        return;
      }
      
      finalCoords = { lat, lng };
    } else {
      finalCoords = coords || { lat: 20.5937, lng: 78.9629 };
    }

    try {
      const payload = {
        batchId: batchId.trim(),
        species: species.trim(),
        collectorId: collectorId.trim(),
        gps: finalCoords,
        timestamp: new Date().toISOString(),
        initialQuality: {
          moisturePercent: moisturePercent === '' ? undefined : Number(moisturePercent),
          weightKg: weightKg === '' ? undefined : Number(weightKg),
        },
      };
      
      const res = await fetch('/api/collection', { 
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(payload) 
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(errorText || 'Failed to submit');
      }
      
      setStatus({ 
        type: 'success', 
        message: `Collection recorded successfully! GPS: ${finalCoords.lat.toFixed(4)}°, ${finalCoords.lng.toFixed(4)}°` 
      });
      
      // Reset form
      setBatchId('');
      setSpecies('Ashwagandha');
      setMoisturePercent('');
      setWeightKg('');
      setCollectorId('');
      if (useManualLocation) {
        setManualLat('');
        setManualLng('');
      }
    } catch (e: any) {
      setStatus({ type: 'error', message: e.message });
    }
  };

  return (
    <div className="app-container">
      <nav className="nav-bar">
        <a href="/dashboard" className="nav-logo">
          <LeafIcon />
          <span>AyurTrace</span>
        </a>
        <a href="/dashboard" className="nav-link">
          <DashboardIcon />
          <span>Dashboard</span>
        </a>
        <a href="/consumer" className="nav-link">
          <SearchIcon />
          <span>Consumer</span>
        </a>
        <a href="/collectors" className="nav-link active">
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
            <CollectIcon />
          </div>
          New Collection
        </h1>
        <p className="subtitle">Record new herb collection event</p>
      </header>
      
      <div className="main-layout">
        <div className="sidebar-card" style={{ gridColumn: '1 / -1' }}>
          <form onSubmit={submit} className="collection-form">
            <div className="form-group" style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Batch ID</label>
              <input
                className="form-input"
                value={batchId}
                onChange={e => setBatchId(e.target.value)}
                placeholder="e.g. DEMO-BATCH-888"
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Species Name</label>
              <input
                className="form-input"
                value={species}
                onChange={e => setSpecies(e.target.value)}
                placeholder="e.g. Ashwagandha"
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Weight (kg)</label>
              <input
                className="form-input"
                type="number"
                value={weightKg}
                onChange={e => setWeightKg(e.target.value === '' ? '' : Number(e.target.value))}
                placeholder="0.0"
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: 'var(--space-md)' }}>
              <label style={{ display: 'block', marginBottom: 'var(--space-xs)', fontWeight: 500 }}>Collector ID</label>
               <input
                className="form-input"
                value={collectorId}
                onChange={e => setCollectorId(e.target.value)}
                placeholder="e.g. COL-123"
              />
            </div>

             <div className="compliance-grid" style={{ marginTop: 'var(--space-lg)', marginBottom: 'var(--space-lg)' }}>
                <div className="compliance-card">
                  <div className="compliance-card-label">Location (Lat)</div>
                  <div className="compliance-card-value" style={{ fontSize: '1rem' }}>{coords ? coords.lat.toFixed(6) : 'Locating...'}</div>
                </div>
                 <div className="compliance-card">
                  <div className="compliance-card-label">Location (Lng)</div>
                  <div className="compliance-card-value" style={{ fontSize: '1rem' }}>{coords ? coords.lng.toFixed(6) : 'Locating...'}</div>
                </div>
             </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', justifyContent: 'center' }}
              disabled={status?.type === 'loading' || !coords}
            >
              {status?.type === 'loading' ? <span className="spinner"></span> : <CheckCircleIcon />}
              <span>Submit Collection</span>
            </button>

            {/* Status Message - Informative feedback */}
            {status && status.type !== 'loading' && (
              <div className={`status-message ${
                status.type === 'success' ? 'status-success' : 
                status.type === 'error' ? 'status-error' : 'status-info'
              }`} style={{ marginTop: 'var(--space-md)' }}>
                {status.type === 'success' ? <CheckCircleIcon /> : 
                 status.type === 'error' ? <AlertCircleIcon /> : <InfoIcon />}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </div>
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
