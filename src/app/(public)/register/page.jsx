"use client";

import AuthForm from "../../../components/AuthForm";
import NavbarSimple from "../../../components/NavbarSimple";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-sky-950 via-indigo-900 to-blue-800 text-white">
      <NavbarSimple />
      <div className="flex justify-center items-center flex-grow pt-32 px-4">
        <AuthForm type="register" />
      </div>
    </main>
  );
}
