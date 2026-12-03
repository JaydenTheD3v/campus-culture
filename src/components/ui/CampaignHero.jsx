
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

const campaigns = [
  {
    label: "NEW DROP / 001",
    title: ["CAMPUS", "CLASSICS."],
    subtitle: "REIMAGINED.",
    image: "/assets/banners/new-drop.jpg",
    position: "center",
    button: "SHOP THE DROP",
    link: "/shop",
  },
  {
    label: "THE VINTAGE COLLECTION / 002",
    title: ["OLD SCHOOL.", "NEW RULES."],
    subtitle: "TRADITION WITHOUT LIMITATIONS.",
    image: "/assets/banners/vintage-drop.jpg",
    position: "center",
    button: "EXPLORE VINTAGE",
    link: "/shop?collection=Vintage",
  },
  {
    label: "THE STREETWEAR COLLECTION / 003",
    title: ["MORE THAN", "MERCH."],
    subtitle: "WEAR YOUR IDENTITY.",
    image: "/assets/banners/streetwear-drop.jpg",
    position: "center",
    button: "EXPLORE STREETWEAR",
    link: "/shop?collection=Streetwear",
  },
];

export default function CampaignHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  );
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const campaign = campaigns[active];

  useEffect(() => {
    if (paused || hovered || focused) return;

    const timer = setTimeout(() => {
      setActive((current) =>
        (current + 1) % campaigns.length
      );
    }, 6000);

    return () => clearTimeout(timer);
  }, [active, paused, hovered, focused]);

  const nextSlide = () => {
    setActive((current) =>
      (current + 1) % campaigns.length
    );
  };

  const previousSlide = () => {
    setActive((current) =>
      (current - 1 + campaigns.length) %
      campaigns.length
    );
  };

  return (
    <section
      className="store-hero"
      aria-label="Featured campaigns"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      {/* Campaign Photography */}
      {campaigns.map((slide, index) => (
        <div
          key={slide.image}
          className={`hero-slide ${
            index === active ? "is-active" : ""
          }`}
          aria-hidden="true"
        >
          <img
            src={`${import.meta.env.BASE_URL}${slide.image.replace(/^\//, "")}`}
            alt=""
            style={{ objectPosition: slide.position }}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
        </div>
      ))}

      <div className="hero-gradient" />

      {/* Campaign Content */}
      <div
        key={active}
        className="store-hero-inner container"
      >
        <p className="store-hero-label">
          {campaign.label}
        </p>

        <h1>
          {campaign.title[0]}
          <br />
          {campaign.title[1]}
        </h1>

        <p className="store-hero-subtitle">
          {campaign.subtitle}
        </p>

        <Link
          to={campaign.link}
          className="store-hero-button"
        >
          {campaign.button}
          <ArrowUpRight size={18} />
        </Link>
      </div>

      {/* Carousel Controls */}
      <div className="hero-controls">
        <div className="hero-pagination">
          {campaigns.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              className={`hero-dot ${
                index === active ? "is-active" : ""
              }`}
              onClick={() => setActive(index)}
              aria-label={`Show campaign ${index + 1}`}
              aria-current={
                index === active ? "true" : undefined
              }
            />
          ))}
        </div>

        <div className="hero-navigation">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous campaign"
          >
            <ChevronLeft size={22} />
          </button>

          <span className="store-hero-index">
            {String(active + 1).padStart(2, "0")}
            {" / "}
            {String(campaigns.length).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next campaign"
          >
            <ChevronRight size={22} />
          </button>

          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={
              paused ? "Play slideshow" : "Pause slideshow"
            }
          >
            {paused ? (
              <Play size={16} />
            ) : (
              <Pause size={16} />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
