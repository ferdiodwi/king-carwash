"use client";

import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function usePageMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-hero-enter]", {
        y: 20, opacity: 0, duration: .56, stagger: .07, ease: "power3.out", clearProps: "transform,opacity",
      });
      gsap.from(".hero-image", {
        clipPath: "inset(0 0 8% 0)", duration: .8, ease: "power3.out", clearProps: "clipPath",
      });
      gsap.fromTo(".hero-image img", { yPercent: -1 }, {
        yPercent: 1, ease: "none",
        scrollTrigger: { trigger: "#beranda", start: "top top", end: "bottom top", scrub: true },
      });
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(frame => {
        gsap.from(frame, {
          clipPath: "inset(0 0 12% 0)", duration: .7, ease: "power2.out", clearProps: "clipPath",
          scrollTrigger: { trigger: frame, start: "top 95%", once: true },
        });
      });
    }, root);
    return () => media.revert();
  }, [rootRef]);
}
