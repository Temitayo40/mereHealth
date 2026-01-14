import {
  MenuIcon,
  XIcon,
  ChevronDown,
  FileTextIcon,
  ImageUpIcon,
  FileVideo,
  AudioLines,
  LightbulbIcon,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>();

  const links = [
    { name: "Home", href: "/" },
    {
      name: "About Us",
      href: "/about-us",
      subLinks: [
        {
          name: "Why Choose Us",
          href: "/about-us/why-choose-us",
          icon: FileTextIcon,
          description: "Convert text to slides",
        },
        {
          name: "Accreditation",
          href: "/about-us/accreditation",
          icon: ImageUpIcon,
          description: "Convert images to slides",
        },
        {
          name: "Quality Assurance",
          href: "/about-us/quality-assurance",
          icon: FileVideo,
          description: "Convert videos to slides",
        },
      ],
    },
    {
      name: "Services",
      href: "/services",
      subLinks: [
        {
          name: "Staffing Solution",
          href: "/services/staffing-solution",
          icon: FileTextIcon,
          description: "Convert text to slides",
        },
        {
          name: "Dementia Care",
          href: "/services/dementia-care",
          icon: ImageUpIcon,
          description: "Convert images to slides",
        },
        {
          name: "Palliative Care Services",
          href: "/services/palliative-care",
          icon: FileVideo,
          description: "Convert videos to slides",
        },
        {
          name: "Personal & Complex Care",
          href: "/services/personal-and-complex-care",
          icon: LightbulbIcon,
          description: "Generate slides from ideas",
        },

        {
          name: "LiveIn & Reablement & Companionship",
          href: "/services/LiveInReablementCompanionship",
          icon: LightbulbIcon,
          description: "Generate slides from ideas",
        },
        {
          name: "Overnight & Respite & Emergency",
          href: "/services/overnight-respite-emergency",
          icon: LightbulbIcon,
          description: "Generate slides from ideas",
        },
      ],
    },

    {
      name: "Useful Information",
      href: "/useful-info",
      subLinks: [
        // {
        //   name: "Covid-19",
        //   href: "/useful-info/covid-19",
        //   icon: FileTextIcon,
        //   description: "Convert text to slides",
        // },
        {
          name: "Accessbility Compliance",
          href: "/useful-info/compliance",
          icon: ImageUpIcon,
          description: "Convert images to slides",
        },
        {
          name: "Accessibility Audit Report",
          href: "/useful-info/audit-report",
          icon: FileVideo,
          description: "Convert videos to slides",
        },
        {
          name: "Human Trafficking Statement",
          href: "/useful-info/human-trafficking-statement",
          icon: AudioLines,
          description: "Convert audio to slides",
        },
        {
          name: "FAQ",
          href: "/useful-info/faq",
          icon: AudioLines,
          description: "Convert audio to slides",
        },
        {
          name: "News and Blog",
          href: "/useful-info/news-and-blogs",
          icon: AudioLines,
          description: "Convert audio to slides",
        },
      ],
    },
    {
      name: "Candidates",
      href: "/candidates",
      subLinks: [
        {
          name: "Registration",
          icon: FileTextIcon,
          href: "",
          description: "Convert text to slides",
          moreLinks: [
            {
              name: "Qualified Nurse",
              href: "/candidates/qualified-nurse",
              icon: FileTextIcon,
              description: "Convert text to slides",
            },
            {
              name: "Healthcare Assistant",
              href: "/candidates/healthcare-asst",
              icon: ImageUpIcon,
              description: "Convert images to slides",
            },
            {
              name: "Care Worker",
              href: "/candidates/care-worker",
              icon: ImageUpIcon,
              description: "Convert images to slides",
            },
          ],
        },
        {
          name: "Timeshift",
          href: "/candidates/timeshift",
          icon: ImageUpIcon,
          description: "Convert images to slides",
        },
      ],
    },
    { name: "Contact us", href: "/contact-us" },
  ];

  return (
    <>
      <nav className="sticky top-0 z-50 flex w-full items-center justify-between bg-white/50 px-4 py-3.5 backdrop-blur-md md:px-16 lg:px-24">
        <a href="https://prebuiltui.com?utm_source=material">
          <img src="/assets/logo.svg" alt="logo" className="h-8.5 w-auto" />
          {/* width={205}
          height={48} */}
        </a>

        <div className="hidden items-center space-x-3  lg:space-x-8 text-gray-700 md:flex">
          {links.map((link) =>
            link.subLinks ? (
              <div
                key={link.name}
                className="group relative"
                onMouseEnter={() => setOpenDropdown(link.name)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  to={link.href}
                  className="flex cursor-pointer items-center gap-1 hover:text-black"
                >
                  {link.name}
                  <ChevronDown
                    className={`mt-px size-4 transition-transform duration-200 ${
                      openDropdown === link.name ? "rotate-180" : ""
                    }`}
                  />
                </Link>

                <div
                  className={`absolute top-6 right-0 z-40 w-120 rounded-md border border-gray-100 bg-white p-3 shadow-lg transition-all duration-200 ease-in-out ${
                    openDropdown === link.name
                      ? "visible translate-y-0 opacity-100"
                      : "invisible -translate-y-2 opacity-0"
                  }`}
                >
                  {/* <p>Explore our AI tools</p> */}
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {link.subLinks.map((sub) => (
                      <div key={sub.name} className="relative group/link">
                        <Link
                          to={sub.href}
                          className={`flex items-center gap-2 rounded-md p-2 transition 
      ${sub.moreLinks ? "cursor-pointer hover:bg-gray-100" : ""}`}
                        >
                          <div className="w-max gap-1 rounded-md btn p-2">
                            <sub.icon className="size-4.5 text-white transition duration-300 group-hover/link:scale-110" />
                          </div>

                          {/* Title + description */}
                          <div className="flex flex-col">
                            <p className="font-medium">{sub.name}</p>
                            {/* <p className="font-light text-gray-400">
                              {sub.description}
                            </p> */}
                          </div>

                          {/* Chevron indicator only if moreLinks exists */}
                          {sub.moreLinks && (
                            <ChevronDown className="size-4 ml-auto opacity-60 group-hover/link:opacity-100" />
                          )}
                        </Link>

                        {sub.moreLinks && (
                          <div
                            className="absolute right-full top-0 ml-2 w-64 rounded-md border border-gray-100 bg-white p-3 shadow-lg
                            opacity-0 invisible group-hover/link:opacity-100 group-hover/link:visible transition-all"
                          >
                            <div className="flex flex-col gap-1">
                              {sub.moreLinks.map((ml) => (
                                <Link
                                  to={ml.href}
                                  key={ml.name}
                                  className="flex items-center gap-2 rounded-md p-2 hover:bg-gray-100 transition"
                                >
                                  <ml.icon className="size-4.5 text-gray-700" />
                                  <div>
                                    <p className="font-medium">{ml.name}</p>
                                    {/* <p className="text-gray-400 text-sm">
                                      {ml.description}
                                    </p> */}
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className="transition hover:text-black"
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        <Link
          to="/"
          className="hidden rounded-full btn px-8 md:px-4 lg:px-8 py-2.5 font-medium text-white transition hover:opacity-90 md:inline-block"
        >
          Contact us
        </Link>

        <button
          onClick={() => setIsOpen(true)}
          className="transition active:scale-90 md:hidden"
        >
          <MenuIcon className="size-6.5" />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-white/20 text-lg font-medium backdrop-blur-2xl transition duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {links.map((link) => (
          <div key={link.name} className="text-center">
            {link.subLinks ? (
              <>
                <button
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === link.name ? null : link.name
                    )
                  }
                  className="flex items-center justify-center gap-1 text-gray-800"
                >
                  {link.name}
                  <ChevronDown
                    className={`size-4 transition-transform ${
                      openDropdown === link.name ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openDropdown === link.name && (
                  <div className="mt-2 flex flex-col gap-2 text-left text-sm">
                    {link.subLinks.map((sub) => (
                      <Link
                        key={sub.name}
                        to={sub.href}
                        className="block text-gray-600 transition hover:text-black"
                        onClick={() => setIsOpen(false)}
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                to={link.href}
                className="block text-gray-800 transition hover:text-black"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            )}
          </div>
        ))}

        <Link
          to="/"
          className="rounded-full btn px-8 py-2.5 font-medium text-white transition hover:opacity-90"
          onClick={() => setIsOpen(false)}
        >
          Contact us
        </Link>

        <button
          onClick={() => setIsOpen(false)}
          className="rounded-md btn p-2 text-white ring-white active:ring-2"
        >
          <XIcon />
        </button>
      </div>
    </>
  );
}
