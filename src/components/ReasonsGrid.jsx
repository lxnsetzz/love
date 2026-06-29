import { useState } from "react";
import { reasons } from "../data/reasons";

const ReasonsGrid = ({ onContinue }) => {
  const [activeReason, setActiveReason] = useState(null);
  const [openedIds, setOpenedIds] = useState(new Set());

  const handleOpen = (index) => {
    setActiveReason({ index, text: reasons[index] });
    setOpenedIds((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  };

  const handleClose = () => setActiveReason(null);

  const pct = Math.round((openedIds.size / reasons.length) * 100);

  return (
    <div className="flex-1 flex flex-col items-center px-4 py-6 overflow-y-auto">
      {/* Header */}
      <div className="text-center mb-5 w-full max-w-sm">
        <h1 className="font-display text-white/95 text-[1.9rem] italic leading-snug mb-1">
          67 причин, почему<br />я тебя люблю ❤️
        </h1>
        <p className="font-display text-white/40 text-sm italic">
          Нажми на цифру, чтобы прочитать
        </p>
      </div>

      {/* Progress */}
      <div className="w-full max-w-sm glass-card rounded-2xl px-4 py-3 flex items-center gap-3 mb-5">
        <div className="flex-1 bg-white/10 h-2 rounded-full overflow-hidden">
          <div
            className="progress-bar-fill h-full rounded-full transition-all duration-700 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-rose-300/90 text-sm font-medium whitespace-nowrap">
          {openedIds.size}/{reasons.length}
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-5 gap-2 w-full max-w-sm mb-6">
        {reasons.map((_, idx) => {
          const opened = openedIds.has(idx);
          return (
            <button
              key={idx}
              onClick={() => handleOpen(idx)}
              className={`heart-btn ${opened ? "opened" : ""} flex items-center justify-center text-sm font-semibold relative overflow-hidden`}
              style={{
                height: 48,
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              <span
                className="absolute inset-0 flex items-center justify-center text-2xl opacity-10 transition-transform"
                style={{ transform: opened ? 'scale(1.1)' : 'scale(1)' }}
              >
                ❤
              </span>
              <span className="relative z-10">{idx + 1}</span>
            </button>
          );
        })}
      </div>

      {/* Continue button */}
      <div className="w-full max-w-sm text-center mb-6">
        {openedIds.size < 5 ? (
          <p className="font-display text-white/35 italic text-sm mb-3">
            Открой хотя бы 5 причин, чтобы продолжить...
          </p>
        ) : (
          <p className="font-display text-rose-300/80 italic text-sm mb-3">
            Уже открыто {openedIds.size} из 67 ✨
          </p>
        )}
        <button
          onClick={onContinue}
          disabled={openedIds.size < 5}
          className={`w-full py-4 rounded-full text-base font-medium tracking-wide transition-all duration-300 ${
            openedIds.size >= 5
              ? "btn-rose"
              : "bg-white/5 text-white/25 border border-white/10 cursor-not-allowed"
          }`}
          style={{ WebkitTapHighlightColor: 'transparent' }}
        >
          Дальше к самому главному 🥺
        </button>
      </div>

      {/* Modal — fixed center, high contrast */}
      {activeReason && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-5 animate-fade-in"
          style={{ background: 'rgba(8,3,5,0.82)', backdropFilter: 'blur(10px)' }}
          onClick={handleClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-scale-in w-full max-w-sm rounded-[2rem] text-center relative"
            style={{
              background: '#fff',
              padding: '36px 28px 28px',
              boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
            }}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-rose-400 font-bold text-sm"
              style={{ background: '#fff0f3', WebkitTapHighlightColor: 'transparent' }}
            >
              ✕
            </button>

            <span className="text-4xl block mb-3">❤️</span>

            <p
              className="font-display italic mb-1"
              style={{ color: '#c2334e', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}
            >
              Причина №{activeReason.index + 1}
            </p>

            <p
              className="font-display italic mt-3 mb-8 leading-snug"
              style={{ color: '#1a0a0f', fontSize: '1.55rem' }}
            >
              {activeReason.text}
            </p>

            <button
              onClick={handleClose}
              className="btn-rose w-full py-3.5 text-base"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              Закрыть 💕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReasonsGrid;
