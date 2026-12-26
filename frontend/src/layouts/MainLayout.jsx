import { Outlet } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import LeftSidebar from "../components/layout/LeftSidebar";
import RightSidebar from "../components/layout/RightSidebar";
import MobileBottomNav from "../components/layout/MobileBottomNav";

export default function MainLayout() {
  return (
    <div className="relative min-h-screen bg-[#090d16] text-slate-50">
      {/* Subtle architectural top radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(99,102,241,0.12),transparent_70%)]"
      />

      <Navbar />

      <main className="relative z-10 mx-auto flex max-w-[1440px] items-start gap-6 px-4 pt-20 pb-24 sm:px-6 lg:gap-7 lg:px-8 xl:pt-24 xl:pb-12">
        <LeftSidebar />

        <section className="min-w-0 flex-1">
          <Outlet />
        </section>

        <RightSidebar />
      </main>

      <MobileBottomNav />
    </div>
  );
}
