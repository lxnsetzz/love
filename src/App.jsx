import { useState } from "react";
import { story } from "./data/story";
import Frame from "./components/Frame";
import Navbar from "./components/Navbar";
import FloatingElements from "./components/FloatingElements";
import ReasonsGrid from "./components/ReasonsGrid";
import LoveScreen from "./components/LoveScreen";
import FinalScreen from "./components/FinalScreen";
import MusicPlayer from "./components/MusicPlayer";

function App() {
  const [current, setCurrent] = useState(0);
  const [showReasons, setShowReasons] = useState(false);
  const [showLove, setShowLove] = useState(false);
  const [showFinal, setShowFinal] = useState(false);

  const replay = () => {
    setCurrent(0);
    setShowReasons(false);
    setShowLove(false);
    setShowFinal(false);
  };

  return (
    <div className="bg-atmo min-h-screen flex flex-col relative overflow-x-hidden select-none">
      <FloatingElements />
      {/* Music always present, floating over all screens */}
      <MusicPlayer />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onReset={replay} />

        {!showReasons && !showLove && !showFinal && (
          <Frame
            image={story[current].image}
            text={story[current].text}
            isCollage={story[current].isCollage}
            onNext={() => {
              if (current === story.length - 1) {
                setShowReasons(true);
              } else {
                setCurrent((p) => p + 1);
              }
            }}
          />
        )}

        {showReasons && !showLove && !showFinal && (
          <ReasonsGrid onContinue={() => {
            setShowReasons(false);
            setShowLove(true);
          }} />
        )}

        {showLove && !showFinal && (
          <LoveScreen onContinue={() => setShowFinal(true)} />
        )}

        {showFinal && <FinalScreen onReplay={replay} />}
      </div>
    </div>
  );
}

export default App;
