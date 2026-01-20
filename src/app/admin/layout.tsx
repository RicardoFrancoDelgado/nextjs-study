import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      {children}
      <p>Painel de Administração</p>
    </div>
  );
}
