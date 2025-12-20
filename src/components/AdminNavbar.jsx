import { Bell, HelpCircle, Menu } from "lucide-react";

export default function AdminNavbar() {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button className="md:hidden">
          <Menu />
        </button>

        <input
          type="text"
          placeholder="Search anything..."
          className="hidden sm:block input input-sm input-bordered w-64"
        />
      </div>

      <div className="flex items-center gap-4">
        <Bell className="cursor-pointer text-slate-500" />
        <HelpCircle className="cursor-pointer text-slate-500" />
      </div>
    </header>
  );
}
