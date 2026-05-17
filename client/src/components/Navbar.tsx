import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Phone } from "lucide-react";

const navItems = [
  {
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "About Hertsmere Valley", href: "/about-us" },
      { label: "Why Choose Us", href: "/about-us/why-choose-us" },
      { label: "Accreditation & Regulation", href: "/about-us/accreditation" },
      { label: "Quality Assurance", href: "/about-us/quality-assurance" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "Staffing Solutions", href: "/services/staffing-solution" },
      { label: "Dementia Care", href: "/services/dementia-care" },
      { label: "Palliative Care", href: "/services/palliative-care" },
      {
        label: "Personal & Complex Care",
        href: "/services/personal-and-complex-care",
      },
      { label: "Live-in Care", href: "/services/live-in-care" },
      {
        label: "Overnight & Respite Care",
        href: "/services/overnight-respite-emergency",
      },
    ],
  },
  {
    label: "Candidates",
    href: "/candidates",
    children: [
      { label: "Join Our Team", href: "/candidates" },
      {
        label: "Qualified Nurse (RGN/RMN)",
        href: "/candidates/qualified-nurse",
      },
      { label: "Healthcare Assistant", href: "/candidates/healthcare-asst" },
      { label: "Care Worker", href: "/candidates/care-worker" },
      { label: "Timeshift", href: "/candidates/timeshift" },
    ],
  },
  {
    label: "Useful Info",
    href: "/useful-info",
    children: [
      { label: "Overview", href: "/useful-info" },
      { label: "Compliance", href: "/useful-info/compliance" },
      { label: "FAQ", href: "/useful-info/faq" },
      { label: "Training", href: "/useful-info/training" },
      {
        label: "Human Trafficking Statement",
        href: "/useful-info/human-trafficking-statement",
      },
    ],
  },
  { label: "Contact Us", href: "/contact-us" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-white/90 backdrop-blur-sm shadow-sm"
      }`}
    >
      {/* Top bar */}
      <div className="bg-[hsl(215,35%,14%)] text-white text-xs py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>Regulated by the Care Quality Commission (CQC)</span>
          <div className="flex items-center gap-4">
            <a
              href="tel:+442034173536"
              className="flex items-center gap-1 hover:text-[hsl(182,65%,65%)] transition-colors"
            >
              <Phone size={11} /> +44 203 417 3536
            </a>
            <a
              href="mailto:admin@hertsmerevalleycare.co.uk"
              className="hover:text-[hsl(182,65%,65%)] transition-colors"
            >
              admin@hertsmerevalleycare.co.uk
            </a>
          </div>
        </div>
      </div>

      <nav className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-tight group">
            <span className="text-[hsl(215,35%,14%)] font-bold text-lg tracking-tight group-hover:text-[hsl(182,65%,35%)] transition-colors">
              Hertsmere Valley
            </span>
            <span className="text-[hsl(182,65%,35%)] text-xs font-medium uppercase tracking-widest">
              Care Services
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-0.5 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    location.startsWith(item.href) && item.href !== "/"
                      ? "text-[hsl(182,65%,35%)]"
                      : "text-gray-700 hover:text-[hsl(182,65%,35%)]"
                  }`}
                >
                  {item.label}
                  {item.children && (
                    <ChevronDown size={14} className="opacity-60" />
                  )}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-60 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-[hsl(182,65%,35%)]/8 hover:text-[hsl(182,65%,35%)] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-2">
            <a
              href="tel:+442034173536"
              className="hidden md:inline-flex items-center gap-2 bg-[hsl(182,65%,35%)] hover:bg-[hsl(182,65%,30%)] text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
              data-testid="button-call-now"
            >
              <Phone size={15} />
              Call Now
            </a>
            <button
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-[hsl(182,65%,35%)]"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 py-4 space-y-1">
            {navItems.map((item) => (
              <div key={item.label}>
                <div
                  className="flex items-center justify-between px-3 py-2 text-sm font-medium text-gray-700 cursor-pointer hover:text-[hsl(182,65%,35%)]"
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === item.label ? null : item.label,
                    )
                  }
                >
                  <Link href={item.href} onClick={(e) => e.stopPropagation()}>
                    {item.label}
                  </Link>
                  {item.children && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`}
                    />
                  )}
                </div>
                {item.children && openDropdown === item.label && (
                  <div className="pl-4 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-3 py-2 text-sm text-gray-600 hover:text-[hsl(182,65%,35%)]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="px-3 pt-3">
              <a
                href="tel:+442034173536"
                className="flex items-center justify-center gap-2 bg-[hsl(182,65%,35%)] text-white text-sm font-semibold px-4 py-3 rounded-lg w-full"
              >
                <Phone size={15} />
                Call Now: +44 203 417 3536
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
