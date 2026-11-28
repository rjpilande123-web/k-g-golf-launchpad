
import { useState, type ReactNode } from "react";
import {
  Phone,
  Mail,
  Building2,
  ChevronDown,
} from "lucide-react";
import { Link } from "react-router-dom";

import kngLogo from "@/assets/footer-logo.jpg";
import philippinesFlag from "@/assets/images/philippines-flag.png";

interface FooterAccordionProps {
  title: string;
  children: ReactNode;
}

const FooterAccordion = ({
  title,
  children,
}: FooterAccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-[#e5e5e5] md:border-none">
      {/* Mobile Accordion Header */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-4 text-left md:hidden px-4"
      >
        <span className="text-lg text-black">{title}</span>

        <ChevronDown
          size={20}
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Desktop Heading */}
      <h3 className="mb-6 hidden text-lg font-bold md:block">
        {title}
      </h3>

      {/* Accordion Content */}
      <div
        className={`grid transition-all duration-300 md:grid ${
          isOpen
            ? "grid-rows-[1fr] pb-5 opacity-100"
            : "grid-rows-[0fr] pb-0 opacity-0 md:grid-rows-[1fr] md:opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          {children}
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  const hoverClass =
    "transition-colors duration-200 hover:text-black";

  return (
    <footer className="w-full bg-white text-[#737373]">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-0 sm:px-10 md:grid-cols-2 md:gap-10 md:py-16 lg:grid-cols-4 lg:gap-12">

        {/* Column 1: Help */}
        <FooterAccordion title="Help" >
          <div className="space-y-5 py-2 text-sm px-4">
            <a
              href="tel:0085261588111"
              className={`flex items-start gap-3 ${hoverClass}`}
            >
              <Phone size={18} className="mt-0.5 shrink-0" />
              <span>00852-61588111</span>
            </a>

            <a
              href="mailto:inquiries@keepgoinggolf.com"
              className={`flex items-start gap-3 ${hoverClass}`}
            >
              <Mail size={18} className="mt-0.5 shrink-0" />
              <span className="break-all">
                inquiries@keepgoinggolf.com
              </span>
            </a>

            <div className="flex items-start gap-3">
              <Building2 size={18} className="mt-0.5 shrink-0" />
              <span className="leading-relaxed">
                Room 1605, Ho King Commercial Centre,
                2-16 Fa Yuen Street, Mongkok, Kowloon,
                Hong Kong
              </span>
            </div>
          </div>
        </FooterAccordion>

        {/* Column 2: Services */}
        <FooterAccordion title="Services">
          <ul className="space-y-4 py-2 text-sm px-4">
            <li>
              <Link to="/contact" className={hoverClass}>
                Personalization
              </Link>
            </li>
            <li>
              <Link to="/contact" className={hoverClass}>
                Events
              </Link>
            </li>
          </ul>
        </FooterAccordion>

        {/* Column 3: Socials */}
        <FooterAccordion title="Socials">
          <ul className="space-y-4 py-2 text-sm px-4">
            <li>
              <a
                href="https://www.facebook.com/GolfKNG/"
                target="_blank"
                rel="noopener noreferrer"
                className={hoverClass}
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/golfkng/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className={hoverClass}
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://x.com/GolfKNG"
                target="_blank"
                rel="noopener noreferrer"
                className={hoverClass}
              >
                Twitter
              </a>
            </li>
          </ul>
        </FooterAccordion>

        {/* Column 4: Company Info */}
        <FooterAccordion title="Company Info">
          <ul className="space-y-4 py-2 text-sm px-4">
            <li>
              <Link to="/about" className={hoverClass}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className={hoverClass}>
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/faqs" className={hoverClass}>
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/terms" className={hoverClass}>
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </FooterAccordion>
      </div>

      {/* Bottom Bar */}
      <div className="md:border-t">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-6 py-5 sm:flex-row md:px-10">

          {/* Country */}
          <div className="flex items-center gap-3 text-sm">
            <img
              src={philippinesFlag}
              alt="Philippines flag"
              className="h-7 w-7 rounded-full object-cover"
            />
            <span>Philippines</span>
          </div>

          {/* K&G Logo */}
          <Link
            to="/"
            aria-label="K&G Home"
            className="transition-opacity duration-200 hover:opacity-75"
          >
            <img
              src={kngLogo}
              alt="K&G Keep On Going"
              className="h-10 w-auto object-contain"
            />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
