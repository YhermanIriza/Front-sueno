import NavbarSimple from "../../components/NavbarSimple";

export default function PublicLayout({ children }) {
  return (
    <>
      <NavbarSimple />
      <main>{children}</main>
    </>
  );
}
