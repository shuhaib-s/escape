"use client";

import { ArrowLeft, ArrowRight, Check, ChevronsLeftRight, MessageCircle, Phone, X } from "lucide-react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { filters, phoneHref, projects, questions, services, styles, transformations, whatsappHref, type Filter, type Project } from "./content";
import { Dot, Eyebrow, Photo, WhatsApp } from "./visuals";

export function Services() {
  const [active, setActive] = useState(0);
  return <section id="services" className="section services">
    <div className="shell">
      <div className="section-head" data-reveal>
        <div><Eyebrow>Our services</Eyebrow><h2>Exceptional outdoor spaces. <em>Expertly designed &amp; maintained.</em></h2></div>
      </div>
      <div className="panels" data-reveal>
        {services.map((service, index) => <article key={service.title} className="panel" data-active={index === active} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(index); }}>
          <Photo name={service.image} sizes="(max-width: 900px) 100vw, 60vw" />
          <button type="button" className="panel-toggle" aria-expanded={index === active} aria-controls={`panel-${index}`} onClick={() => setActive(index)}>
            <span className="panel-num">{String(index + 1).padStart(2, "0")}</span>
            <span className="panel-vert">{service.title}</span>
          </button>
          <div id={`panel-${index}`} className="panel-body">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <WhatsApp className="panel-link" message={`Hello Escape Landscapes, I'm interested in ${service.title}. Could you share more details?`}>Inquire<Dot /></WhatsApp>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}
export function Comparison() {
  const [selected, setSelected] = useState(0);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [touched, setTouched] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const sweep = useRef<{ stop: () => void } | null>(null);
  const seen = useInView(stage, { once: true, margin: "0px 0px -25% 0px" });
  const reduced = useReducedMotion();
  const item = transformations[selected];

  // A short sweep on first view shows that the slider is draggable.
  useEffect(() => {
    if (!seen || reduced) return;
    const first = animate(50, 82, { duration: .9, ease: "easeInOut", onUpdate: setPosition, onComplete: () => {
      sweep.current = animate(82, 46, { duration: 1.1, ease: "easeInOut", onUpdate: setPosition });
    } });
    sweep.current = first;
    return () => sweep.current?.stop();
  }, [seen, reduced]);

  const interrupt = () => sweep.current?.stop();
  const moveTo = (clientX: number) => {
    const box = stage.current?.getBoundingClientRect();
    if (box) setPosition(Math.min(100, Math.max(0, ((clientX - box.left) / box.width) * 100)));
  };
  return <section className="section comparison">
    <div className="shell">
      <div className="section-head split" data-reveal>
        <div><Eyebrow>The transformation</Eyebrow><h2>From ordinary spaces <em>to extraordinary landscapes.</em></h2></div>
      </div>
      <div className="pill-row seg" aria-label="Demonstration concepts">{transformations.map((example, index) => <button key={example.name} type="button" className="pill" aria-pressed={selected === index} onClick={() => { interrupt(); setSelected(index); setPosition(50); }}>{example.setting}</button>)}</div>
      <div ref={stage} className={dragging ? "compare is-dragging" : "compare"} data-reveal
        onDragStart={(event) => event.preventDefault()}
        onPointerDown={(event) => {
          if (event.pointerType === "mouse" && event.button !== 0) return;
          interrupt(); setTouched(true); setDragging(true);
          event.currentTarget.setPointerCapture(event.pointerId);
          moveTo(event.clientX);
        }}
        onPointerMove={(event) => { if (event.currentTarget.hasPointerCapture(event.pointerId)) moveTo(event.clientX); }}
        onPointerUp={() => setDragging(false)} onPointerCancel={() => setDragging(false)} onLostPointerCapture={() => setDragging(false)}>
        <Photo name={item.after} alt={`${item.setting} after: AI concept render`} sizes="(max-width: 1240px) 100vw, 1240px" />
        <div className="compare-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><Photo name={item.before} alt={`${item.setting} before: AI concept render`} sizes="(max-width: 1240px) 100vw, 1240px" /></div>
        <span className="compare-tag before">Before</span><span className="compare-tag after">After</span>
        <span className="compare-note">AI concept render</span>
        <div className="compare-line" style={{ left: `${position}%` }}>
          {!touched && <em className="compare-hint">Drag</em>}
          <span><ChevronsLeftRight size={24} /></span>
        </div>
        <input className="compare-input" type="range" min={0} max={100} value={Math.round(position)} onKeyDown={() => { interrupt(); setTouched(true); }} onChange={(event) => setPosition(Number(event.target.value))} aria-label="Before and after comparison" aria-valuetext={`${Math.round(position)}% before, ${100 - Math.round(position)}% after`} />
      </div>
      <div className="compare-caption">
        <h3>{item.setting}</h3>
        <WhatsApp className="btn btn-forest" message={`Hello Escape Landscapes, I'd like to transform my outdoor space. I was looking at the ${item.setting.toLowerCase()} example.`}>Transform My Space<Dot /></WhatsApp>
      </div>
    </div>
  </section>;
}

export function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const [project, setProject] = useState<Project | null>(null);
  const [image, setImage] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const reduced = useReducedMotion();
  const visible = projects.filter((item) => filter === "All" || item.categories.includes(filter));
  const gallery = project ? [project.image, ...project.gallery] : [];
  return <section id="projects" className="section projects">
    <div className="shell">
      <div className="section-head split" data-reveal>
        <div><Eyebrow>Our projects</Eyebrow><h2>Landscapes that <em>inspire.</em></h2></div>
      </div>
      <div className="pill-row" aria-label="Filter projects">{filters.map((name) => <button className="pill" key={name} type="button" aria-pressed={name === filter} onClick={() => setFilter(name)}>
        {name === filter && <motion.span layoutId="filter-pill" className="pill-bg" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }} />}<span>{name}</span>
      </button>)}</div>
      <motion.div key={filter} className="masonry" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: reduced ? 0 : .07 } } }}>
        {visible.map((item) => <motion.button key={item.title} className="tile" type="button" variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .5, ease: [.2, .8, .2, 1] } } }} onClick={(event) => {
          trigger.current = event.currentTarget;
          setProject(item); setImage(0); dialog.current?.showModal();
        }}>
          <Photo name={item.image} sizes="(max-width: 700px) 100vw, 33vw" />
          <span className="tile-top">{item.categories[0]}{item.concept ? " · Concept" : ""}</span>
          <span className="tile-info"><strong>{item.title}</strong><small>{item.description}</small></span>
          <span className="tile-arrow"><Dot /></span>
        </motion.button>)}
      </motion.div>
    </div>
    <dialog ref={dialog} className="project-dialog" aria-label={project?.title || "Project details"} onClose={() => trigger.current?.focus({ preventScroll: true })} onClick={(event) => {
      if (event.target === event.currentTarget) dialog.current?.close();
    }}>
      <div className="dialog-content">
        <button type="button" className="close-dialog" aria-label="Close project details" onClick={() => dialog.current?.close()}><X size={20} /></button>
        {project && <>
          <div className="dialog-photo"><AnimatePresence mode="wait" initial={false}>
            <motion.div key={gallery[image]} className="dialog-frame" initial={reduced ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: .25 }}>
              <Photo name={gallery[image]} alt={image === 0 ? `${project.title} concept inspiration` : `Reference image ${image + 1} for ${project.title}`} sizes="(max-width: 760px) 90vw, 800px" />
            </motion.div>
          </AnimatePresence></div>
          <div className="dialog-copy">
            <div className="thumbs" aria-label="Project gallery">{gallery.map((item, index) => <button type="button" key={item} aria-label={`Show image ${index + 1}`} aria-pressed={image === index} onClick={() => setImage(index)}><Photo name={item} sizes="80px" /></button>)}</div>
            <Eyebrow>{project.concept ? "Design concept" : "Completed project"}{project.location ? ` · ${project.location}` : ""}</Eyebrow>
            <h2>{project.title}</h2><p>{project.description}</p>
            <ul>{project.services.map((service) => <li key={service}>{service}</li>)}</ul>
            <WhatsApp className="btn btn-forest" message={`Hello Escape Landscapes, I'd like to create something similar to ${project.title}.`} onFallback={() => dialog.current?.close()}>Create Something Similar<Dot /></WhatsApp>
          </div>
        </>}
      </div>
    </dialog>
  </section>;
}

export function Explorer({ onChoose }: { onChoose: (style: string) => void }) {
  const [selected, setSelected] = useState(0);
  const reduced = useReducedMotion();
  const style = styles[selected];
  return <section className="section explorer-section">
    <div className="shell">
      <div className="explorer">
        <div className="explorer-head" data-reveal><Eyebrow>Garden style explorer</Eyebrow><h2>Discover your <em>dream garden.</em></h2></div>
        <div className="explorer-grid">
          <div className="style-list" role="group" aria-label="Choose a garden style">{styles.map((item, index) => <button type="button" key={item.name} aria-pressed={index === selected} onClick={() => setSelected(index)} onPointerEnter={(event) => { if (event.pointerType === "mouse") setSelected(index); }}><span>0{index + 1}</span>{item.name}</button>)}</div>
          <div className="stage">
            <div className="stage-frame">
              <AnimatePresence initial={false}>
                <motion.div key={style.name} className="stage-img" initial={reduced ? false : { clipPath: "inset(0 0 100% 0)" }} animate={{ clipPath: "inset(0 0 0% 0)" }} exit={reduced ? undefined : { opacity: .99, transition: { duration: .8 } }} transition={{ duration: .7, ease: [.76, 0, .24, 1] }}>
                  <Photo name={style.image} alt={`${style.name} design inspiration`} sizes="(max-width: 900px) 90vw, 560px" />
                </motion.div>
              </AnimatePresence>
              <span className="stage-count">0{selected + 1} / 0{styles.length}</span>
            </div>
            <div className="stage-copy">
              <div aria-live="polite"><AnimatePresence mode="wait" initial={false}><motion.div key={style.name} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -10 }} transition={{ duration: .2 }}><h3>{style.name}</h3><p>{style.description}</p></motion.div></AnimatePresence></div>
              <a className="btn btn-gold" href="#contact" onClick={() => onChoose(style.name)}>Design My Garden<Dot /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

const formFields = [
  { key: "name", label: "Name", type: "text", autocomplete: "name", maxLength: 100 },
  { key: "phone", label: "Phone Number", type: "tel", autocomplete: "tel", maxLength: 30 },
  { key: "email", label: "Email", type: "email", autocomplete: "email", maxLength: 150 },
] as const;
const stepCount = questions.length + 1;
type ContactDetails = Record<(typeof formFields)[number]["key"] | "description", string>;

export function Quote({ gardenStyle, onClearStyle }: { gardenStyle: string; onClearStyle: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [details, setDetails] = useState<ContactDetails>({ name: "", phone: "", email: "", description: "" });
  const [errors, setErrors] = useState<Partial<ContactDetails>>({});
  const [choiceError, setChoiceError] = useState(false);
  const [summary, setSummary] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const reduced = useReducedMotion();
  const question = questions[step];
  const channel = whatsappHref("Hello Escape Landscapes, I'd like to ask about your landscaping services.");
  const summaryLink = summary ? whatsappHref(summary) : undefined;

  function goTo(next: number) {
    setStep(next); setChoiceError(false); setSummary(""); setCopyStatus("");
    form.current?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (question) {
      if (!answers[step]) { setChoiceError(true); form.current?.querySelector<HTMLInputElement>("input")?.focus(); return; }
      goTo(step + 1);
      return;
    }
    const invalid: Partial<ContactDetails> = {};
    if (!details.name.trim()) invalid.name = "Enter your name.";
    const digits = details.phone.replace(/\D/g, "");
    if (!/^\+?[\d ()-]+$/.test(details.phone.trim()) || digits.length < 7 || digits.length > 15) invalid.phone = "Enter a valid phone number.";
    if (details.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) invalid.email = "Enter a valid email address.";
    setErrors(invalid);
    if (Object.keys(invalid).length) { form.current?.querySelector<HTMLInputElement>(`[name="${Object.keys(invalid)[0]}"]`)?.focus(); return; }
    setSummary([
      "Hello Escape Landscapes, I'd like a quotation.",
      ...questions.map((item, index) => `${item.name}: ${answers[index]}`),
      ...(gardenStyle ? [`Garden style: ${gardenStyle}`] : []),
      `Name: ${details.name.trim()}`, `Phone: ${details.phone.trim()}`,
      ...(details.email.trim() ? [`Email: ${details.email.trim()}`] : []),
      ...(details.description.trim() ? [`Description: ${details.description.trim()}`] : []),
    ].join("\n"));
    form.current?.focus();
  }

  const reached = summary ? stepCount : step + 1;
  return <section className="section contact" id="contact">
    <div className="shell contact-grid">
      <div className="contact-intro" data-reveal>
        <Eyebrow>Get in touch</Eyebrow><h2>Let&apos;s bring your <em>vision to life.</em></h2>
        <div className="contact-arch" aria-hidden><Photo name="tropical" sizes="(max-width: 900px) 70vw, 380px" /></div>
        {(channel || phoneHref) && <div className="contact-actions">
          {channel && <WhatsApp className="btn btn-forest" message="Hello Escape Landscapes, I'd like to ask about your landscaping services."><MessageCircle size={17} /> Chat on WhatsApp</WhatsApp>}
          {phoneHref && <a className="btn btn-ghost" href={phoneHref}><Phone size={17} /> Call {phoneHref.slice(4)}</a>}
        </div>}
        {(!channel || !phoneHref) && <p className="contact-note">{!channel && !phoneHref ? "Direct contact details are not published yet." : "More contact options will appear here once confirmed."}</p>}
      </div>
      <form className="quote" ref={form} tabIndex={-1} aria-label="Project quotation" onSubmit={submit} noValidate data-reveal>
        <div className="quote-progress">
          <span>{summary ? "Your brief" : `Step ${step + 1} of ${stepCount}`}</span>
          <div className="segments" aria-hidden>{Array.from({ length: stepCount }, (_, index) => <i key={index} data-done={index < reached} />)}</div>
          <progress className="sr-only" aria-label="Quotation progress" value={reached} max={stepCount} />
        </div>
        {!summary && gardenStyle && <div className="style-tag">{gardenStyle}<button type="button" onClick={onClearStyle} aria-label="Remove garden style"><X size={14} /></button></div>}
        <motion.div key={summary ? "summary" : step} initial={reduced ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .28, ease: [.2, .8, .2, 1] }}>
          {summary ? <div className="quote-summary">
            <h3>Review your brief.</h3>
            <textarea aria-label="Prepared project brief" readOnly value={summary} rows={7} />
            <p>{summaryLink ? "Nothing has been sent yet. Open WhatsApp to review and send your message." : "WhatsApp is not configured. Copy your brief for later."}</p>
            <div className="summary-actions">
              {summaryLink && <a className="btn btn-forest" href={summaryLink} target="_blank" rel="noopener noreferrer">Open WhatsApp<Dot /></a>}
              <button type="button" className="btn btn-ghost" onClick={async () => {
                try { await navigator.clipboard.writeText(summary); setCopyStatus("Project brief copied."); }
                catch { setCopyStatus("Clipboard unavailable. Select and copy the brief above."); }
              }}>Copy brief</button>
            </div>
            <p role="status">{copyStatus}</p>
          </div> : question ? <fieldset aria-describedby={choiceError ? "choice-error" : undefined}>
            <legend>{question.prompt}</legend>
            {question.name === "Budget" && <p className="field-note">These ranges help us understand your project. They are not service prices.</p>}
            <div className="quote-options">{question.options.map((option) => <label key={option} className={answers[step] === option ? "quote-option chosen" : "quote-option"}><input type="radio" name={`step-${step}`} value={option} checked={answers[step] === option} onChange={() => { setAnswers((previous) => { const next = [...previous]; next[step] = option; return next; }); setChoiceError(false); }} /><span>{option}</span><i aria-hidden>{answers[step] === option && <Check size={14} strokeWidth={3} />}</i></label>)}</div>
            {choiceError && <p id="choice-error" className="field-error" role="alert">Select an option to continue.</p>}
          </fieldset> : <fieldset>
            <legend>How can we reach you?</legend>
            <div className="detail-grid">
              {formFields.map((field) => <label key={field.key} htmlFor={`quote-${field.key}`}>{field.label}{field.key === "email" ? " (optional)" : ""}
                <input id={`quote-${field.key}`} name={field.key} type={field.type} autoComplete={field.autocomplete} maxLength={field.maxLength} required={field.key !== "email"} value={details[field.key]} aria-invalid={Boolean(errors[field.key])} aria-describedby={errors[field.key] ? `${field.key}-error` : undefined} onChange={(event) => { setDetails({ ...details, [field.key]: event.target.value }); setErrors({ ...errors, [field.key]: undefined }); }} />
                {errors[field.key] && <span className="field-error" id={`${field.key}-error`} role="alert">{errors[field.key]}</span>}
              </label>)}
              <label htmlFor="quote-description">Project description (optional)<textarea id="quote-description" rows={3} maxLength={600} value={details.description} onChange={(event) => setDetails({ ...details, description: event.target.value })} /></label>
            </div>
          </fieldset>}
        </motion.div>
        <div className="quote-actions">
          {step > 0 && <button className="back-btn" type="button" onClick={() => goTo(summary ? step : step - 1)}><ArrowLeft size={16} /> {summary ? "Edit details" : "Back"}</button>}
          {!summary && <button className="btn btn-forest" type="submit">{question ? "Continue" : "Review brief"}<span className="dot" aria-hidden><ArrowRight size={17} /></span></button>}
        </div>
      </form>
    </div>
  </section>;
}
