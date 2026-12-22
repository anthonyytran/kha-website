import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import "./TrainingVideo.css";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const FADE_OUT = 1.55; // seconds. The clip fades to black after this.

/** Silent training loop. Starts paused for people who ask for less motion. */
const TrainingVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [autoPlay] = useState(() => !prefersReducedMotion());
  const [isPlaying, setIsPlaying] = useState(autoPlay);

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
        src="/video/kha-vid.mp4#t=0.7"
        width={360}
        height={640}
        autoPlay={autoPlay}
        loop
        muted
        playsInline
        aria-label="Kha throwing punches on the pads in the ring"
        onTimeUpdate={({ currentTarget }) => {
          if (currentTarget.currentTime > FADE_OUT) currentTarget.currentTime = 0;
        }}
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
