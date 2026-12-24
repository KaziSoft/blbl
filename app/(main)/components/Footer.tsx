'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

import {
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  HelpCircle,
  Sun,
  PlugZap,
  Bike,
  Factory,
  Boxes,
  LayoutGrid,
  FileText,
  Wrench,
} from 'lucide-react';

// Custom Simple SVGs for Social Media
const FacebookIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
  </svg>
);

const YouTubeIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const Footer = () => {
  const pathname = usePathname();

  // Same menu items as the navbar
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Datasheets', href: '/support/datasheets', icon: <FileText className="w-4 h-4 shrink-0" /> },
    { name: 'Warranty', href: '/support/warranty', icon: <ShieldCheck className="w-4 h-4 shrink-0" /> },
    { name: 'Service & Safety', href: '/support/service-safety', icon: <Wrench className="w-4 h-4 shrink-0" /> },
    { name: 'Contact', href: '/contact' },
  ];

  const productLinks = [
    { name: 'Solar Storage Batteries', href: '/products/solar-storage', icon: <Sun className="w-4 h-4 shrink-0" /> },
    { name: 'IPS & UPS Batteries', href: '/products/ips-ups', icon: <PlugZap className="w-4 h-4 shrink-0" /> },
    { name: 'E-Rickshaw & EV Batteries', href: '/products/ev', icon: <Bike className="w-4 h-4 shrink-0" /> },
    { name: 'Industrial Batteries', href: '/products/industrial', icon: <Factory className="w-4 h-4 shrink-0" /> },
    { name: 'Custom Battery Packs', href: '/products/custom-packs', icon: <Boxes className="w-4 h-4 shrink-0" /> },
    { name: 'View All Products', href: '/products', icon: <LayoutGrid className="w-4 h-4 shrink-0" /> },
  ];

  const contactInfo = [
    { icon: <Phone className="w-5 h-5 shrink-0" />, label: 'Sales Hotlines', value: '+8801730068810, +8801730068811', link: 'tel:+8801730068811' },
    { icon: <Mail className="w-5 h-5 shrink-0" />, label: 'Email', value: 'info@blbl.com.bd', link: 'mailto:info@blbl.com.bd' },
    { icon: <MapPin className="w-5 h-5 shrink-0" />, label: 'Headquarters', value: 'Police Plaza Concord (7th Floor), Tower-2 Plot-2, Road-144, Gulshan-1, Dhaka-1212, Bangladesh.', link: null },
    { icon: <Clock className="w-5 h-5 shrink-0" />, label: 'Business Hours', value: 'Sun - Thu: 10:00 AM - 6:00 PM', link: null },
  ];

  const socialLinks = [
    { name: 'LinkedIn', icon: <LinkedInIcon />, href: 'https://linkedin.com', color: 'hover:bg-[#0a66c2]' },
    { name: 'Facebook', icon: <FacebookIcon />, href: 'https://facebook.com', color: 'hover:bg-[#1877f2]' },
    { name: 'YouTube', icon: <YouTubeIcon />, href: 'https://youtube.com', color: 'hover:bg-[#ff0000]' },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white border-t border-lime-900/30 mt-auto">
      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-8">
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Profile Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block group">
              <div className="relative h-12 w-44">
                <Image
                  src="/img/logo.png"
                  alt="Bangladesh Lithium Batteries Ltd. Logo"
                  fill
                  loading="eager"
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Powering the future with high-density lithium-ion battery packs, intelligent BMS architectures, and sustainable grid energy storage solutions.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative inline-block text-gray-100">
              Quick Links
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-lime-500 rounded-full"></span>
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`
                      flex items-center gap-2 text-gray-400 hover:text-lime-400 transition-colors duration-200 group text-sm font-medium
                      ${pathname === link.href ? 'text-lime-400 font-semibold' : ''}
                    `}
                  >
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-1 transition-transform text-slate-600 group-hover:text-lime-400" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative inline-block text-gray-100">
              Products
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-lime-500 rounded-full"></span>
            </h3>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`
                      flex items-center gap-2.5 text-gray-400 hover:text-lime-400 transition-colors duration-200 group text-sm font-medium
                      ${pathname === link.href ? 'text-lime-400 font-semibold' : ''}
                    `}
                  >
                    <span className={`text-slate-500 group-hover:text-lime-400 transition-colors shrink-0 ${pathname === link.href ? 'text-lime-400' : ''}`}>
                      {link.icon}
                    </span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="text-lg font-bold mb-4 relative inline-block text-gray-100">
              Contact Us
              <span className="absolute -bottom-1 left-0 w-10 h-0.5 bg-lime-500 rounded-full"></span>
            </h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start gap-3 group">
                  <div className="text-lime-500 mt-0.5 shrink-0">{item.icon}</div>
                  <div>
                    {item.link ? (
                      <a href={item.link} className="text-gray-400 hover:text-lime-400 transition-colors text-sm block">
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-gray-400 text-sm block leading-normal">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section Divider */}
        <div className="border-t border-slate-900 my-8 lg:my-10"></div>

        {/* Bottom Metadata Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Copyright Information */}
          <div className="text-gray-500 text-sm text-center md:text-left">
            &copy; {currentYear} Bangladesh Lithium Batteries Ltd. All rights reserved.
          </div>

          {/* Social Profiles */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  p-2.5 rounded-full bg-slate-900/80 text-gray-400 transition-colors duration-200
                  ${social.color} hover:text-white transform-gpu
                `}
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>

          {/* Quality & Industrial Certification Badges */}
          <div className="flex items-center gap-3 text-gray-500 text-xs font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-lime-500 shrink-0" />
              ISO 9001 / UN38.3 Certified
            </span>
            <span className="w-px h-3 bg-slate-800"></span>
            <span className="flex items-center gap-1.5">
              <HelpCircle className="w-3.5 h-3.5 text-lime-500 shrink-0" />
              24/7 Tech Support Desk
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
