function Ticker() {
  return (
    <>
      <style>{`
        @keyframes scroll-text {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
        }
        
        .ticker-container {
            width: 100%;
            overflow: hidden;
            background-color: #FFC301;
            position: relative;
            padding-top: 20px;
            padding-bottom: 20px;
            font-family: 'Bricolage Grotesque', sans-serif;
            font-weight: 600;
            font-size: 16px;
            line-height: 1.2;
            display: flex;
            flex-direction: column;
            justify-content: center;
        }

        .ticker-track {
            display: flex;
            width: max-content;
            animation-name: scroll-text;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
        }

        .ticker-text {
            transform-origin: center;
            filter: none;
            opacity: 1;
        }

        @media (hover: hover) {
            .ticker-wrap:hover .ticker-track { 
                animation-play-state: paused; 
            }
        }
      `}</style>

      <div className="ticker-container">
        <div style={{ 
          position: 'absolute', 
          inset: 0, 
          zIndex: 20, 
          background: 'linear-gradient(to right, #FFC301 0%, transparent 5%, transparent 95%, #FFC301 100%)', 
          pointerEvents: 'none' 
        }}></div>

        <div className="ticker-wrap" style={{ width: '100%', overflow: 'hidden', display: 'flex', marginBottom: 0 }}>
          <div className="ticker-track" style={{ animationDirection: 'normal', animationDuration: '100s' }}>
            <div className="ticker-set" style={{ display: 'flex', alignItems: 'center' }}>
              {[...Array(16)].map((_, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', marginRight: '20px' }}>
                  <span className="ticker-text" style={{ color: '#000000', display: 'inline-block', cursor: 'default', transition: 'all 0.3s' }}>
                    {i % 2 === 0 ? 'DESED26' : '2026, COMING SOON'}
                  </span>
                  <span className="ticker-separator" style={{ color: '#ffffff', marginLeft: '20px', display: 'inline-block' }}>•</span>
                </div>
              ))}
            </div>
            <div className="ticker-set" style={{ display: 'flex', alignItems: 'center' }}>
              {[...Array(16)].map((_, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', whiteSpace: 'nowrap', marginRight: '20px' }}>
                  <span className="ticker-text" style={{ color: '#000000', display: 'inline-block', cursor: 'default', transition: 'all 0.3s' }}>
                    {i % 2 === 0 ? 'DESED26' : '2026, COMING SOON'}
                  </span>
                  <span className="ticker-separator" style={{ color: '#ffffff', marginLeft: '20px', display: 'inline-block' }}>•</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Ticker;