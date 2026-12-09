"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { FaLinkedin } from "react-icons/fa";
import { testimonials } from "./testimonialData";

const AUTOROTATE_MS = 7000;

export default function TestimonialsSlider() {
  const quoteRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const [active, setActive] = useState<number>(0);
  const [previous, setPrevious] = useState<number | null>(null);
  const [autorotate, setAutorotate] = useState<boolean>(true);
  const [fixedHeight, setFixedHeight] = useState<number | null>(null);

  // Keep a ref in sync so the interval doesn't restart on every slide change
  activeRef.current = active;

  const handleSetActive = (index: number) => {
    setPrevious(active);
    setActive(index);
  };

  // Autorotate without tearing down the interval on every change
  useEffect(() => {
    if (!autorotate) return;
    const interval = setInterval(() => {
      setPrevious(activeRef.current);
      setActive((prev) => (prev + 1 === testimonials.length ? 0 : prev + 1));
    }, AUTOROTATE_MS);
    return () => clearInterval(interval);
  }, [autorotate]);

  // Clear previous after animation completes
  useEffect(() => {
    if (previous !== null) {
      const timeout = setTimeout(() => setPrevious(null), 500);
      return () => clearTimeout(timeout);
    }
  }, [previous]);

  // Measure the tallest quote so the container height doesn't jump
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const heights = quoteRefs.current
        .filter((ref): ref is HTMLDivElement => ref !== null)
        .map((ref) => ref.scrollHeight);

      if (heights.length > 0) {
        setFixedHeight(Math.max(...heights));
      }
    };

    measure();

    // ResizeObserver handles font loading, window resize, and content changes
    const observer = new ResizeObserver(measure);
    quoteRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const getImageClasses = (index: number) => {
    if (index === active) {
      // Entering: fade in and rotate from left to straight
      return "opacity-100 rotate-0";
    }
    if (index === previous) {
      // Leaving: fade out and rotate to the right
      return "opacity-0 -rotate-[60deg]";
    }
    // Hidden: positioned on the left, ready to rotate in
    return "opacity-0 rotate-[60deg]";
  };

  const getTextClasses = (index: number) => {
    if (index === active) {
      // Entering: slide in from right to center
      return "opacity-100 translate-x-0 relative";
    }
    if (index === previous) {
      // Leaving: slide out to left
      return "opacity-0 -translate-x-8 absolute inset-0";
    }
    // Hidden: positioned off-screen right for next entry
    return "opacity-0 translate-x-8 absolute inset-0 pointer-events-none";
  };

  // Scale text size based on quote length
  const getQuoteSizeClass = (quote: string) => {
    const length = quote.length;
    if (length < 250) return "text-xl";
    if (length < 400) return "text-lg";
    if (length < 600) return "text-base";
    return "text-sm";
  };

  return (
    <div className="w-full max-w-3xl mx-auto text-center">
      {/* Testimonial image */}
      <div className="relative h-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[480px] h-[480px] pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-colorlink/25 before:via-indigo-500/5 before:via-25% before:to-indigo-500/0 before:to-75% before:rounded-full before:-z-10">
          <div className="h-32">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className={`absolute inset-0 h-full -z-10 transition-all duration-700 ease-[cubic-bezier(0.68,-0.3,0.32,1)] [mask-image:_linear-gradient(0deg,transparent_0%,theme(colors.white)_40%,theme(colors.white))] ${getImageClasses(index)}`}
              >
                <a href={testimonial.url} target="_blank" rel="noopener noreferrer" aria-label={`${testimonial.name} on LinkedIn`}>
                  <Image
                    className="relative top-11 left-1/2 -translate-x-1/2 rounded-sm"
                    src={testimonial.img}
                    width={56}
                    height={56}
                    alt={testimonial.name}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Text */}
      <div className="mb-9 flex items-center" style={fixedHeight ? { height: fixedHeight } : undefined}>
        <div className="relative flex flex-col w-full" ref={containerRef}>
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`transition-all duration-500 ease-in-out ${getTextClasses(index)}`}
            >
              <div 
                ref={(el) => { quoteRefs.current[index] = el; }}
                className={`content-center before:content-['\\201C'] after:content-['\\201D'] justify-center whitespace-pre-line ${getQuoteSizeClass(testimonial.quote)}`}
              >
                {testimonial.quote}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Buttons */}
      <div className="flex flex-wrap justify-center" role="tablist" aria-label="Testimonials">
        {testimonials.map((testimonial, index) => (
          <button
            key={testimonial.name}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={`testimonial-panel-${index}`}
            className={`justify-center whitespace-nowrap rounded-sm px-3 py-1.5 m-1.5 text-sm shadow-sm border border-transparent focus-visible:outline-none focus-visible:ring focus-visible:ring-transparent dark:focus-visible:ring-transparent transition-colors duration-150 ${active === index ? "bg-white shadow-colorlink-950/10 dark:bg-neutral-800/90 dark:border-neutral-700" : "bg-gray-100 hover:bg-white dark:bg-neutral-800/40 hover:dark:bg-neutral-800/90 hover:dark:border-neutral-700"}`}
            onClick={() => {
              handleSetActive(index);
              setAutorotate(false);
            }}
          >
            <span className="block font-semibold">{testimonial.name}</span>
            <span className="block opacity-50 text-xs">{testimonial.role}</span>
            <a
              target="_blank"
              href={testimonial.url}
              rel="noopener noreferrer"
              aria-label={`${testimonial.name} on LinkedIn`}
              className="px-4 text-gray-500 hover:text-blue-500"
              onClick={(e) => e.stopPropagation()}
            >
              <FaLinkedin className="h-4 w-4 fill-current inline-block align-middle" />
            </a>
          </button>
        ))}
      </div>
    </div>
  );
}