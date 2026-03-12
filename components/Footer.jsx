import Link from "next/link";
import { GraduationCap, Phone, Mail, MapPin } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "Faculty", href: "/faculty" },
  { label: "Results", href: "/results" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const courses = [
  "JEE Main & Advanced",
  "NEET Preparation",
  "Class 9 & 10 Foundation",
  "Board Exam Excellence",
  "Olympiad Training",
];

export default function Footer() {
  return (
    <footer className="bg-[#0f2a5e] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-amber-400 rounded-lg p-1.5">
                <GraduationCap size={22} className="text-[#0f2a5e]" />
              </div>
              <div>
                <p className="font-bold text-white text-lg leading-none" style={{ fontFamily: 'Playfair Display, serif' }}>
                  EduPeak
                </p>
                <p className="text-[10px] text-slate-300 tracking-widest uppercase">
                  Coaching Institute
                </p>
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Empowering students since 2005 with quality education, expert faculty, and a proven track record of results.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-amber-400 mb-4 uppercase tracking-wider text-xs">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h4 className="font-semibold text-amber-400 mb-4 uppercase tracking-wider text-xs">
              Our Courses
            </h4>
            <ul className="space-y-2">
              {courses.map((course) => (
                <li key={course} className="text-slate-300 text-sm">
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-amber-400 mb-4 uppercase tracking-wider text-xs">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-300 text-sm">
                <MapPin size={16} className="mt-0.5 shrink-0 text-amber-400" />
                123 Education Lane, Sector 15, New Delhi - 110001
              </li>
              <li className="flex items-center gap-2 text-slate-300 text-sm">
                <Phone size={16} className="shrink-0 text-amber-400" />
                +91 99999 99999
              </li>
              <li className="flex items-center gap-2 text-slate-300 text-sm">
                <Mail size={16} className="shrink-0 text-amber-400" />
                info@edupeak.in
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-slate-400 text-xs">
            © {new Date().getFullYear()} EduPeak Coaching Institute. All rights reserved.
          </p>
          <p className="text-slate-400 text-xs">
            Designed with ❤️ for student success
          </p>
        </div>
      </div>
    </footer>
  );
}