import { useState, lazy } from "react";
import "./App.css";

const CoverModal = lazy(() => import("./components/CoverModal"));
const Home = lazy(() => import("./components/Home"));
const AudioPlayer = lazy(() => import("./components/AudioPlayer"));
const Couple = lazy(() => import("./components/Couple"));

function App() {
  const [isCoverOpen, setIsCoverOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleOpenInvitation = () => {
    setIsCoverOpen(false);
    setIsPlaying(true);
  };
  return (
    <>
      <CoverModal isOpen={isCoverOpen} onOpen={handleOpenInvitation} />
      {!isCoverOpen && <Home />}
      <AudioPlayer isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
      <Couple />
    </>
  );
}

export default App;
