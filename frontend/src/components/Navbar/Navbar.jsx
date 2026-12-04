import { useId, useState } from "react";
import { createPortal } from "react-dom";
import { NavLink } from "react-router-dom";
import { IoIosSearch, IoMdClose } from "react-icons/io";
import { CiMenuFries } from "react-icons/ci";
import { FaDiscord, FaMoon, FaSun, FaWhatsapp } from "react-icons/fa";
import { TbBrandGithubFilled } from "react-icons/tb";

const defaultLinks = [
  { label: "Home", path: "/" },
  { label: "About us", path: "/about" },
  { label: "Blogs", path: "/blogs" },
  { label: "Contact", path: "/contact" },
];

const defaultSocialLinks = [
  { label: "Discord", href: "#", icon: FaDiscord },
  { label: "GitHub", href: "#", icon: TbBrandGithubFilled },
];

function SearchForm({
  onSearch,
  placeholder = "Search...",
  label = "Search",
  className = "",
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = formData.get("q");

    if (typeof query === "string") onSearch?.(query.trim());
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`relative w-full ${className}`}
    >
      <IoIosSearch
        aria-hidden="true"
        className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
      />
      <input
        type="search"
        name="q"
        aria-label={label}
        placeholder={placeholder}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 pl-11 text-sm font-medium text-slate-700 outline-none transition placeholder:font-normal placeholder:text-slate-400 hover:border-emerald-300 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:bg-slate-800"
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
  whatsappHref,
  whatsappLabel = "Chat on WhatsApp",
}) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark"),
  );
  const mobileMenuId = useId();

  const closeMobileMenu = () => setMobileSidebarOpen(false);
  const toggleDarkMode = () => {
    const nextTheme = !isDarkMode;
    setIsDarkMode(nextTheme);

    // Apply the theme directly in the user interaction.
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", nextTheme);
    }
  };

  const handleDrawerKeyDown = (event) => {
    if (event.key === "Escape") closeMobileMenu();
  };

  return (
    <>
      <header className="container-section sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/95 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95">
        <nav
          aria-label="Main navigation"
          className="relative flex min-h-[72px] items-center justify-between gap-4"
        >
          {/* Brand */}
          <NavLink
            to="/"
            aria-label="Go to homepage"
            className="flex min-w-0 shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4 dark:focus-visible:ring-offset-slate-950"
          >
            <img
              src="/logo.png"
              alt="Company logo"
              className="h-10 w-auto max-w-[160px] object-contain"
            />
          </NavLink>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(({ label, path, href }) => (
              <li key={label}>
                <NavLink
                  to={path ?? href ?? "/"}
                  end={(path ?? href) === "/"}
                  className={({ isActive }) =>
                    `inline-flex min-h-10 items-center rounded-xl px-3.5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      isActive
                        ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-300"
                        : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-800 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-emerald-300"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Desktop actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <SearchForm
              onSearch={onSearch}
              placeholder={searchPlaceholder}
              label={searchLabel}
              className="hidden w-44 xl:block"
            />
            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={
                isDarkMode ? "Switch to light mode" : "Switch to dark mode"
              }
              aria-pressed={isDarkMode}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-emerald-500/40 dark:hover:bg-slate-800 dark:hover:text-emerald-300"
            >
              {isDarkMode ? (
                <FaSun aria-hidden="true" className="h-[18px] w-[18px]" />
              ) : (
                <FaMoon aria-hidden="true" className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>

          {/* Mobile and tablet menu trigger */}
          <button
            type="button"
            aria-label={mobileSidebarOpen ? "Close navigation menu" : menuLabel}
            aria-expanded={mobileSidebarOpen}
            aria-controls={mobileMenuId}
            onClick={() => setMobileSidebarOpen((open) => !open)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileSidebarOpen ? (
              <IoMdClose aria-hidden="true" className="h-6 w-6" />
            ) : (
              <CiMenuFries aria-hidden="true" className="h-6 w-6" />
            )}
          </button>
        </nav>
      </header>

      {/* Portal keeps the mobile/tablet drawer outside header stacking contexts. */}
      {typeof document !== "undefined" &&
        createPortal(
          <>
            <button
              type="button"
              aria-label="Close navigation menu"
              aria-hidden={!mobileSidebarOpen}
              tabIndex={mobileSidebarOpen ? 0 : -1}
              onClick={closeMobileMenu}
              onKeyDown={handleDrawerKeyDown}
              className={`fixed inset-0 z-[9998] touch-none bg-slate-950/55 backdrop-blur-[3px] transition-opacity duration-300 lg:hidden ${
                mobileSidebarOpen
                  ? "visible opacity-100"
                  : "invisible pointer-events-none opacity-0"
              }`}
            />

            <aside
              id={mobileMenuId}
              role="dialog"
              aria-modal="true"
              aria-hidden={!mobileSidebarOpen}
              aria-label="Mobile and tablet navigation"
              onKeyDown={handleDrawerKeyDown}
              className={`fixed inset-y-0 right-0 z-[9999] flex h-[100dvh] w-[min(90vw,480px)] flex-col border-l border-slate-200 bg-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] shadow-2xl shadow-slate-950/20 transition-transform duration-300 ease-out dark:border-slate-800 dark:bg-slate-950 lg:hidden ${
                mobileSidebarOpen
                  ? "visible translate-x-0"
                  : "invisible translate-x-full"
              }`}
            >
              {/* Drawer heading */}
              <div className="flex min-h-[76px] shrink-0 items-center justify-between border-b border-slate-200 px-5 sm:px-7 dark:border-slate-800">
                <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label="Close navigation menu"
                  tabIndex={mobileSidebarOpen ? 0 : -1}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:bg-emerald-500/20"
                >
                  <IoMdClose aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>

              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-8">
                <SearchForm
                  onSearch={onSearch}
                  placeholder={searchPlaceholder}
                  label={searchLabel}
                />

                <div className="mb-4 mt-7 flex items-center justify-between px-1">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Explore
                  </p>
                  <span className="text-[11px] font-medium text-slate-400">
                    {links.length} links
                  </span>
                </div>

                {/* One full-width navigation block per row on phones and tablets. */}
                <ul className="flex flex-col gap-3">
                  {links.map(
                    ({
                      label,
                      path,
                      href,
                      icon: LinkIcon,
                      iconClassName = "",
                      badge,
                    }) => (
                      <li key={label} className="w-full">
                        <NavLink
                          to={path ?? href ?? "/"}
                          end={(path ?? href) === "/"}
                          onClick={closeMobileMenu}
                          tabIndex={mobileSidebarOpen ? 0 : -1}
                          className={({ isActive }) =>
                            `group flex min-h-[76px] w-full items-center justify-start gap-4 rounded-[20px] border px-4 py-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950 sm:min-h-[82px] sm:px-5 ${
                              isActive
                                ? "border-emerald-950 bg-emerald-950 text-white shadow-lg shadow-emerald-950/15 dark:border-emerald-800 dark:bg-emerald-900"
                                : "border-slate-100 bg-white text-slate-700 hover:border-emerald-100 hover:bg-emerald-50/60 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-emerald-800/60 dark:hover:bg-slate-800"
                            }`
                          }
                        >
                          {({ isActive }) => (
                            <>
                              <span
                                className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[17px] transition-colors ${
                                  isActive
                                    ? "bg-lime-400 text-emerald-950"
                                    : "bg-lime-100 text-emerald-800 group-hover:bg-lime-200 dark:bg-lime-400/10 dark:text-lime-300 dark:group-hover:bg-lime-400/20"
                                } ${iconClassName}`}
                              >
                                {LinkIcon ? (
                                  <LinkIcon
                                    aria-hidden="true"
                                    className="h-6 w-6 shrink-0"
                                  />
                                ) : (
                                  <span className="text-xl font-extrabold leading-none">
                                    {label.slice(0, 1)}
                                  </span>
                                )}
                              </span>

                              <span className="min-w-0 flex-1 truncate text-[17px] font-bold tracking-tight sm:text-lg">
                                {label}
                              </span>

                              {badge && (
                                <span className="ml-auto shrink-0 rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-extrabold leading-none text-white">
                                  {badge}
                                </span>
                              )}
                            </>
                          )}
                        </NavLink>
                      </li>
                    ),
                  )}
                </ul>

                {whatsappHref && (
                  <div className="mt-8 rounded-[22px] border border-lime-200 bg-lime-50/80 p-4 dark:border-lime-500/20 dark:bg-lime-500/5 sm:p-5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      onClick={closeMobileMenu}
                      className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-full bg-lime-400 px-5 py-3 text-center text-base font-extrabold text-emerald-950 shadow-sm transition hover:bg-lime-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lime-400/30"
                    >
                      <FaWhatsapp
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0"
                      />
                      <span>{whatsappLabel}</span>
                    </a>
                  </div>
                )}

                {socialLinks.length > 0 && (
                  <div className="mt-8 border-t border-slate-200 pt-5 dark:border-slate-800">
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
                          target={
                            href?.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            href?.startsWith("http") ? "noreferrer" : undefined
                          }
                          className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-slate-600 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                          {SocialIcon && (
                            <SocialIcon
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0"
                            />
                          )}
                          {label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </aside>
          </>,
          document.body,
        )}
    </>
  );
}
