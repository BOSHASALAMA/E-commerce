"use client";
import Link from "next/link";
import React from "react";
import { useState, useRef, useId, useEffect } from "react";
import Image from "next/image";

interface SlideData {
  title: string;
  button: string;
  src: string;
  href:string;
}

interface SlideProps {
  slide: SlideData;
  index: number;
  current: number;
  handleSlideClick: (index: number) => void;
}

const Slide = ({ slide, index, current, handleSlideClick }: SlideProps) => {
  const slideRef = useRef<HTMLLIElement>(null);

  const xRef = useRef(0);
  const yRef = useRef(0);
  const frameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const animate = () => {
      if (!slideRef.current) return;

      const x = xRef.current;
      const y = yRef.current;

      slideRef.current.style.setProperty("--x", `${x}px`);
      slideRef.current.style.setProperty("--y", `${y}px`);

      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if (frameRef.current !== undefined) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent) => {
    if (frameRef.current !== undefined) return; // Throttle updates

    frameRef.current = requestAnimationFrame(() => {
      const el = slideRef.current;
      if (!el) return;

      const r = el.getBoundingClientRect();
      xRef.current = event.clientX - (r.left + Math.floor(r.width / 2));
      yRef.current = event.clientY - (r.top + Math.floor(r.height / 2));
      frameRef.current = undefined;
    });
  };

  const handleMouseLeave = () => {
    xRef.current = 0;
    yRef.current = 0;
  };

  const imageLoaded = () => {
    // Image loading handled by Next.js Image component
  };

  const { src, button, title ,href } = slide;

  return (
      <li
        ref={slideRef}
        className="absolute flex flex-1 flex-col items-center justify-center  text-center text-white opacity-100 w-full h-full z-10"
        onClick={() => handleSlideClick(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          left: `${index * 100}%`,
          transform: current !== index ? "scale(0.98)" : "scale(1)",
          transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          transformOrigin: "center",
          WebkitBackfaceVisibility: 'hidden',
          backfaceVisibility: 'hidden'
        }}
      >
        <div
          className="absolute top-0 left-0 w-full h-full bg-[#1D1F2F] rounded-[1%] overflow-hidden transition-all ease-out duration-300"
          style={{
            transform:
              current === index
                ? "translate3d(calc(var(--x) / 30), calc(var(--y) / 30), 0)"
                : "none",
          }}
        >
          <img
            className="absolute inset-0 w-full h-full object-cover opacity-100"
            style={{
              opacity: current === index ? 1 : 0.5,
              transition: 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1)',
              WebkitBackfaceVisibility: 'hidden',
              backfaceVisibility: 'hidden'
            }}
            alt={title}
            src={src}
            onLoad={imageLoaded}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          {current === index && (
            <div className="absolute inset-0 bg-black/30 transition-all duration-300" />
          )}
        </div>

        <article
          className={`relative p-[4vmin] transition-opacity duration-200 cubic-bezier(0.4, 0, 0.2, 1) ${
            current === index ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <h2 className="text-lg md:text-2xl lg:text-4xl font-semibold  relative">
            {title}
          </h2>
          <div className="flex justify-center">
            <Link href={href}>
            <button className="mt-6  px-4 py-2 w-fit mx-auto sm:text-sm text-black bg-white h-12 border border-transparent text-xs flex justify-center items-center rounded-2xl hover:shadow-lg transition duration-200 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] cursor-pointer">
              {button}
            </button>
            </Link>
          </div>
        </article>
      </li>
  );
};

interface CarouselControlProps {
  type: string;
  title: string;
  handleClick: () => void;
}

const CarouselControl = ({
  type,
  title,
  handleClick,
}: CarouselControlProps) => {
  return (
    <button
      className={`group w-12 h-12 md:w-16 md:h-16 flex items-center justify-center hover:bg-black/5 active:bg-black/10 rounded-full focus:outline-none active:scale-95 md:hover:scale-105 transition-all duration-150 ${
        type === "previous" ? "rotate-180" : ""
      }`}
      title={title}
      onClick={handleClick}
    >
      <svg className="w-8 h-8 md:w-10 md:h-10 text-white/60 group-hover:text-white/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] stroke-2 transition-colors duration-150" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </button>
  );
};

interface CarouselProps {
  slides: SlideData[];
}

export default function Carousel({ slides }: CarouselProps) {
  const [current, setCurrent] = useState(0);

  const handlePreviousClick = () => {
    const previous = current - 1;
    setCurrent(previous < 0 ? slides.length - 1 : previous);
  };

  const handleNextClick = () => {
    const next = current + 1;
    setCurrent(next === slides.length ? 0 : next);
  };

  const handleSlideClick = (index: number) => {
    if (current !== index) {
      setCurrent(index);
    }
  };

  const id = useId();

  return (
    <div
      className="flex flex-col w-full gap-6"
      aria-labelledby={`carousel-heading-${id}`}
    >
      <div className="relative w-full h-[90vh] overflow-hidden group">
        <ul
          className="absolute w-full h-full touch-pan-y"
          style={{
            transform: `translate3d(-${current * 100}%, 0, 0)`,
            transition: 'transform 200ms cubic-bezier(0.4, 0, 0.2, 1)',
            willChange: 'transform',
            WebkitBackfaceVisibility: 'hidden',
            backfaceVisibility: 'hidden'
          }}
        >
          {slides.map((slide, index) => (
            <Slide
              key={index}
              slide={slide}
              index={index}
              current={current}
              handleSlideClick={handleSlideClick}
            />
          ))}
        </ul>
        
        {/* Navigation Controls - Desktop */}
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="relative w-full h-full max-w-[1400px] mx-auto px-4">
            <div className="absolute left-8 top-1/2 -translate-y-1/2 pointer-events-auto opacity-100">
              <CarouselControl
                type="previous"
                title="Go to previous slide"
                handleClick={handlePreviousClick}
              />
            </div>
            <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-auto opacity-100">
              <CarouselControl
                type="next"
                title="Go to next slide"
                handleClick={handleNextClick}
              />
            </div>
          </div>
        </div>
        
        {/* Navigation Controls - Mobile */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-6 md:hidden">
          <CarouselControl
            type="previous"
            title="Go to previous slide"
            handleClick={handlePreviousClick}
          />
          <CarouselControl
            type="next"
            title="Go to next slide"
            handleClick={handleNextClick}
          />
        </div>
      </div>
    </div>
  );
}
