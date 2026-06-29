import { useState } from "react";

const Question = ({ onYes }) => {
  const [noClicks, setNoClicks] = useState(0);
  const [floating, setFloating] = useState(false);
  const [pos, setPos] = useState({ top: "50%", left: "50%" });

  const handleNoClick = () => {
    const next = noClicks + 1;
    setNoClicks(next);
    if (next >= 5) return;

    setFloating(false);
    setTimeout(() => {
      const top = Math.random() * 50 + 25;
      const left = Math.random() * 60 + 20;
      setPos({ top: `${top}%`, left: `${left}%` });
      setFloating(true);
    }, 300);
  };

  return (
    <div className="flex-1 flex items-center justify-center px-5 py-10 relative">
      <div className="glass-card rounded-[2rem] p-8 w-full max-w-sm text-center animate-fade-in-up">

        <h2 className="font-display text-white/95 text-[2rem] italic leading-snug mb-10">
          Ну что, твоя обида прошла? 🥺
        </h2>

        <div className="relative h-32 flex items-center justify-center gap-6">
          {/* YES */}
          <button
            onClick={onYes}
            className="px-9 py-4 rounded-full text-base font-medium text-white transition-all z-10 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #1a7a4a, #25a060)',
              boxShadow: '0 10px 30px rgba(26,122,74,0.3)',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            Да ❤️
          </button>

          {/* NO — initial */}
          {noClicks === 0 && (
            <button
              onClick={handleNoClick}
              className="btn-rose px-9 py-4 text-base"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              Нет 😤
            </button>
          )}

          {/* NO — floating */}
          {noClicks > 0 && noClicks < 5 && floating && (
            <button
              onClick={handleNoClick}
              className="btn-rose px-7 py-3 text-sm absolute z-20"
              style={{
                top: pos.top,
                left: pos.left,
                transform: "translate(-50%, -50%)",
                WebkitTapHighlightColor: 'transparent',
              }}
            >
              Нет 😤
            </button>
          )}
        </div>

        {noClicks >= 5 && (
          <p className="font-display text-white/50 italic text-lg mt-4 animate-fade-in-up">
            Кажется, осталось лишь одно… 😌💗
          </p>
        )}
      </div>
    </div>
  );
};

export default Question;
