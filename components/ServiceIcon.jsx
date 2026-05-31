export default function ServiceIcon({ type }) {
  const baseStyle = { width: '48px', height: '48px', marginBottom: '1rem' };
  
  switch (type) {
    case 'xerox':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="6" y="8" width="12" height="10" />
          <path d="M8 8V4h8v4M8 18v4h8v-4" />
          <line x1="16" y1="12" x2="16.01" y2="12" strokeWidth="2" />
        </svg>
      );
    case 'color':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <circle cx="12" cy="12" r="8" strokeDasharray="4 4" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 4v4M12 16v4M4 12h4M16 12h4" />
        </svg>
      );
    case 'document':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="5" y="3" width="14" height="18" />
          <line x1="9" y1="8" x2="15" y2="8" />
          <line x1="9" y1="12" x2="15" y2="12" />
          <line x1="9" y1="16" x2="13" y2="16" />
        </svg>
      );
    case 'binding':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="6" y="3" width="14" height="18" />
          <path d="M4 6h4M4 10h4M4 14h4M4 18h4" />
        </svg>
      );
    case 'lamination':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="4" y="4" width="16" height="16" />
          <rect x="7" y="7" width="10" height="10" strokeDasharray="2 2" />
        </svg>
      );
    case 'passport':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="4" y="6" width="16" height="12" />
          <circle cx="12" cy="12" r="4" />
          <line x1="18" y1="8" x2="18.01" y2="8" strokeWidth="2" />
        </svg>
      );
    case 'online':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="3" y="4" width="18" height="12" />
          <path d="M8 20h8M12 16v4" />
        </svg>
      );
    case 'business':
      return (
        <svg style={baseStyle} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="2" y="7" width="20" height="10" />
          <circle cx="6" cy="12" r="2" />
          <line x1="10" y1="10" x2="18" y2="10" />
          <line x1="10" y1="14" x2="16" y2="14" />
        </svg>
      );
    default:
      return null;
  }
}
