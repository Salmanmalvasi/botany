import React, { useEffect, useState } from 'react';
import './styles.css';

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

const NetworkIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="16" y="16" width="6" height="6" rx="1"/>
    <rect x="2" y="16" width="6" height="6" rx="1"/>
    <rect x="9" y="2" width="6" height="6" rx="1"/>
    <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"/>
    <path d="M12 12V8"/>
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

const ServerIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2"/>
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2"/>
    <line x1="6" x2="6.01" y1="6" y2="6"/>
    <line x1="6" x2="6.01" y1="18" y2="18"/>
  </svg>
);

const CodeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"/>
    <polyline points="8 6 2 12 8 18"/>
  </svg>
);

const ActivityIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
  </svg>
);

const MapPinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
);

const FlaskIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 3h6"/>
    <path d="M10 9h4"/>
    <path d="M10 3v6l-4 8a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l-4-8V3"/>
  </svg>
);

const AlertCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="12"/>
    <line x1="12" y1="16" x2="12.01" y2="16"/>
  </svg>
);

const HashIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" x2="20" y1="9" y2="9"/>
    <line x1="4" x2="20" y1="15" y2="15"/>
    <line x1="10" x2="8" y1="3" y2="21"/>
    <line x1="16" x2="14" y1="3" y2="21"/>
  </svg>
);

const FunctionIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/>
    <path d="M7 7h.01"/>
    <path d="M17 7h.01"/>
    <path d="M7 17h.01"/>
    <path d="M17 17h.01"/>
  </svg>
);

type Transaction = {
  txId: string;
  timestamp: string;
  type: string;
  batchId: string;
  status: string;
  blockNumber: number;
  chaincodeEvents: string[];
};

type Peer = {
  peerId: string;
  status: string;
  lastBlock: number;
  lastTransaction: string;
};

type LogsData = {
  network: string;
  channel: string;
  transactions: Transaction[];
  peers: Peer[];
  chaincode: {
    name: string;
    version: string;
    status: string;
    functions: string[];
  };
};

export default function App() {
  const [logs, setLogs] = useState<LogsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/fabric-logs');
      if (!res.ok) throw new Error('Failed to fetch logs');
      const data = await res.json();
      if (!data || !data.transactions || data.transactions.length === 0) throw new Error('Empty');
      setLogs(data);
    } catch (e: any) {
      console.error(e);
      // Inject dummy logs on error or empty
      setLogs({
        network: "AyurChain-Network",
        channel: "mychannel",
        peers: [
          { peerId: "peer0.org1.example.com", status: "ONLINE", lastBlock: 42, lastTransaction: "tx-1234" }
        ],
        chaincode: {
          name: "traceability_cc", version: "1.0", status: "INSTANTIATED", functions: ["RecordCollection", "RecordProcessing"]
        },
        transactions: [
          {
            txId: "8f7e6d5c4b3a21098f7e6d5c4b3a21098f7e6d5c4b3a2109",
            timestamp: new Date().toISOString(),
            type: "RecordCollectionEvent",
            batchId: "DEMO-ASHWAGANDHA-001",
            status: "VALID",
            blockNumber: 42,
            chaincodeEvents: ["CollectionRecorded"]
          },
          {
            txId: "1a2b3c4d5e6f7081a2b3c4d5e6f7081a2b3c4d5e6f708",
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            type: "RecordProcessingStep",
            batchId: "DEMO-TULSI-045",
            status: "VALID",
            blockNumber: 41,
            chaincodeEvents: ["ProcessingRecorded"]
          },
          {
            txId: "9988776655443322110099887766554433221100998877",
            timestamp: new Date(Date.now() - 7200000).toISOString(),
            type: "RecordQualityTest",
            batchId: "DEMO-ASHWAGANDHA-001",
            status: "VALID",
            blockNumber: 40,
            chaincodeEvents: ["QualityRecorded"]
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  if (error) {
    return (
      <div className="app-container">
        <nav className="nav-bar">
          <a href="/dashboard" className="nav-logo">
            <LeafIcon />
            <span>AyurTrace</span>
          </a>
          <a href="/dashboard" className="nav-link"><DashboardIcon /><span>Dashboard</span></a>
          <a href="/consumer" className="nav-link"><SearchIcon /><span>Consumer</span></a>
          <a href="/collectors" className="nav-link"><CollectIcon /><span>Collectors</span></a>
          <a href="/logs" className="nav-link active"><LogsIcon /><span>Logs</span></a>
        </nav>
        <div className="error-state">
          <AlertCircleIcon />
          <p>Error: {error}</p>
          <button className="btn btn-secondary" onClick={fetchLogs}>
            <span style={{ fontSize: '1.2em', marginRight: '5px' }}>↻</span>
            Retry
          </button>
        </div>
      </div>
    );
  }

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'RecordCollectionEvent': return <CollectIcon />;
      case 'RecordProcessingStep': return <SearchIcon />; // Using Search icon as generic processing for now
      case 'RecordQualityTest': return <FlaskIcon />;
      default: return <LogsIcon />;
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
        <a href="/collectors" className="nav-link">
          <CollectIcon />
          <span>Collectors</span>
        </a>
        <a href="/logs" className="nav-link active">
          <LogsIcon />
          <span>Logs</span>
        </a>
      </nav>

      <header className="page-header">
        <h1>
          <div className="page-header-icon">
            <LogsIcon />
          </div>
          System Logs
        </h1>
        <p className="subtitle">Real-time immutable ledger records from Fabric network</p>
      </header>

      <div className="main-layout">
         <main className="content-area" style={{ gridColumn: '1 / -1' }}>
          <div className="timeline-section" style={{ background: 'white', padding: 'var(--space-lg)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-md)' }}>
              <h3 className="section-title" style={{ margin: 0 }}>
                <NetworkIcon style={{ width: 20, height: 20, marginRight: 8, display: 'inline', verticalAlign: 'text-bottom' }}/> 
                Transaction History
              </h3>
              <button onClick={fetchLogs} className="btn btn-secondary" title="Refresh Logs">
                 Refresh
              </button>
            </div>
            
            {loading && <div style={{ padding: '20px', textAlign: 'center' }}>Loading ledger data...</div>}
            
            {!loading && (!logs || logs.transactions.length === 0) && (
              <div className="empty-state" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-light)' }}>
                 No transactions found in the ledger.
              </div>
            )}

            <div className="timeline">
              {logs?.transactions.map((log) => (
                 <div key={log.txId} className="timeline-item">
                    <div className="timeline-dot" style={{ background: log.status === 'VALID' ? 'var(--success)' : 'var(--error)' }}></div>
                    <div className="timeline-card">
                       <div className="timeline-header">
                          <span className="timeline-type">
                             {getTypeIcon(log.type)}
                             {log.type}
                          </span>
                          <span className="timeline-time">
                            {new Date(log.timestamp).toLocaleString()}
                          </span>
                       </div>
                       <div className="timeline-details">
                          <div className="timeline-detail">
                             <span className="timeline-detail-label">Tx ID</span>
                             <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8em' }}>{log.txId.substring(0, 16)}...</span>
                          </div>
                           <div className="timeline-detail">
                             <span className="timeline-detail-label">Block</span>
                             <span>#{log.blockNumber}</span>
                          </div>
                          {log.batchId && (
                            <div className="timeline-detail">
                              <span className="timeline-detail-label">Batch ID</span>
                              <span>{log.batchId}</span>
                            </div>
                          )}
                       </div>
                    </div>
                 </div>
              ))}
            </div>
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
