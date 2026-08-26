import type { MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The single content grid every section aligns to:
 * same max-width, same horizontal padding, same centered axis.
 */
export function Container({
  children,
  className,
  onClick,
}: {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLDivElement>;
}) {
  return (
    <div
      className={cn("mx-auto w-full max-w-page px-6 lg:px-12", className)}
      onClick={onClick}
    >
      {children}
    </div>
  );
}

/**
 * Shared section header pattern: display title left, optional mono
 * annotation baseline-aligned right, fixed gap to the content below.
 */
export function SectionIntro({
  title,
  note,
  children,
  inverted = false,
  noteClassName,
}: {
  title: string;
  note?: string;
  children?: ReactNode;
  /** For sections on color fields */
  inverted?: boolean;
  /** Overrides the note color, e.g. ink/70 on the gold field for contrast */
  noteClassName?: string;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2
          className={cn(
            "font-display text-hsec font-bold tracking-tight text-balance",
            inverted && "text-paper",
          )}
        >
          {title}
        </h2>
        {note ? (
          <p
            className={cn(
              "pb-1 font-mono text-meta uppercase",
              noteClassName ?? (inverted ? "text-paper/60" : "text-ink/60"),
            )}
          >
            {note}
          </p>
        ) : null}
      </div>
      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
