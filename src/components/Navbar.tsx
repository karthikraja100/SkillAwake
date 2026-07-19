import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Rocket } from "lucide-react";
import logo from "@/assets/skillawake_tittle.png";

const navLinks = [
  { label: "Home", href: "/", type: "route" },
  { label: "Hackathon 2.0", href: "/hackathon", type: "route" },
  { label: "Bootcamps", href: "/#courses", type: "anchor" },
  { label: "Why Choose Us", href: "/#why-us", type: "anchor" },
  { label: "About Us", href: "/about", type: "route" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (href: string, type: string) => {
    if (type === "anchor") return false; // scroll targets are never "active"
    if (href === "/") return location.pathname === "/" && !location.hash;
    return location.pathname === href;
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-white/80 backdrop-blur-2xl shadow-sm shadow-black/[0.05] border-b border-black/[0.07]"
          : "bg-transparent"
        }`}
    >
      <div className="container flex h-[72px] items-center justify-between">

        <a href="/" className="flex items-center gap-2 group flex-shrink-0">
          <img
            src={logo}
            alt="Skill Awake"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
          />
          <span
            className="text-xl font-extrabold tracking-tight transition-colors duration-200 group-hover:text-primary"
            style={{
              background: "linear-gradient(135deg, hsl(258, 85%, 45%), hsl(275, 80%, 55%))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            SkillAwake
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => {
            const active = isActive(l.href, l.type);
            return (
              <a
                key={l.label}
                href={l.href}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${active
                    ? "text-primary bg-primary/8"
                    : "text-foreground/65 hover:text-foreground hover:bg-black/[0.04]"
                  }
                  after:absolute after:bottom-[6px] after:left-4 after:right-4 after:h-[2px] after:rounded-full after:bg-primary after:transition-all after:duration-300
                  ${active ? "after:opacity-100 after:scale-x-100" : "after:opacity-0 after:scale-x-0 hover:after:opacity-100 hover:after:scale-x-100"}
                `}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        {/* Right side CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/#footer"
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary/6"
          >
            Verify Certificate
          </a>
          <Button variant="hero" size="sm" className="rounded-lg px-5 shadow-md" asChild>
            <Link to="/enroll">
              <Rocket size={14} className="mr-1" />
              Enroll Now
            </Link>
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-black/[0.04]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-2xl border-t border-black/[0.06] px-5 pb-6 pt-4 space-y-1 animate-fade-in shadow-lg">
          {navLinks.map((l) => {
            const active = isActive(l.href, l.type);
            return (
              <a
                key={l.label}
                href={l.href}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200
                  ${active
                    ? "text-primary bg-primary/8 font-semibold"
                    : "text-foreground/70 hover:text-foreground hover:bg-black/[0.04]"
                  }
                `}
                onClick={() => setOpen(false)}
              >
                {l.label}
                {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />}
              </a>
            );
          })}

          <div className="pt-2 border-t border-black/[0.06] mt-3 space-y-2">
            <a
              href="/#footer"
              className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-black/[0.04] transition-all duration-200"
              onClick={() => setOpen(false)}
            >
              Verify Certificate
            </a>
            <Button variant="hero" size="sm" className="w-full rounded-xl" asChild>
              <Link to="/enroll" onClick={() => setOpen(false)}>
                <Rocket size={14} className="mr-1.5" />
                Enroll Now
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
