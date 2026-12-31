export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-full"
      style={{ animation: "page-enter 0.45s cubic-bezier(0.22, 1, 0.36, 1) both" }}
    >
      {children}
    </div>
  );
}

