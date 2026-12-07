
import { FiMail, FiPhone, FiArrowUpRight } from "react-icons/fi";

const quickLinks = [
  "Home",
  "About",
  "Blog",
  "Archived",
  "Author",
  "Contact",
];

const categories = [
  "Lifestyle",
  "Technology",
  "Travel",
  "Business",
  "Economy",
  "Sports",
];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container-section">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

          {/* About */}
          <div>
            <h2 className="mb-6 text-xl font-bold text-white">
              About
            </h2>

            <NavBrand />

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing
              elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <a
                href="mailto:info@jstemplate.net"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FiMail className="h-4 w-4 shrink-0 text-blue-400" />
                <span>Email: info@jstemplate.net</span>
              </a>

              <a
                href="tel:880123456789"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <FiPhone className="h-4 w-4 shrink-0 text-blue-400" />
                <span>Phone: 880 123 456 789</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xl font-bold text-white">
              Quick Link
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="group flex w-fit items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                  >
                    <span>{link}</span>
                    <FiArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="mb-6 text-xl font-bold text-white">
              Category
            </h3>

            <ul className="space-y-4">
              {categories.map((category) => (
                <li key={category}>
                  <a
                    href="#"
                    className="group flex w-fit items-center gap-2 text-sm text-slate-400 transition hover:text-white"
                  >
                    <span>{category}</span>
                    <FiArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-3 text-xl font-bold text-white">
              Weekly Newsletter
            </h3>

            <p className="mb-6 text-sm leading-7 text-slate-400">
              Get blog articles and offers via email.
            </p>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 sm:p-5">
              <label
                htmlFor="newsletter-email"
                className="mb-3 block text-sm font-semibold text-white"
              >
                Label
              </label>

              <input
                id="newsletter-email"
                type="email"
                placeholder="Your Email"
                className="h-12 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
              />

              <p className="mt-2 text-xs text-slate-500">
                This is a caption text for hint.
              </p>

              <button
                type="button"
                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                Subscribe
                <FiArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 border-t border-slate-800" />

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          {/* Copyright */}
          <p className="text-sm text-slate-500">
            © JS Template 2023. All Rights Reserved.
          </p>

          {/* Legal Links */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {["Terms of Use", "Privacy Policy", "Cookie Policy"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm text-slate-400 transition hover:text-white"
                >
                  {item}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

// Brand Logo
const NavBrand = () => (
  <a href="/" className="inline-flex items-center gap-2.5">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-xl font-extrabold text-white">
      M
    </span>
    <span className="text-2xl font-extrabold tracking-tight text-white">
      Meta<span className="text-blue-500">Blog</span>
    </span>
  </a>
);

export default Footer;
