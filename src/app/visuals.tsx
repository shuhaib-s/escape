import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { whatsappHref } from "./content";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function Photo({ name, alt = "", sizes = "(max-width: 700px) 100vw, 50vw", priority = false }: { name: string; alt?: string; sizes?: string; priority?: boolean }) {
  return <Image src={`${basePath}/images/${name}.webp`} fill alt={alt} sizes={sizes} priority={priority} />;
}

export function Dot() {
  return <span className="dot" aria-hidden><ArrowUpRight size={17} /></span>;
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow"><span aria-hidden />{children}</p>;
}

// Word-by-word markup so GSAP can scrub each word's opacity as the section scrolls.
export function Words({ text, className }: { text: string; className?: string }) {
  return <p className={className}>{text.split(" ").map((word, index) => <span className="word" key={index}>{word}{" "}</span>)}</p>;
}

export function WhatsApp({ message, children, className, onFallback }: { message: string; children: React.ReactNode; className?: string; onFallback?: () => void }) {
  const href = whatsappHref(message);
  return <a className={className} href={href || "#contact"} onClick={href ? undefined : onFallback} target={href ? "_blank" : undefined} rel={href ? "noopener noreferrer" : undefined}>{children}</a>;
}
