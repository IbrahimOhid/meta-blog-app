import {  useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { IoIosSearch, IoMdClose } from "react-icons/io";
import { CiMenuFries } from "react-icons/ci";
import { FaMoon, FaSun } from "react-icons/fa";
import { ThemeContext } from "../../context/ThemeContext";
import BlogProvider, { BlogContext } from "../../context/BlogContext";

const defaultLinks = [
  { label: "Home", path: "/" },
  { label: "Blogs", path: "/blogs" },
  { label: "About us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function SearchForm({ placeholder = "Search..." }) {
  const { searchTerm, setSearchTerm } = useContext(BlogContext);
  const [inputValue, setInputValue]  = useState("")
  const handleInputSearch = (e)=>{
    setInputValue(e.target.value)
    setSearchTerm(inputValue)
  }
  console.log(inputValue)
  return (
    <div className="relative w-full">
      <IoIosSearch className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <input
        type="search"
        onChange={handleInputSearch}
        placeholder={placeholder}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 pl-11 text-sm outline-none transition"
      />
    </div>
  );
}



export default function Navbar() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const {darkMode, setDarkMode} = useContext(ThemeContext)
  



  const closeMobileMenu = () => setMobileSidebarOpen(false);

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-xl">
        <nav className="container-section flex  items-center justify-between gap-3">
          {/* Logo */}
          <NavLink to="/" className="shrink-0">
            <img
              src="/logo.png"
              alt="Company logo"
              className="h-10 w-auto max-w-[160px] object-contain"
            />
          </NavLink>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {defaultLinks.map(({ label, path }) => (
              <li key={label}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  className="inline-flex min-h-10 items-center rounded-xl px-3.5 text-sm font-semibold transition hover:text-blue-500 hover:underline"
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <div className="w-44 xl:w-52">
              <SearchForm placeholder="Search..." />
            </div>

            {/* Desktop Dark Mode */}
            <div
              className={`flex h-8 w-14 items-center rounded-full bg-[#E8E8EA] p-1 transition-colors duration-300 ${
                darkMode ? "justify-end" : "justify-start"
              }`}
            >
              <button
                type="button"
                onClick={() => setDarkMode((darkMode) => !darkMode)}
                aria-label="Toggle dark mode"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md cursor-pointer"
              >
                {darkMode ? (
                  <FaMoon className="text-gray-500" />
                ) : (
                  <FaSun className="text-yellow-500" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Actions */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Mobile & Tablet Dark Mode */}
            <div
              className={`flex h-8 w-14 items-center rounded-full bg-[#E8E8EA] p-1 transition-colors duration-300 ${
                darkMode ? "justify-end" : "justify-start"
              }`}
            >
              <button
                type="button"
                onClick={() => setDarkMode((darkMode) => !darkMode)}
                aria-label="Toggle dark mode"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-md cursor-pointer"
              >
                {darkMode ? (
                  <FaMoon className="text-gray-500" />
                ) : (
                  <FaSun className="text-yellow-500" />
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700"
            >
              {mobileSidebarOpen ? (
                <IoMdClose className="h-6 w-6" />
              ) : (
                <CiMenuFries className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile & Tablet Overlay */}
      <div
        onClick={closeMobileMenu}
        className={`fixed inset-0 z-[998] bg-slate-950/55 backdrop-blur-[3px] transition-opacity duration-300 lg:hidden ${
          mobileSidebarOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile & Tablet Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-[999] flex h-[100dvh] w-[min(90vw,420px)] flex-col border-l border-slate-200 bg-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileSidebarOpen
            ? "visible translate-x-0"
            : "invisible translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex min-h-[76px] items-center justify-between border-b border-slate-200 px-5 sm:px-7">
          <span className="text-lg font-bold text-slate-900">Navigation</span>

          <button
            type="button"
            onClick={closeMobileMenu}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-800"
          >
            <IoMdClose className="h-6 w-6" />
          </button>
        </div>

        {/* Sidebar Content */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7 sm:py-8">
          {/* Search */}
          <SearchForm placeholder="Search..." />

          {/* Navigation Links */}
          <ul className="flex flex-col gap-3">
            {defaultLinks.map(({ label, path }) => (
              <li key={label}>
                <NavLink
                  to={path}
                  end={path === "/"}
                  onClick={closeMobileMenu}
                  className=" min-h-[76px] w-full   rounded-[20px] flex items-center justify-center  transition sm:min-h-[82px] sm:px-5"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[17px] ${
                          isActive ? " text-blue-500" : " text-gray-500"
                        }`}
                      ></span>

                      <span className="min-w-0 flex-1 truncate text-[17px] font-bold sm:text-lg">
                        {label}
                      </span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
