import React, { useRef } from "react";

function VideoPlayer() {
  const videoRef = useRef(null);

  const handlePlay = () => videoRef.current.play();
  const handlePause = () => videoRef.current.pause();

  return (
    <div>
      <video ref={videoRef} width="300">
        <source src="\2025-09-21 20-58-34.mkv" type="video/mp4" />
      </video>
      <br />
      <button onClick={handlePlay}>Play ▶️</button>
      <button onClick={handlePause}>Pause ⏸️</button>
    </div>
  );
}

export default VideoPlayer;
