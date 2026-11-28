
import sectionVideoDesktop from "@/assets/video/section-video-desktop.mp4";
import sectionVideoMobile from "@/assets/video/section-video-mobile.mp4";

const VideoSection = () => {
  return (
    <section className="relative w-full bg-white">

      {/* Video Container */}
      <div className="relative w-full h-[750px] md:h-[900px] lg:h-screen overflow-hidden bg-white">

        {/* Desktop Video */}
        <video
          className="hidden md:block absolute inset-0 w-full h-full object-cover"
          src={sectionVideoDesktop}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />

        {/* Mobile Video */}
        <video
          className="md:hidden absolute inset-0 block w-full h-full object-cover"
          src={sectionVideoMobile}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />

        {/* Bottom Gradient Fade */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent via-55% to-white pointer-events-none" />

      </div>

      {/* White Content Area */}
      <div className="relative -mt-3  px-6 pt-8 pb-16 md:pt-12 md:pb-24">
        <div className="mx-auto max-w-5xl text-center space-y-4">

          <h2 className="text-2xl md:text-3xl tracking-tight">
            Functional &amp; Stylish
          </h2>

          <p className="mx-auto max-w-3xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Discover style and performance that keeps you
            <br />
            comfortable and on the go.
          </p>

        </div>
      </div>

    </section>
  );
};

export default VideoSection;
