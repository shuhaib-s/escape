"use client";

import { ArrowDown, Menu, MessageCircle, Phone, Sprout, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { business, marquee, nav, phoneHref, pillars, plans, whatsappHref } from "./content";
import { Comparison, Explorer, Portfolio, Quote, Services } from "./experiences";
import { Dot, Eyebrow, Photo, WhatsApp, Words } from "./visuals";

const consultation = "Hello Escape Landscapes, I'd like to discuss a landscaping consultation.";

function Brand() {
  return <a href="#home" className="brand" aria-label="Escape Landscapes home">
    <span className="brand-icon"><Sprout size={20} strokeWidth={1.6} /></span>
    <span className="brand-word">Escape<small>Landscapes</small></span>
  </a>;
}

// Scroll-driven state is throttled: the section lookup forces layout, so it runs a few times a second.
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    let frame = 0;
    let last = 0;
    const findActive = () => setActive([...nav].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 170)?.[0] ?? "home");
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const now = performance.now();
      if (now - last > 160) { last = now; findActive(); }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    findActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(frame); };
  }, []);

  const lit = hovered ?? active;
  return <header className={scrolled || open ? "header is-solid" : "header"} onKeyDown={(event) => {
    if (event.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
  }}>
    <motion.div className="progress" style={{ scaleX: progress }} aria-hidden />
    <div className="header-pill">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation" onMouseLeave={() => setHovered(null)}>
        {nav.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onMouseEnter={() => setHovered(id)} onFocus={() => setHovered(id)} onBlur={() => setHovered(null)}>
          {lit === id && <motion.span layoutId="nav-pill" className="nav-pill" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} />}
          <span>{label}</span>
        </a>)}
      </nav>
      <div className="nav-actions">
        <a className="call-link" href={phoneHref || "#contact"}><Phone size={16} /><span>Call Now</span></a>
        <WhatsApp className="btn btn-forest btn-sm" message={consultation}><MessageCircle size={16} /> WhatsApp</WhatsApp>
      </div>
      <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
    </div>
    <AnimatePresence>
      {open && <motion.nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation" initial={reduced ? false : { opacity: 0, y: -12, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, y: -12, scale: .98 }} transition={{ duration: .22 }} onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
      }}>
        {nav.map(([id, label], index) => <motion.a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} initial={reduced ? false : { opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .05 + index * .045 }}><span>0{index + 1}</span>{label}</motion.a>)}
        <div className="mobile-actions">
          <WhatsApp className="btn btn-forest" message={consultation}><MessageCircle size={17} /> WhatsApp</WhatsApp>
          <a className="btn btn-ghost" href={phoneHref || "#contact"}><Phone size={17} /> Call Now</a>
        </div>
      </motion.nav>}
    </AnimatePresence>
  </header>;
}

const scenes = [
  { image: "villa-before", alt: "A bare, unfinished villa garden" },
  { image: "journey-plan", alt: "The garden layout marked out on site" },
  { image: "journey-build", alt: "The pool and paths under construction" },
  { image: "journey-plant", alt: "The garden freshly planted" },
  { image: "journey-enjoy", alt: "The finished garden at sunset" },
];

// Bare land becomes a finished garden: five photos crossfade with CSS only (opacity and transform), so nothing runs in JavaScript.
function HeroScene() {
  return <div className="hero-media" role="img" aria-label="A bare garden is planned, built, planted and finished">
    <div className="hero-layers">
      {scenes.map((scene, index) => <div key={scene.image} className="hero-layer" style={{ "--d": `${index * 5 - 1}s` } as React.CSSProperties}>
        <Photo name={scene.image} sizes="(max-width: 760px) 90vw, 100vw" priority={index === 0} />
      </div>)}
    </div>
    <div className="hero-veil" aria-hidden />
  </div>;
}
function useAnimation(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const timer = window.setTimeout(() => {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled || !ref.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
          gsap.matchMedia().add("(min-width: 900px)", () => {
            gsap.utils.toArray<HTMLElement>(".trio-item").forEach((el, index) => {
              gsap.to(el, { yPercent: index === 1 ? -8 : 6, ease: "none", scrollTrigger: { trigger: ".trio", start: "top bottom", end: "bottom top", scrub: 0.6 } });
            });
          });

          // The arch opens up into a full-bleed photograph as the section scrolls.
          gsap.matchMedia().add({ wide: "(min-width: 700px)", narrow: "(max-width: 699px)" }, (context) => {
            const inset = context.conditions?.wide ? "inset(12% 33% 12% 33% round 999px 999px 40px 40px)" : "inset(14% 12% 14% 12% round 999px 999px 28px 28px)";
            const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ".immerse", start: "top top", end: "bottom bottom", scrub: 0.3 } });
            tl.fromTo(".immerse-frame", { clipPath: inset }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1 })
              .fromTo(".immerse-content", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.5 }, 0.55);
          });

          gsap.utils.toArray<HTMLElement>(".statement").forEach((el) => {
            gsap.fromTo(el.querySelectorAll(".word"), { opacity: 0.14 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: true } });
          });
          const below = (el: Element) => el.getBoundingClientRect().top > window.innerHeight;
          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
            if (below(el)) gsap.from(el, { y: 34, opacity: 0, duration: .8, ease: "power3.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
          });
          gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) => {
            if (below(el)) gsap.from(el.children, { y: 40, opacity: 0, duration: .9, stagger: .12, ease: "power3.out", clearProps: "opacity", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          });
          gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
            const counter = { value: 0 };
            gsap.to(counter, { value: Number(el.dataset.count), duration: 1.4, snap: "value", ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => { el.textContent = counter.value.toLocaleString("en-AE"); } });
          });
        }, ref);
        cleanup = () => ctx.revert();
      }).catch((error: unknown) => console.error("Could not load optional animations.", error));
    }, 400);
    return () => { cancelled = true; window.clearTimeout(timer); cleanup?.(); };
  }, [ref]);
}

function MobileBar() {
  return <div className="mobile-bar">
    <a className="mb-btn mb-call" href={phoneHref || "#contact"}><Phone size={18} /> Call Now</a>
    <WhatsApp className="mb-btn mb-whatsapp" message={consultation}><MessageCircle size={18} /> WhatsApp</WhatsApp>
  </div>;
}

export function Studio() {
  const main = useRef<HTMLElement>(null);
  const [gardenStyle, setGardenStyle] = useState("");
  useAnimation(main);
  const lines = ["Transform Your", "Outdoor Space Into", "a Living Masterpiece."];
  const loop = [...marquee, ...marquee];

  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main" ref={main}>
      <section id="home" className="hero" aria-labelledby="hero-title">
        <HeroScene />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="chip"><i aria-hidden /> Dubai &bull; Abu Dhabi &bull; UAE</p>
            <h1 id="hero-title">
              {lines.map((line, index) => <span key={line}><span className="line"><span style={{ "--i": index } as React.CSSProperties}>{index === 2 ? <em>{line}</em> : line}</span></span>{" "}</span>)}
            </h1>
            <p className="hero-sub">Landscaping, garden design &amp; plant care.</p>
            <div className="hero-actions">
              <WhatsApp className="btn btn-forest" message={consultation}>{business.freeConsultation ? "Get a Free Consultation" : "Request a Consultation"}<Dot /></WhatsApp>
              <a className="btn btn-ghost" href="#projects">Explore Our Projects<Dot /></a>
              <a className="hero-call" href={phoneHref || "#contact"}><Phone size={16} /> Call Now</a>
            </div>
          </div>
        </div>
        <a href="#about" className="scroll-cue" aria-label="Scroll to the next section"><span><ArrowDown size={16} /></span> Scroll</a>
      </section>

      <div className="marquee" aria-hidden>
        <div className="marquee-track">{loop.map((word, index) => <span key={index}>{word}<Sprout size={18} strokeWidth={1.5} /></span>)}</div>
      </div>

      <section id="about" className="shell section about">
        <Eyebrow>About us</Eyebrow>
        <Words className="statement" text="We design, build and care for gardens across Dubai and Abu Dhabi." />
        <div className="trio" data-stagger>
          {pillars.map((pillar, index) => <figure key={pillar.title} className={`trio-item t${index}`}>
            <div className="trio-arch"><Photo name={pillar.image} sizes="(max-width: 700px) 80vw, 380px" /></div>
            <figcaption><span>0{index + 1}</span>{pillar.title}</figcaption>
          </figure>)}
        </div>
        {business.stats.length > 0 && <div className="stats" data-stagger>{business.stats.map(({ label, value, suffix }) => <div key={label}><b><span data-count={value}>{value.toLocaleString("en-AE")}</span>{suffix}</b><small>{label}</small></div>)}</div>}
      </section>

      <section className="immerse" aria-label="Your own escape">
        <div className="immerse-sticky">
          <div className="immerse-frame"><Photo name="hero" alt="A modern villa with tall palms and a landscaped lawn" sizes="100vw" /></div>
          <div className="immerse-content">
            <h2>Your own <em>escape.</em></h2>
            <WhatsApp className="btn btn-gold" message={consultation}>Start Your Garden<Dot /></WhatsApp>
          </div>
        </div>
      </section>

      <Services />
      <Comparison />
      <Portfolio />
      <Explorer onChoose={setGardenStyle} />

      <section className="section maintenance" id="maintenance">
        <div className="shell">
          <div className="section-head" data-reveal><div><Eyebrow>Maintenance plans</Eyebrow><h2>A garden that <em>keeps growing.</em></h2></div></div>
          <div className="plan-grid" data-stagger>
            {plans.map((plan, index) => <article key={plan.name} className="plan">
              <Photo name={plan.image} sizes="(max-width: 900px) 90vw, 400px" />
              <span className="plan-num">0{index + 1}</span>
              <div className="plan-info"><h3>{plan.name}</h3><p>{plan.text}</p></div>
              <WhatsApp className="plan-cover" message={`Hello Escape Landscapes, I'd like to know more about ${plan.name}.`}><span className="sr-only">Discuss {plan.name}</span><Dot /></WhatsApp>
            </article>)}
          </div>
        </div>
      </section>
      <Quote gardenStyle={gardenStyle} onClearStyle={() => setGardenStyle("")} />
    </main>
    <footer className="footer">
      <div className="shell footer-main"><Brand /><nav aria-label="Footer"><a href="#services">Services</a><a href="#projects">Projects</a><a href="#contact">Contact</a></nav><a className="back-top" href="#home">Back to top <ArrowDown size={15} style={{ rotate: "180deg" }} /></a></div>
      <div className="footer-word" aria-hidden>Escape</div>
      <div className="shell footer-bottom"><span>&copy; {new Date().getFullYear()} {business.name}</span><span>Dubai &bull; Abu Dhabi</span></div>
    </footer>
    {whatsappHref(consultation) && <WhatsApp className="floating-chat" message={consultation}><MessageCircle size={22} /><span className="sr-only">Chat on WhatsApp</span></WhatsApp>}
    <MobileBar />
  </>;
}
