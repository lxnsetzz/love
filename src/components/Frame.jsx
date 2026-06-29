import Collage from "./Collage";

const Frame = ({ image, text, isCollage, onNext }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-start px-5 pt-4 pb-6 overflow-y-auto">
      <div className="w-full max-w-sm animate-fade-in-up flex flex-col gap-4">

        {(image || isCollage) && (
          isCollage ? (
            /* COLLAGE: fixed-height scrollable viewport */
            <div
              className="w-full rounded-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              style={{ height: 380, overflow: 'hidden', borderRadius: '1.5rem' }}
            >
              <Collage />
            </div>
          ) : (
            /* SINGLE PHOTO */
            <div
              className="w-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              style={{ height: 280 }}
            >
              <img
                src={image}
                alt="memory"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center center',
                  display: 'block',
                }}
              />
            </div>
          )
        )}

        {/* TEXT CARD */}
        <div className="glass-card rounded-3xl p-6">
          <p className="font-display text-white/90 text-[1.4rem] leading-[1.7] italic whitespace-pre-line mb-5">
            {text}
          </p>
          <button
            onClick={onNext}
            className="btn-rose w-full py-4 text-[1.05rem]"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            Дальше 💗
          </button>
        </div>

      </div>
    </div>
  );
};

export default Frame;
