import type { ReactNode } from "react";
import { themeStyle } from "@/lib/themes";

// Applies a book's theme palette to everything inside by overriding the color
// CSS variables (Tailwind color utilities resolve them via the cascade).
export default function ThemedSurface({
  themeId,
  className = "",
  children,
}: {
  themeId: string | null | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div style={themeStyle(themeId)} className={className}>
      {children}
    </div>
  );
}
