import { ChevronDown, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Coast";
import { Container } from "./Container";

const links = ["Overview", "Cottages", "Rates", "Location", "FAQ", "Contact"];

export function Header({ night, toggle }: { night: boolean; toggle: () => void }) {
  const menu = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("Overview");

  useEffect(() => {
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = links.filter((label) => {
        const section = document.getElementById(label.toLowerCase());
        return section && section.getBoundingClientRect().top < 140;
      });
      // Rates and cottages share a row on desktop. Keep the selected anchor active there.
      const selected = links.find((label) => window.location.hash === "#" + label.toLowerCase());
      const target = selected && document.getElementById(selected.toLowerCase());
      const anchored = target && Math.abs(target.getBoundingClientRect().top - 112) <= 2;
      const nearEnd = atEnd && (selected === "FAQ" || selected === "Contact");
      if (selected && (anchored || nearEnd)) setActive(selected);
      else setActive(atEnd ? "Contact" : (visible.at(-1) ?? "Overview"));
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);

  const items = links.map((label) => (
    <li key={label}>
      <a
        href={`#${label.toLowerCase()}`}
        onClick={() => menu.current?.close()}
        aria-current={active === label ? "location" : undefined}
        className="relative block px-3.5 py-3 font-medium transition-colors hover:text-[var(--link)] aria-[current]:text-[var(--link)] lg:py-2.5"
      >
        {label}
        {active === label && (
          <span className="absolute inset-x-1 -bottom-px hidden h-px bg-linear-to-r from-transparent via-blue-500 to-transparent min-[1100px]:block" />
        )}
      </a>
    </li>
  ));

  return (
    <header className="sticky top-0 z-30 py-4 sm:py-6">
      <div aria-hidden="true" className="absolute inset-0 mx-auto max-w-7xl sm:px-8 lg:px-8">
        <div className="mx-auto h-full max-w-[1216px] bg-[var(--paper)] lg:max-xl:mx-8" />
      </div>
      <Container>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex-1 shrink-0">
            <Logo />
          </div>
          <nav aria-label="Main" className="hidden min-[1100px]:block">
            <ul className="spot-pill flex px-2 text-sm">{items}</ul>
          </nav>
          <button
            onClick={() => menu.current?.showModal()}
            className="spot-pill flex items-center gap-2 px-3 py-2.5 text-sm font-medium min-[1100px]:hidden"
          >
            Menu <ChevronDown size={15} />
          </button>
          <div className="flex justify-end lg:flex-1">
            <button
              onClick={toggle}
              className="spot-pill grid size-10 place-items-center hover:text-[var(--link)]"
              aria-label={night ? "Switch to light mode" : "Switch to dark mode"}
            >
              {night ? <Sun size={19} /> : <Moon size={19} />}
            </button>
          </div>
        </div>
        <dialog
          ref={menu}
          aria-label="Navigation"
          className="fixed inset-x-0 top-4 mx-auto w-[90%] max-w-md rounded-3xl bg-[var(--paper)] p-5 text-[var(--body)] backdrop:bg-zinc-900/45"
          onClick={(e) => {
            if (e.target === e.currentTarget) menu.current?.close();
          }}
        >
          <div className="flex items-center justify-between pl-3">
            <p className="text-sm">Navigation</p>
            <button className="p-3" onClick={() => menu.current?.close()} aria-label="Close menu">
              <X size={19} />
            </button>
          </div>
          <nav aria-label="Mobile">
            <ul className="divide-y divide-[var(--line)]">{items}</ul>
          </nav>
        </dialog>
      </Container>
    </header>
  );
}
