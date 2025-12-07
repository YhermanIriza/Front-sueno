import type { ReactNode } from "react";
import NavbarSimple from "../../components/NavbarSimple";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <NavbarSimple />
      <main>{children}</main>
    </>
  );
}
