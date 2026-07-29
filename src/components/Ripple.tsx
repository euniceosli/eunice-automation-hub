import { useCallback, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: (e: MouseEvent<HTMLElement>) => void;
};

/** Adds a magenta ripple on click to any wrapped surface. */
export function Ripple({ children, className, onClick }: Props) {
  const handle = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const host = e.currentTarget;
      const rect = host.getBoundingClientRect();
      const dot = document.createElement("span");
      const size = Math.max(rect.width, rect.height) * 0.5;
      dot.className =
        "ripple-dot pointer-events-none absolute rounded-full bg-primary/40";
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${e.clientX - rect.left - size / 2}px`;
      dot.style.top = `${e.clientY - rect.top - size / 2}px`;
      host.appendChild(dot);
      window.setTimeout(() => dot.remove(), 620);
      onClick?.(e);
    },
    [onClick],
  );

  return (
    <div
      onClick={handle}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
    </div>
  );
}
