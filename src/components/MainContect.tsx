import { type ReactNode } from "react";

interface MainContentProps {
  children: ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
  return <div className="bg-amber-50 p-5 m-3">{children}</div>;
}
