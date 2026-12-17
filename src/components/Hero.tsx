export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-float">
        <svg className="balloon-laptop" viewBox="0 0 320 420" role="img" aria-label="A laptop saying hi, floating on three balloons">
          <line x1="62" y1="170" x2="120" y2="282" className="string" />
          <line x1="166" y1="140" x2="166" y2="282" className="string" />
          <line x1="264" y1="180" x2="200" y2="282" className="string" />
          <ellipse cx="60" cy="102" rx="55" ry="67" fill="#FFD98A" />
          <ellipse cx="166" cy="72" rx="55" ry="67" fill="#A0DCCD" />
          <ellipse cx="266" cy="118" rx="52" ry="65" fill="#F7A99A" />
          <rect x="66" y="274" width="187" height="118" rx="12" fill="#F4F5FB" />
          <rect x="79" y="286" width="162" height="94" rx="4" fill="#262F5C" />
          <text x="160" y="345" textAnchor="middle" className="laptop-text">&lt;hi!&gt;</text>
          <polygon points="42,392 278,392 264,412 56,412" fill="#DFE3F4" />
        </svg>
      </div>

      <svg className="clouds" viewBox="0 0 1280 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="#8B93C4">
          <circle cx="120" cy="130" r="100" />
          <circle cx="380" cy="140" r="100" />
          <circle cx="700" cy="160" r="100" />
          <circle cx="960" cy="135" r="125" />
          <circle cx="1200" cy="130" r="100" />
        </g>
        <g fill="#4A558F">
          <circle cx="0" cy="190" r="120" />
          <circle cx="250" cy="200" r="130" />
          <circle cx="520" cy="190" r="110" />
          <circle cx="820" cy="210" r="140" />
          <circle cx="1100" cy="190" r="120" />
          <circle cx="1310" cy="190" r="120" />
        </g>
      </svg>

      <h1 className="hero-title">Hi! I am Sara</h1>
    </section>
  );
}
