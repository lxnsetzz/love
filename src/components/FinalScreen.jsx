import { useEffect, useState } from "react";

const FinalScreen = ({ onReplay }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="flex-1 flex items-center justify-center px-5 py-10">
      <div
        className="glass-card rounded-[2rem] p-10 w-full max-w-sm text-center transition-all duration-700"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(20px)',
        }}
      >
        <span
          className="text-6xl block mb-7"
          style={{ filter: 'drop-shadow(0 0 18px rgba(200,60,80,0.55))' }}
        >
          🌹
        </span>

        <h1 className="font-display text-white/95 text-[2.2rem] italic leading-tight mb-4">
          Надеюсь, тебе понравилось 🥹
        </h1>

        <div className="w-14 h-px mx-auto mb-6" style={{ background: 'rgba(200,80,100,0.35)' }} />

        <button
          onClick={onReplay}
          className="btn-rose w-full py-4 text-base"
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          Запустить снова 🔁
        </button>
      </div>
    </div>
  );
};

export default FinalScreen;
