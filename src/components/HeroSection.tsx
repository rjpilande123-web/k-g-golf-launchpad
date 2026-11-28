import Header from "./Header";
import desktopVideo from "@/assets/video/hero-video-desktop.mp4";
import mobileVideo from "@/assets/video/hero-video-mobile.mp4";

const HeroSection = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      <Header />

      <video
        className="w-full h-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source
          src={mobileVideo}
          type="video/mp4"
          media="(max-width: 767px)"
        />
        <source
          src={desktopVideo}
          type="video/mp4"
          media="(min-width: 768px)"
        />
      </video>
    </section>
  );
};

export default HeroSection;