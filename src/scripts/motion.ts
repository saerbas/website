/**
 * Global motion layer: Lenis smooth scrolling driven by the GSAP ticker, plus
 * declarative animations that components opt into with data attributes:
 *
 * - `data-reveal`   fade, sharpen and rise in when scrolled into view (`data-reveal-delay="0.2"`)
 * - `data-stagger`  the same for the element's children, one after another
 *
 * Also: the pointer spotlight (`[data-spotlight]`) and the section index in the
 * profile column, which marks the section currently in view (`[data-nav-link]`).
 *
 * Motion is skipped when the visitor prefers reduced motion. Elements then stay
 * visible because `.motion` is never set on <html> (see BaseHead.astro).
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { finePointerQuery, motionQuery } from "@/lib/prefs";

gsap.registerPlugin(ScrollTrigger);

const ease = "expo.out";
const hidden = { autoAlpha: 0, y: 28, filter: "blur(8px)" };
const shown = { autoAlpha: 1, y: 0, filter: "blur(0px)", clearProps: "filter" };

let lenis: Lenis | null = null;

// Keeps anchor targets clear of the sticky section titles, like the CSS scroll-padding-top does
const anchorOffset = () =>
  -parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

const tick = (time: number) => lenis?.raf(time * 1000);

function initSmoothScroll() {
  lenis = new Lenis({ autoRaf: false });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
}

// Same-page anchor links scroll smoothly instead of jumping (native jump without Lenis).
function initAnchorLinks() {
  document.addEventListener("click", (event) => {
    if (!lenis || event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href*='#']");
    if (!link) return;

    const url = new URL(link.href);
    const samePage =
      url.origin === location.origin &&
      url.pathname.replace(/\/$/, "") === location.pathname.replace(/\/$/, "");
    const target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!samePage || !target) return;

    event.preventDefault();
    history.pushState(null, "", url.hash);
    lenis.scrollTo(target, { offset: anchorOffset() });
    // Move keyboard focus along with the scroll position
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  });
}

function initReveals() {
  for (const el of gsap.utils.toArray<HTMLElement>("[data-reveal]")) {
    gsap.fromTo(el, hidden, {
      ...shown,
      duration: 1.1,
      ease,
      delay: Number(el.dataset.revealDelay ?? 0),
      scrollTrigger: { trigger: el, start: "top 92%", once: true },
    });
  }

  for (const group of gsap.utils.toArray<HTMLElement>("[data-stagger]")) {
    gsap.fromTo(group.children, hidden, {
      ...shown,
      duration: 1,
      ease,
      stagger: 0.07,
      scrollTrigger: { trigger: group, start: "top 92%", once: true },
    });
  }
}

// A soft light that follows the mouse across the page background
function initSpotlight() {
  const spot = document.querySelector<HTMLElement>("[data-spotlight]");
  if (!spot) return;

  const onMove = (event: PointerEvent) => {
    spot.style.setProperty("--x", `${event.clientX}px`);
    spot.style.setProperty("--y", `${event.clientY}px`);
    spot.style.opacity = "1";
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  return () => {
    window.removeEventListener("pointermove", onMove);
    spot.style.opacity = "";
  };
}

// Marks the index entry of the home section that crosses the upper part of the viewport
function initSectionIndex() {
  const links = document.querySelectorAll<HTMLElement>("[data-nav-link]");
  const sections = document.querySelectorAll<HTMLElement>("[data-section]");
  if (!links.length || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of links) {
          link.toggleAttribute("data-active", link.dataset.navLink === entry.target.id);
        }
      }
    },
    { rootMargin: "-35% 0px -60% 0px" },
  );
  sections.forEach((section) => observer.observe(section));
}

export function initMotion() {
  const mm = gsap.matchMedia();
  mm.add(motionQuery, () => {
    initSmoothScroll();
    initReveals();

    return () => {
      // Visitor switched to reduced motion: drop the CSS that hides content until it animates in
      document.documentElement.classList.remove("motion");
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  });
  mm.add(`${motionQuery} and ${finePointerQuery}`, initSpotlight);
  initAnchorLinks();
  initSectionIndex();

  // Fonts change line breaks and section heights
  void document.fonts.ready.then(() => ScrollTrigger.refresh());
}
