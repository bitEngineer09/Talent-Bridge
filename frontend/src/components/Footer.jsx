import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { Wrench } from "lucide-react";

const footerLinks = {
  Company: ["About us", "Careers", "Press", "Blog"],
  Services: ["Home Cleaning", "AC Repair", "Plumber", "Electrician"],
  "Top Cities": ["Delhi", "Mumbai", "Bangalore", "Noida"],
  "For Customers": ["Reviews", "Refer & Earn", "Help Center"],
  Legal: ["Terms", "Privacy Policy", "Cookie Policy"],
};

export const Footer = () => {
  return (
    <footer className="bg-[#0D1117] border-t border-white/5 text-sm mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="flex items-center gap-3 mb-10">
          <div className="w-9 h-9 bg-[#FF6B00]/10 border border-[#FF6B00]/20 rounded-xl flex items-center justify-center shrink-0">
            <Wrench size={15} className="text-[#FF6B00]" />
          </div>
          <div>
            <span className="text-white font-bold text-base tracking-tight block">Talent Bridge</span>
            <span className="text-white/35 text-xs">Trusted home professionals, on demand</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 mb-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-[10px] text-[#FF6B00]/80 font-bold mb-4 uppercase tracking-widest">{category}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li
                    key={link}
                    className="text-white/35 hover:text-[#FF6B00] cursor-pointer transition-colors duration-200 text-sm"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              className="h-8 w-auto hover:opacity-60 transition-opacity cursor-pointer"
              alt="App Store"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              className="h-8 w-auto hover:opacity-60 transition-opacity cursor-pointer"
              alt="Play Store"
            />
          </div>

          <div className="flex items-center gap-3">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map((Icon, i) => (
              <button
                key={i}
                className="w-8 h-8 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center text-white/30 hover:text-[#FF6B00] hover:bg-[#FF6B00]/10 hover:border-[#FF6B00]/25 transition-all duration-200"
              >
                <Icon size={13} />
              </button>
            ))}
          </div>

          <p className="text-white/20 text-xs">© 2025 Talent Bridge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};