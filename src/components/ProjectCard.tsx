import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/projects";

type Props = Project & { index?: number };

const DesktopMockup = ({ src, alt, url }: { src: string; alt: string; url: string }) => (
  <div className="project-mockup project-mockup-desktop">
    <div className="project-mockup-chrome">
      <span className="project-mockup-dots" aria-hidden>
        <i />
        <i />
        <i />
      </span>
      <span className="project-mockup-url">{url}</span>
    </div>
    <div className="project-mockup-screen">
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  </div>
);

const PhoneMockup = ({ src, alt }: { src: string; alt: string }) => (
  <div className="project-mockup project-mockup-phone">
    <div className="project-mockup-phone-bezel">
      <span className="project-mockup-notch" aria-hidden />
      <div className="project-mockup-screen">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
    </div>
  </div>
);

export const ProjectCard = ({
  title,
  description,
  link,
  tags,
  index,
  preview,
  mockup = "desktop",
}: Props) => {
  const href = `https://${link}`;
  const num = typeof index === "number" ? String(index + 1).padStart(2, "0") : null;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 380, damping: 28 }}
      className="project-card group relative flex h-full flex-col overflow-hidden"
    >
      <div className="project-card-glow" aria-hidden />

      {preview && (
        <div className="project-card-media">
          {mockup === "phone" ? (
            <PhoneMockup src={preview} alt={`${title} app preview`} />
          ) : (
            <DesktopMockup src={preview} alt={`${title} site preview`} url={link} />
          )}
        </div>
      )}

      <div className="relative z-10 flex flex-1 flex-col justify-between p-7 md:p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="text-[10px] uppercase tracking-[0.2em] text-pink-600 font-mono font-semibold">
            {tags.slice(0, 4).join(" · ")}
          </div>
          {num && (
            <span className="font-mono text-xs text-pink-300 tabular-nums group-hover:text-pink-600 transition-colors">
              {num}
            </span>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-2xl md:text-3xl font-serif italic text-pink-950 mb-3 leading-[1.1] tracking-tight group-hover:text-pink-600 transition-colors">
            {title}
          </h3>
          <p className="text-pink-700/90 text-sm md:text-[15px] leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        <div className="flex justify-between items-center mt-8 pt-5 border-t border-pink-100/80">
          <span className="text-[11px] font-mono text-pink-500 tracking-tight truncate max-w-[70%] group-hover:text-pink-600 transition-colors">
            {link}
          </span>
          <span className="w-11 h-11 rounded-md bg-pink-950 text-white flex items-center justify-center group-hover:bg-pink-600 transition-colors shrink-0">
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </motion.a>
  );
};
