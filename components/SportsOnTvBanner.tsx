import { BASE_PATH } from "@/lib/basePath";

// House ad for sportsontv.now (another dumbfun.lol project) at the top of the
// home page and every race page. A plain <img>: the site is a static export,
// so the path needs BASE_PATH by hand.
export default function SportsOnTvBanner({ className = "" }: { className?: string }) {
  return (
    <a
      href="https://sportsontv.now/"
      target="_blank"
      rel="noopener"
      data-umami-event="sportsontv-banner"
      className={`block w-full max-w-[728px] mx-auto rounded-lg overflow-hidden ring-1 ring-[#1c2540] hover:ring-[#4c6fff] transition-shadow ${className}`}
    >
      {/* Phones get a shorter-line version so the text stays readable. */}
      <picture>
        <source
          media="(max-width: 640px)"
          srcSet={`${BASE_PATH}/sportsontv-banner-mobile.png`}
          width={1080}
          height={230}
        />
        <img
          src={`${BASE_PATH}/sportsontv-banner.png`}
          alt="Sports on TV .now: what channel is the race on? Every race and game today."
          width={1456}
          height={200}
          className="block w-full h-auto"
        />
      </picture>
    </a>
  );
}
