import Link from "next/link";
import { Instagram, Linkedin, Phone, Mail, MapPinHouse, ChevronRight, ArrowUpRight } from 'lucide-react';
import Image from "next/image";

const Footer = () => {
  return (
    <div role="contentinfo" className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-blue-50 pt-16 lg:pt-24 pb-8 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.04]"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[180px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6 transform hover:scale-105 transition-transform duration-300">
              <div className="relative w-12 h-12 overflow-hidden rounded-lg shadow-lg">
                <Image
                  src="/logo2.png"
                  alt="Trademark"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-300/20 to-transparent mix-blend-overlay"></div>
              </div>
              <div className="font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                Trademark <span className="text-orange-300">Eaze</span>
              </div>
            </div>

            <div className="text-xl my-6 font-bold">
              Simple, Fast and Affordable <span className="text-orange-300 relative inline-block">
                Trademark
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-orange-300/80 to-orange-300/0"></span>
              </span> Registration.
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href="https://www.instagram.com/trademark.eaze/"
                className="group flex items-center justify-center w-10 h-10 rounded-full bg-blue-800/50 backdrop-blur-sm border border-white/10 hover:bg-orange-300/20 hover:border-orange-300/30 transition-all duration-300"
                aria-label="Instagram"
                target="_blank"
              >
                <span className="text-white/70 group-hover:text-orange-300 transition-colors duration-300">
                <Instagram size={20} />
                </span>
              </a>
              <a
                href="https://www.linkedin.com/company/trademarkeaze/"
                className="group flex items-center justify-center w-10 h-10 rounded-full bg-blue-800/50 backdrop-blur-sm border border-white/10 hover:bg-orange-300/20 hover:border-orange-300/30 transition-all duration-300"
                aria-label="Linkedin"
                target="_blank"
              >
                <span className="text-white/70 group-hover:text-orange-300 transition-colors duration-300">
                <Linkedin  size={20} />
                </span>
              </a>
              <a
                href="tel:+919978880704"
                className="group flex items-center justify-center w-10 h-10 rounded-full bg-blue-800/50 backdrop-blur-sm border border-white/10 hover:bg-orange-300/20 hover:border-orange-300/30 transition-all duration-300"
                aria-label="Phone"
                target="_blank"
              >
                <span className="text-white/70 group-hover:text-orange-300 transition-colors duration-300">
                <Phone size={20} />
                </span>
              </a>
              <a
                href="https://api.whatsapp.com/send/?phone=919978880704&text&type=phone_number&app_absent=0"
                className="group flex items-center justify-center w-10 h-10 rounded-full bg-blue-800/50 backdrop-blur-sm border border-white/10 hover:bg-orange-300/20 hover:border-orange-300/30 transition-all duration-300"
                aria-label="Whatsapp"
                target="_blank"
              >
                <span className="text-white/70 group-hover:text-orange-300 transition-colors duration-300">
                  <Image src="/whatsapp.png" width={100} height={100} alt="whatsapp" />
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-6 text-orange-300 relative inline-block">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Contact Us", path: "/contact" },
                { label: "Services", path: "/services" },
                { label: "Blogs", path: "/blogs" },
                { label: "FAQ", path: "/faq" },
              ].map((link, i) => (
                <li key={i} className="transform origin-left hover:translate-x-1 transition-transform duration-300">
                  <Link
                    className="flex items-center text-blue-100/80 hover:text-orange-300 group transition-colors duration-300"
                    href={link.path}
                  >
                    <ChevronRight size={16} className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-6 text-orange-300 relative inline-block">
              Our Works
            </h3>

            <ul className="space-y-3">
              {[
                "Trademark Services",
                "ISO Registration",
                "CE Certification",
                "Logo Copyright",
                "GMP",
              ].map((service, i) => (
                <li key={i} className="transform origin-left hover:translate-x-1 transition-transform duration-300">
                  <a
                    href="services"
                    className="flex items-center justify-between text-blue-100/80 hover:text-orange-300 group transition-colors duration-300"
                  >
                    <span>{service}</span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h3 className="text-lg font-bold mb-6 text-orange-300 relative inline-block">
              Contact Details
            </h3>

            <ul className="space-y-5">
              {[
                {
                  icon: <Phone size={18} />,
                  title: "Call Us",
                  detail: "+91 9978880704",
                  href: "tel:+919978880704"
                },
                {
                  icon: <Mail size={18} />,
                  title: "Email Us",
                  detail: "legal@trademarkeaze.in",
                  href: "mailto:legal@trademarkeaze.in"
                },
                {
                  icon: <MapPinHouse size={18} />,
                  title: "Address",
                  detail: "MBC- Meridian Business Center, 114, Lajamni Chowk, opposite Opera Business center, Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101",
                  href: "https://maps.app.goo.gl/ELAW6jSzwVrjzv1D9"
                },
              ].map((contact, i) => (
                <li key={i}>
                  <a
                    href={contact.href}
                    target="_blank"
                    className="flex items-start gap-4 group hover:bg-blue-800/20 p-3 -ml-3 rounded-lg transition-all duration-300"
                  >
                    <div className="mt-0.5 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-blue-800/50 group-hover:bg-orange-300/20 border border-white/10 group-hover:border-orange-300/30 transition-all duration-300">
                      <span className="text-orange-300">{contact.icon}</span>
                    </div>
                    <div>
                      <div className="text-orange-300/90 text-sm font-medium">{contact.title}</div>
                      <div className="text-blue-100/80 group-hover:text-white transition-colors duration-300">{contact.detail}</div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm border-t border-blue-800/50 pt-6 gap-4">
          <div className="text-blue-100/70 text-center md:text-left">
            Copyright © 2025 - 2026 Trademark Eaze. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/" className="text-blue-100/70 hover:text-orange-300 transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/" className="text-blue-100/70 hover:text-orange-300 transition-colors duration-300">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;