import { useId, useState } from "react";
import { IoIosArrowDown, IoIosSearch, IoMdClose } from "react-icons/io";
import { CiMenuFries } from "react-icons/ci";

import { FaDiscord } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";
import { NavLink } from "react-router-dom";
import { FaMoon, FaSun } from "react-icons/fa";



const defaultLinks = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "About us",
    path: "about",
   
  },
  {
    label: "Blogs",
    path: "blogs",
  },
  {
    label: "Contact",
    path: "contact",
  },
];

const defaultSocialLinks = [
  { label: "Discord", href: "#", icon: FaDiscord },
  { label: "GitHub", href: "#", icon: TbBrandGithubFilled },
];



function HighlightList({ highlights: items = [], className = "" }) {
  if (!items.length) return null;

  return (
    <ul className={className}>
      {items.map(({ label, icon: HighlightIcon, iconClassName = "" }) => (
        <li
          key={label}
          className="flex min-w-0 items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconClassName}`}
          >
            <HighlightIcon aria-hidden="true" className="h-5 w-5" />
          </span>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}


function SearchForm({ onSearch, placeholder, label, mobile = false }) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get("q");
    onSearch?.(typeof query === "string" ? query.trim() : "");
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`relative ${mobile ? "w-full" : "hidden w-48 xl:block"}`}
    >
      <IoIosSearch
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400"
      />
      <input
        type="search"
        name="q"
        aria-label={label}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/80 pl-10 pr-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800"
      />
    </form>
  );
}


export default function Navbar({
  
  links = defaultLinks,
  socialLinks = defaultSocialLinks,
  onSearch,
  searchPlaceholder = "Search...",
  searchLabel = "Search",
  menuLabel = "Open navigation menu",

}) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [openSection, setOpenSection] = useState(null);
  const mobileMenuId = useId();

  const closeMobileMenu = () => {
    setMobileSidebarOpen(false);
    setOpenSection(null);
  };

  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleDarkMode = ()=>{ setIsDarkMode(!isDarkMode)}

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl container-section`}
    >
      <nav
        aria-label="Main navigation"
        className="relative flex items-center justify-between gap-4 "
      >
        {/* Brand */}
        <NavLink
          to={"/"}
          aria-label="Go to homepage"
          className="flex min-w-0 shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 "
        >
          <img
            src="/logo.png"
            alt="Company logo"
            className="h-10 w-auto max-w-[150px] object-contain"
          />
        </NavLink>

        {/* Desktop navigation — tablet and mobile use the drawer below. */}
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map(({ label, path }) => (
            <li key={label} className="group relative">
              <NavLink
                to={path}
                className="inline-flex min-h-10 items-center gap-1 rounded-xl px-3.5 text-sm font-semibold  transition-colors duration-200 hover:text-secondary"
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative">
            <input
              className="appearance-none border-2 pl-10 border-gray-300 hover:border-gray-400 transition-colors  w-full py-2 px-3 text-gray-800 leading-tight focus:outline-none focus:ring-purple-600 focus:border-purple-600 focus:shadow-outline rounded-full"
              id="username"
              type="text"
              placeholder="Search..."
            />
            <div className="absolute right-0 inset-y-0 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="-ml-1 mr-3 h-5 w-5 text-gray-400 hover:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <div className="absolute left-0 inset-y-0 flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 ml-3 text-gray-400 hover:text-gray-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
          <div>
            <button onClick={toggleDarkMode} class="h-6 w-6 rounded-lg text-center bg-slate-200 mx-auto ">
              {isDarkMode ? (
                <FaMoon className="text-slate-900" />
              ) : (
                <FaSun className="text-yellow-400" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile/tablet menu trigger */}
        <button
          type="button"
          aria-label={mobileSidebarOpen ? "Close navigation menu" : menuLabel}
          aria-expanded={mobileSidebarOpen}
          aria-controls={mobileMenuId}
          onClick={() => setMobileSidebarOpen((open) => !open)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {mobileSidebarOpen ? (
            <IoMdClose aria-hidden="true" className="h-6 w-6" />
          ) : (
            <CiMenuFries aria-hidden="true" className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile/tablet overlay */}
      {mobileSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-[55] cursor-default bg-slate-950/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Mobile/tablet drawer */}
      <aside
        id={mobileMenuId}
        aria-label="Mobile navigation"
        aria-hidden={!mobileSidebarOpen}
        className={`fixed inset-y-0 right-0 z-[60] flex w-[min(88vw,390px)] flex-col border-l border-slate-200 bg-white shadow-2xl shadow-slate-950/20 transition-transform duration-300 ease-out lg:hidden dark:border-slate-800 dark:bg-slate-950 ${
          mobileSidebarOpen
            ? "visible translate-x-0"
            : "invisible translate-x-full"
        }`}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
          <span className="text-base font-bold tracking-tight text-slate-900 dark:text-white">
            Navigation
          </span>
          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <IoMdClose aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain p-5">
          <SearchForm
            mobile
            onSearch={onSearch}
            placeholder={searchPlaceholder}
            label={searchLabel}
          />

          <p className="mb-3 mt-6 px-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
            Explore
          </p>

          {/* Two-column grid keeps menu tiles balanced on phones and tablets. */}
          <ul className="grid grid-cols-2 items-start gap-3">
            {links.map(
              ({
                label,
                href,
                dropdown,
                icon: LinkIcon,
                iconClassName = "",
              }) => {
                const isOpen = openSection === label;
                const sectionId = `${mobileMenuId}-${label
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`;

                return (
                  <li
                    key={label}
                    className={`min-w-0 ${isOpen ? "col-span-2" : "col-span-1"}`}
                  >
                    {dropdown ? (
                      <div
                        className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                          isOpen
                            ? "border-blue-200 bg-blue-50/60 dark:border-blue-500/30 dark:bg-blue-500/10"
                            : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                        }`}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={sectionId}
                          onClick={() => setOpenSection(isOpen ? null : label)}
                          className="flex min-h-[108px] w-full flex-col items-center justify-center gap-2 px-3 py-4 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500"
                        >
                          <span
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconClassName}`}
                          >
                            {LinkIcon ? (
                              <LinkIcon
                                aria-hidden="true"
                                className="h-[22px] w-[22px]"
                              />
                            ) : (
                              <span className="text-lg font-bold">
                                {label.slice(0, 1)}
                              </span>
                            )}
                          </span>
                          <span className="flex w-full items-center justify-center gap-1 text-sm font-semibold text-slate-700 dark:text-slate-100">
                            <span className="truncate">{label}</span>
                            <IoIosArrowDown
                              aria-hidden="true"
                              className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </span>
                        </button>
                      </div>
                    ) : (
                      <a
                        href={href}
                        onClick={closeMobileMenu}
                        className="flex min-h-[108px] flex-col items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-4 text-center transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/30 dark:hover:bg-slate-800"
                      >
                        <span
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconClassName}`}
                        >
                          {LinkIcon ? (
                            <LinkIcon
                              aria-hidden="true"
                              className="h-[22px] w-[22px]"
                            />
                          ) : (
                            <span className="text-lg font-bold">
                              {label.slice(0, 1)}
                            </span>
                          )}
                        </span>
                        <span className="max-w-full truncate text-sm font-semibold text-slate-700 dark:text-slate-100">
                          {label}
                        </span>
                      </a>
                    )}
                  </li>
                );
              },
            )}
          </ul>

          {socialLinks.length > 0 && (
            <div className="mt-7 border-t border-slate-200 pt-5 dark:border-slate-800">
              <p className="mb-3 px-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                Connect with us
              </p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map(({ label, href, icon: SocialIcon }) => (
                  <a
                    key={label}
                    href={href}
                    onClick={closeMobileMenu}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <SocialIcon aria-hidden="true" className="h-4 w-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </header>
  );
}
