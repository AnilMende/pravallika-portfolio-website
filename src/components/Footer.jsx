
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { FaLinkedin } from 'react-icons/fa';

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#09090f] px-6 py-8 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-xl font-bold tracking-wide text-white transition-colors hover:text-violet-400"
            >
              Pravallika<span className="text-violet-500">.</span>
            </a>

            <p className="mt-2 text-sm text-gray-500">
              Building meaningful digital experiences.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm text-gray-400 transition-colors hover:text-violet-400"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href="LINKEDIN_PROFILE_URL"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-400 transition-all hover:border-violet-500 hover:text-violet-400"
            >
              <FaLinkedin size={18} />
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white transition-all hover:bg-violet-500 hover:-translate-y-1"
            >
              <ArrowUp size={18} />
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Pravallika Konna.
            All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
