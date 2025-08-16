"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";
import { TbMenu3 } from "react-icons/tb";
import { IoNotificationsOutline } from "react-icons/io5";
import { BsGear } from "react-icons/bs";
import { ACCOUNTS, COLORS } from "@/constants/Data";

const Navbar = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Toggle dropdown
  const toggleDropdown = () => setIsDropdownOpen((prev) => !prev);

  // Handle dropdown clicks
  const handleItemClick = (action: string) => {
    setIsDropdownOpen(false);
    if (action === "signout") {
      router.push("/auth/login");
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sidebar toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => {
    const newState = !sidebarOpen;
    setSidebarOpen(newState);
    window.dispatchEvent(
      new CustomEvent("toggle-sidebar", { detail: { open: newState } })
    );
  };

  useEffect(() => {
    const handleToggle = (e: Event) => {
      const custom = e as CustomEvent;
      setSidebarOpen(custom.detail?.open);
    };
    window.addEventListener("sidebar-toggled", handleToggle);
    return () => window.removeEventListener("sidebar-toggled", handleToggle);
  }, []);

  return (
    <>
      {/* MOBILE / TABLET NAVBAR */}
      <div className="sticky top-0 w-full border-b border-[#EAECF0] bg-white p-4 md:p-6 lg:p-7 z-30 gap-4 xl:hidden flex flex-col shadow">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-black">
            Good Evening, <span>User</span>
          </h2>

          <div className="flex items-center justify-end md:justify-between gap-4">
            <IoNotificationsOutline className="size-6 cursor-pointer text-black" />
            <BsGear className="size-6 cursor-pointer text-black" />

            {/* Profile + Dropdown */}
            <div
              onClick={toggleDropdown}
              className="flex items-center justify-center gap-2 cursor-pointer"
            >
              <Image
                src="/Navbar/user.jpg"
                width={40}
                height={40}
                alt="Person"
                className="rounded-full object-cover w-10 h-10"
              />
              <div className="flex flex-col items-start">
                <span className="text-base text-black font-medium leading-snug">
                  Name
                </span>
              </div>
              <FaChevronDown
                className={`h-3 w-3 text-black transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </div>

            {/* Sidebar Toggle */}
            <TbMenu3
              className="block xl:hidden absolute md:relative top-4 right-4 md:top-0 md:right-0 text-black"
              size={30}
              onClick={toggleSidebar}
            />

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div className="absolute right-2 mt-28 w-36 bg-white border border-[var(--border)] rounded-lg shadow-lg z-20">
                <ul className="py-2">
                  <li
                    className="px-4 py-2 text-black hover:bg-gray-100 cursor-pointer text-center"
                    onClick={() => handleItemClick("signout")}
                  >
                    Sign Out
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* DESKTOP NAVBAR */}
      <div className="sticky top-0 border-b border-[var(--border)] h-fit w-full bg-white p-6 2xl:p-7 z-30 hidden xl:flex items-center justify-between shadow">
        <h2 className="text-2xl md:text-3xl font-semibold text-black">
          Good Evening, <span>User</span>
        </h2>

        <div className="flex items-center justify-between gap-4 2xl:gap-6">
          <IoNotificationsOutline className="size-6 cursor-pointer text-black" />
          <BsGear className="size-6 cursor-pointer text-black" />

          {/* Profile + Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <div
              className="flex items-center gap-2 2xl:gap-3 cursor-pointer"
              onClick={toggleDropdown}
            >
              <div className="w-8 h-8 border border-gray-300 text-white rounded-full flex items-center justify-center text-sm font-medium -ml-2"
                   style={{ backgroundColor: COLORS[0 % COLORS.length] }}>
                {ACCOUNTS[0].charAt(0).toUpperCase()}
              </div>

              <div className="flex flex-col items-start">
                <span className="text-base text-black font-medium leading-snug">
                  {ACCOUNTS[0]}
                </span>
              </div>
              <FaChevronDown
                className={`h-3 w-3 text-black transition-transform duration-200 ${
                  isDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </div>

            {/* Dropdown */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                <ul className="py-2">
                  <li
                    className="px-4 py-2 text-black hover:bg-gray-100 cursor-pointer"
                    onClick={() => handleItemClick("signout")}
                  >
                    Sign Out
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
