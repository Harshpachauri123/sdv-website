import type { ReactNode } from "react";

export default function PackagesLayout({ children }: { children: ReactNode }) {
  return <div className="packages-route-content">{children}</div>;
}
