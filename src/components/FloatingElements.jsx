const elements = ["✦", "·", "✧", "·", "✦", "°"];

const FloatingElements = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 18 }).map((_, i) => {
        const left = (i * 5.8 + Math.sin(i * 1.3) * 4) % 100;
        const delay = (i * 1.2) % 14;
        const size = 8 + (i % 4) * 4;
        const duration = 18 + (i % 7) * 3;
        const symbol = elements[i % elements.length];

        return (
          <span
            key={i}
            className="floating-element absolute bottom-[-40px] text-rose-300/30"
            style={{
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              fontSize: `${size}px`,
            }}
          >
            {symbol}
          </span>
        );
      })}
    </div>
  );
};

export default FloatingElements;
