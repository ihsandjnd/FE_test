"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiFileText, FiChevronDown } from "react-icons/fi";
import { FaGear } from "react-icons/fa6";
import { useState } from "react";

export default function Layout({ children }) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);
  const [openUserMenu, setOpenUserMenu] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r flex flex-col">
        <div className="p-4 font-bold text-lg border-b"><p className="text-gray-800">App Logo</p></div>
        <nav className="flex-1 p-2 space-y-1">
          <Link
            href="/dashboard"
            className={`flex items-center gap-2 p-2 rounded hover:bg-gray-200 ${pathname.startsWith("/dashboard") && "bg-gray-200 font-semibold"
              }`}
          >
            <FiHome className="text-gray-800" /> <p className="text-gray-800">Dashboard</p>

          </Link>

          {/* Dropdown menu Laporan */}
          <div>
            <button
              onClick={() => setOpenMenu(!openMenu)}
              className={`w-full flex items-center justify-between p-2 rounded hover:bg-gray-200 ${pathname.startsWith("/laporan") && "bg-gray-200 font-semibold"
                }`}
            >
              <span className="flex items-center gap-2">
                <FiFileText className="text-gray-800" /> <p className="text-gray-800">Laporan Lalin</p>
              </span>
              <FiChevronDown
                className={`transition-transform ${openMenu ? "rotate-180" : ""
                  }`}
              />
            </button>
            {openMenu && (
              <div className="ml-8 mt-1 space-y-1">
                <Link
                  href="/laporan/per-hari"
                  className={`block p-2 rounded hover:bg-gray-200 ${pathname === "/laporan/per-hari" &&
                    "bg-gray-200 font-semibold"
                    }`}
                >
                  <p className="text-gray-800">Laporan Per Hari</p>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/master-gerbang"
            className={`flex items-center gap-2 p-2 rounded hover:bg-gray-200 ${pathname.startsWith("/master-gerbang") &&
              "bg-gray-200 font-semibold"
              }`}
          >
            <FaGear className="text-gray-800" /> <p className="text-gray-800">Master Gerbang</p>
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="h-14 bg-white border-b flex justify-end items-center px-4 gap-4">
          <div className="relative">
            <button
              onClick={() => setOpenUserMenu(!openUserMenu)}
              className="p-2 rounded-full hover:bg-gray-100 focus:outline-none"
            >
              <span className="sr-only">User</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5.121 17.804A13.937 13.937 0 0112 15c2.21 0 4.278.573 6.121 1.573M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {openUserMenu && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-50">
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <span className="sr-only">Settings</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.75 3a1.5 1.5 0 013 0v.75h1.5a1.5 1.5 0 010 3H12.75v1.5a1.5 1.5 0 01-3 0V6.75H8.25a1.5 1.5 0 010-3H9.75V3z"
              />
            </svg>
          </button>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
