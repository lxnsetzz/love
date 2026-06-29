import { useEffect, useRef, useState } from "react";

const MUSIC_FILE = "/Cigarettes After Sex - Apocalypse (Lyrics) - 7clouds Indie.mp3";

const MusicPlayer = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [pulse, setPulse] = useState(false);

  // Try autoplay on first user interaction (touch/click anywhere)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    audio.loop = true;

    const tryPlay = () => {
      audio.play()
        .then(() => {
          setPlaying(true);
          document.removeEventListener("click", tryPlay);
          document.removeEventListener("touchstart", tryPlay);
        })
        .catch(() => {
          // autoplay blocked — user will use button
        });
    };

    // Try immediately
    audio.play()
      .then(() => setPlaying(true))
      .catch(() => {
        // blocked — wait for first interaction
        document.addEventListener("click", tryPlay, { once: true });
        document.addEventListener("touchstart", tryPlay, { once: true });
      });

    return () => {
      document.removeEventListener("click", tryPlay);
      document.removeEventListener("touchstart", tryPlay);
    };
  }, []);

  // Pulse animation every few seconds when playing
  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 600);
    }, 3000);
    return () => clearInterval(interval);
  }, [playing]);

  const toggle = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} src={MUSIC_FILE} preload="auto" />

      {/* Floating music button */}
      <button
        onClick={toggle}
        title={playing ? "Пауза" : "Играть"}
        style={{
          position: "fixed",
          bottom: 24,
          right: 20,
          zIndex: 100,
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: "1px solid rgba(200,80,100,0.35)",
          background: "rgba(20, 6, 12, 0.75)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          color: playing ? "#f9a8b8" : "rgba(255,255,255,0.4)",
          fontSize: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          WebkitTapHighlightColor: "transparent",
          transition: "all 0.3s ease",
          transform: pulse ? "scale(1.18)" : "scale(1)",
          boxShadow: playing
            ? "0 0 20px rgba(200,60,80,0.35), 0 4px 20px rgba(0,0,0,0.4)"
            : "0 4px 20px rgba(0,0,0,0.3)",
        }}
      >
        {playing ? "♫" : "♪"}
      </button>
    </>
  );
};

export default MusicPlayer;
