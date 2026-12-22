import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import "./TrainingVideo.css";
import { MOTION_OK } from "../../lib/motion";

/**
 * Silent training loop that plays while it is on screen. The poster and a play
 * button show instead if the visitor asks for less motion or the browser won't
 * start it. To change the clip, replace both files: any upright video fits.
 */
const TrainingVideo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldPlay = useRef(false); // what the visitor wants, on screen or off
  const [isPlaying, setIsPlaying] = useState(false);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.error) video.load(); // try again after a lost connection
    // A browser can refuse, for example in low power mode. The button stays.
    video.play().catch(() => setIsPlaying(false));
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    shouldPlay.current = window.matchMedia(MOTION_OK).matches;

    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && shouldPlay.current) video.preload = "auto";
      },
      { rootMargin: "100% 0px" }
    );
    const player = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (shouldPlay.current) play();
      },
      { threshold: 0.2 }
    );
    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, []);

  const toggle = () => {
    shouldPlay.current = !isPlaying;
    if (isPlaying) videoRef.current?.pause();
    else play();
  };

  return (
    <div className="training-video">
      <video
        ref={videoRef}
        src="/video/kha-training.mp4"
        poster="/video/kha-training-poster.webp"
        width={720}
        height={1280}
        preload="none"
        loop
        muted
        playsInline
        aria-label="Kha works the pads in the ring, then a heavy bag"
        onPlaying={() => setIsPlaying(true)}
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
