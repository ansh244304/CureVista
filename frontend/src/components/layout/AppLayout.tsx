// src/components/layout/AppLayout.tsx

import {
  Outlet,
} from "react-router-dom";

import Navbar from "./Navbar";

export default function AppLayout() {
  return (
    <div
      className="
        min-h-screen
        bg-slate-50
        text-slate-900
      "
    >

      {/* ================================= */}
      {/* NAVBAR */}
      {/* ================================= */}

      <Navbar />


      {/* ================================= */}
      {/* MAIN CONTENT */}
      {/* ================================= */}

      <main className="min-h-[calc(100vh-72px)]">

        <Outlet />

      </main>

    </div>
  );
}