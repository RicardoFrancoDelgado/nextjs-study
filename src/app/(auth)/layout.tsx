import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <h1 className="text-xl font-bold text-zinc-950">Logo do App</h1>
      <div>{children}</div>
    </div>
  );
}
