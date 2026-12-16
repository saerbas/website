/**
 * Global motion layer: Lenis smooth scrolling driven by the GSAP ticker, plus
 * declarative scroll animations that components opt into with data attributes:
 *
 * - `data-reveal`          fade and rise in when scrolled into view (`data-reveal-delay="0.2"`)
 * - `data-stagger`         reveal the element's children one after another
 * - `data-split="load"`    line-by-line masked text reveal on page load
 * - `data-split="scroll"`  the same, when scrolled into view
 * - `data-scrub`           words brighten one by one, tied to the scroll position
 * - `data-parallax="0.2"`  vertical parallax; positive values move slower than the page
 *
 * Everything is skipped when the visitor prefers reduced motion. Elements then stay
 * visible because `.motion` is never set on <html> (see BaseHead.astro).
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

import { motionQuery } from "@/lib/prefs";

gsap.registerPlugin(ScrollTrigger, SplitText);

const ease = "expo.out";

let lenis: Lenis | null = null;

// Keeps anchor targets clear of the fixed navigation, like the CSS scroll-padding-top does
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
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 48 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.2,
        ease,
        delay: Number(el.dataset.revealDelay ?? 0),
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
      },
    );
  }

  for (const group of gsap.utils.toArray<HTMLElement>("[data-stagger]")) {
    gsap.fromTo(
      group.children,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease,
        stagger: 0.08,
        scrollTrigger: { trigger: group, start: "top 88%", once: true },
      },
    );
  }
}

function initSplitText() {
  for (const el of gsap.utils.toArray<HTMLElement>("[data-split]")) {
    const onLoad = el.dataset.split === "load";
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      // Keep the split text readable as-is; aria-label on a <span> is not reliably announced
      aria: "none",
      autoSplit: true,
      onSplit(self) {
        // Room for descenders (g, p) inside the clipping masks of tightly set headlines
        gsap.set(self.masks, { paddingBottom: "0.14em", marginBottom: "-0.14em" });
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.3,
          ease,
          stagger: 0.09,
          delay: onLoad ? 0.15 : 0,
          scrollTrigger: onLoad ? undefined : { trigger: el, start: "top 88%", once: true },
        });
      },
    });
  }

  for (const el of gsap.utils.toArray<HTMLElement>("[data-scrub]")) {
    SplitText.create(el, {
      type: "words",
      aria: "none",
      autoSplit: true,
      onSplit(self) {
        return gsap.fromTo(
          self.words,
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 55%", scrub: true },
          },
        );
      },
    });
  }
}

function initParallax() {
  for (const el of gsap.utils.toArray<HTMLElement>("[data-parallax]")) {
    const speed = Number(el.dataset.parallax ?? 0.2);
    gsap.fromTo(
      el,
      { y: () => -speed * 120 },
      {
        y: () => speed * 120,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}

export function initMotion() {
  gsap.matchMedia().add(motionQuery, () => {
    initSmoothScroll();
    initReveals();
    initSplitText();
    initParallax();

    return () => {
      // Visitor switched to reduced motion: drop the CSS that hides content until it animates in
      document.documentElement.classList.remove("motion");
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  });
  initAnchorLinks();

  // Fonts change line breaks and section heights
  void document.fonts.ready.then(() => ScrollTrigger.refresh());
}
