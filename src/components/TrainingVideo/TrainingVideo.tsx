import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import "./TrainingVideo.css";
import { MOTION_OK } from "../../lib/motion";

/**
 * Silent training loop. Starts paused for people who ask for less motion.
 * To change the clip, replace the file: any upright video fits the same frame.
 */
const TrainingVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Set here and not in the markup, because the saved page can't know the
  // visitor's motion setting. The browser rests the video while it is off screen.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !window.matchMedia(MOTION_OK).matches) return;
    video.autoplay = true;
    video.load();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      // A browser can refuse playback, for example in low power mode
      video.play().catch(() => setIsPlaying(false));
    } else {
      video.pause();
    }
  };

  return (
    <div className="training-video">
      <video
        ref={videoRef}
        src="/video/kha-vid.mp4"
        width={360}
        height={640}
        preload="metadata"
        loop
        muted
        playsInline
        aria-label="Kha throwing punches on the pads in the ring"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
      <button type="button" onClick={toggle}>
        {isPlaying ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        <span className="visually-hidden">
          {isPlaying ? "Pause video" : "Play video"}
        </span>
      </button>
    </div>
  );
};

export default TrainingVideo;
