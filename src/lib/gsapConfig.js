// Single registration point for GSAP plugins.
// Import gsap/ScrollTrigger from here everywhere else, so registration
// only ever happens once.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };
