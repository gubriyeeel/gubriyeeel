import type { Project as ProjectType, ProjectStatus } from "@/lib/projects";
import Image from "next/image";
import Link from "next/link";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { cn } from "@/lib/utils";

const statusDot: Record<ProjectStatus, string> = {
  Live: "bg-emerald-400",
  Prototype: "bg-amber-400",
  "In development": "bg-sky-400",
  Completed: "bg-zinc-400",
};

export function StatusChip({ status }: { status: ProjectStatus }) {
  return (
    <span className="chip">
      <span
        aria-hidden
        className={cn("size-1.5 rounded-full", statusDot[status])}
      />
      {status}
    </span>
  );
}

/**
 * The visual half of a case study. A screenshot when there is one, otherwise
 * the project's name as a wordmark on its tint.
 */
export function ProjectCover({
  project,
  priority = false,
  className,
  children,
}: {
  project: ProjectType;
  priority?: boolean;
  className?: string;
  /** Overlaid on the cover. Replaces the wordmark, which would repeat the name. */
  children?: React.ReactNode;
}) {
  const { accent, image, name } = project;

  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-[calc(var(--radius)-0.5rem)] border border-white/[0.06] bg-background",
        className,
      )}
      style={{
        backgroundImage: `radial-gradient(120% 90% at 0% 0%, ${accent}33, transparent 60%), radial-gradient(80% 80% at 100% 100%, ${accent}1a, transparent 70%)`,
      }}
    >
      {/* faint grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      {image ? (
        <Image
          src={image}
          alt={`${name} screenshot`}
          width={1440}
          height={900}
          priority={priority}
          sizes="(min-width: 768px) 700px, 100vw"
          className="tilt absolute left-[8%] top-[12%] w-[92%] rounded-tl-xl border-l border-t border-white/10 shadow-[0_20px_60px_-15px_rgb(0_0_0/0.8)]"
        />
      ) : children ? null : (
        <div className="absolute inset-0 grid place-items-center p-6">
          <p
            aria-hidden
            className="text-4xl font-semibold tracking-[-0.04em] opacity-90 transition-transform duration-700 ease-spring group-hover:scale-[1.03] sm:text-5xl"
            style={{ color: accent }}
          >
            {name}
          </p>
        </div>
      )}

      {children}
    </div>
  );
}

type ProjectProps = {
  project: ProjectType;
  index?: number;
  priority?: boolean;
  className?: string;
};

export default function Project({
  project,
  index = 0,
  priority,
  className,
}: ProjectProps) {
  const { slug, name, tagline } = project;

  return (
    <Link
      href={`/projects/${slug}`}
      className={cn(
        "spotlight pressable group block w-full rounded-[var(--radius)]",
        className,
      )}
      style={{ "--i": index } as React.CSSProperties}
    >
      <ProjectCover
        project={project}
        priority={priority}
        className="aspect-[4/3] rounded-[var(--radius)] group-hover:border-white/[0.14] sm:aspect-[16/10]"
      >
        {/* Fade keeps the text readable over any screenshot. */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black via-black/85 to-transparent p-5 pt-24 sm:p-6 sm:pt-32">
          <div className="min-w-0">
            <p className="text-xl font-semibold tracking-tight text-white">
              {name}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-white/75">
              {tagline}
            </p>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors group-hover:bg-white/20">
            <ArrowTopRightIcon className="size-4 transition-transform duration-500 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </ProjectCover>
    </Link>
  );
}
