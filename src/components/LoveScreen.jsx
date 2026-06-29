import { useEffect, useState } from "react";

const LoveScreen = ({ onContinue }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex-1 flex items-center justify-center px-5 py-10">
      <div
        className={`glass-card rounded-[2rem] p-10 w-full max-w-sm text-center transition-all duration-700 ${
          show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Big heart */}
        <div className="mb-6 flex justify-center">
          <span className="text-7xl" style={{ filter: 'drop-shadow(0 0 20px rgba(200,60,80,0.6))' }}>
            ❤️
          </span>
        </div>

        <h1 className="font-display text-white/95 text-[2.6rem] italic leading-tight mb-3">
          Я люблю тебя
        </h1>

        <p className="font-display text-rose-300/70 text-xl italic mb-10 leading-snug">
          Сильно. Искренно. По-настоящему.
        </p>

        {/* Decorative line */}
        <div className="w-16 h-px bg-rose-400/30 mx-auto mb-10" />

        <button
          onClick={onContinue}
          className="btn-rose w-full py-4 text-base"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          Дальше ❤️
        </button>
      </div>
    </div>
  );
};

export default LoveScreen;
