export function TopCard({ children }: { children: React.ReactNode }) {
  return <div className="col-span-4">{children}</div>;
}

export function LeftLarge({ children }: { children: React.ReactNode }) {
  return <div className="col-span-5">{children}</div>;
}

export function CenterLarge({ children }: { children: React.ReactNode }) {
  return <div className="col-span-4">{children}</div>;
}

export function RightSmall({ children }: { children: React.ReactNode }) {
  return <div className="col-span-3">{children}</div>;
}

export function BottomCard({ children }: { children: React.ReactNode }) {
  return <div className="col-span-4">{children}</div>;
}