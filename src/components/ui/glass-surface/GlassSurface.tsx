import type { HTMLAttributes, ReactNode } from "react";
import styles from "./glass-surface.module.css";

export type GlassSurfaceVariant = "standard" | "strong";

type GlassSurfaceProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  variant?: GlassSurfaceVariant;
};

export function GlassSurface({
  children,
  variant = "standard",
  className,
  ...props
}: GlassSurfaceProps) {
  const classes = [styles.surface, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
