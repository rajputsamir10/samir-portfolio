import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const sectionIds = [
  "hero",
  "about",
  "ncc",
  "experience",
  "leadership",
  "skills",
  "projects",
  "achievements",
  "contact",
];

let hasInitialized = false;

export function initBeretScrollAnimations(): () => void {
  if (typeof window === "undefined" || hasInitialized) {
    return () => undefined;
  }

  hasInitialized = true;
  gsap.registerPlugin(ScrollTrigger);

  const triggers = sectionIds
    .map((id) => {
      const selector = `#${id}`;

      return ScrollTrigger.create({
        trigger: selector,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          gsap.to(".beret", {
            duration: 0.6,
            scale: id === "ncc" ? 1.08 : 1,
            rotate: id === "ncc" ? "+=360" : "+=80",
            ease: "power2.out",
          });
        },
      });
    })
    .filter(Boolean);

  return () => {
    triggers.forEach((trigger) => trigger.kill());
    hasInitialized = false;
  };
}
