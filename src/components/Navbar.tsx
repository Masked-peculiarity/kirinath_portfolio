
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Contact", "contact"],
] as const;

function ThemeButton({ dark, toggle }: { dark: boolean; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-md border-2 border-[#171717] bg-card p-0.5 transition-transform hover:scale-110 active:scale-95"
    >
      <img
        src={dark ? "/images/logomonkeywhite.png" : "/images/logomonkey01.png"}
        alt=""
        className="h-full w-full object-contain"
        
      />
    </button>
  );
}

export default function Navbar({
  dark,
  toggle,
}: {
  dark: boolean;
  toggle: () => void;
}) {
  const [open, setOpen] = useState(false);

  // Close mobile menu on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto max-w-6xl rounded-xl border-[3px] border-ink bg-sun px-5 py-3 text-[#171717] shadow-[4px_4px_0_var(--ink)]">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <a
            href="#hero"
            className="font-heading text-lg font-bold"
            onClick={() => setOpen(false)}
          >
            Kirinath K
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-6 font-heading font-medium md:flex">
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="hover:underline decoration-2 underline-offset-4"
                >
                  {label}
                </a>
              </li>
            ))}

            <li>
              <ThemeButton dark={dark} toggle={toggle} />
            </li>
          </ul>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">

            <ThemeButton dark={dark} toggle={toggle} />

            <button
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              className="shrink-0 p-1"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {open && (
          <ul
            id="mobile-navigation"
            className="mt-3 flex flex-col gap-2 border-t-2 border-[#171717] pt-3 font-heading font-medium md:hidden"
          >
            {links.map(([label, id]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  className="block py-1 hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        )}

      </nav>
    </header>
  );
}
