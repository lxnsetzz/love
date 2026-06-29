import collage1 from "../assets/images/collage1.jpg";
import collage2 from "../assets/images/collage2.jpg";
import collage3 from "../assets/images/collage3.jpg";
import collage4 from "../assets/images/collage4.jpg";
import collage5 from "../assets/images/collage5.jpg";
import collage6 from "../assets/images/collage6.jpg";
import collage7 from "../assets/images/collage7.jpg";
import collage8 from "../assets/images/collage8.jpg";

const images = [collage1, collage2, collage3, collage4, collage5, collage6, collage7, collage8];

// Each photo is a tall portrait (phone screenshot ~9:16).
// We render 2 per row. Cell width ≈ 152px → cell height at 9:16 ≈ 271px.
// Total grid height ≈ 4 × 271 + gaps ≈ 1096px → parent scrolls.
const CELL_W = 152; // approximate, grid figures out exact
const CELL_H = Math.round(CELL_W * 16 / 9); // ~271px

const Collage = () => {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflowY: 'scroll',
        overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch',
        background: '#0f0507',
        padding: 4,
        boxSizing: 'border-box',
        borderRadius: '1.5rem',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 4,
        }}
      >
        {images.map((src, idx) => (
          <div
            key={idx}
            style={{
              width: '100%',
              aspectRatio: '9 / 16',
              borderRadius: 10,
              overflow: 'hidden',
              background: '#1a0a0f',
              flexShrink: 0,
            }}
          >
            <img
              src={src}
              alt={`photo-${idx + 1}`}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'center center',
                display: 'block',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collage;
