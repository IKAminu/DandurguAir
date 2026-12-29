import logo from "../public/images/logo/logo.png";


type Page = "home" | "umrah" | "services" | "about" | "faq" | "contact" | "apply" | "success" | "privacy" | "terms" | "refund";

const pathForPage: Record<Page, string> = { home: "/", umrah: "/umrah/", services: "/services/", about: "/about/", faq: "/faq/", contact: "/contact/", apply: "/apply/", success: "/success/", privacy: "/privacy/", terms: "/terms/", refund: "/refund-policy/" };

interface FooterProps {
  navigate: (page: Page) => void;
}

export default function Footer({ navigate }: FooterProps) {
  const go = (page: Page) => {
    navigate(page);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-[var(--color-brand-blue-deeper)] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
             <img
                src={logo}
                alt="Dandurgu Air Travel & Tours"
                className="h-20 w-auto object-contain"
              />
              <span className="font-bold text-white text-[15px] leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                Dandurgu<br />
                <span className="text-[11px] font-medium text-white/60 tracking-wide">AIR TRAVEL & TOURS</span>
              </span>
            </div>
            <p className="text-white/60 text-[13.5px] leading-relaxed mb-5">
              Dandurgu Air Travel & Tours Ltd has been serving travellers since 2008, helping customers arrange Hajj, Umrah, flights and other travel services with personal support and experienced assistance.
            </p>
            <p className="text-white/40 text-[12px] font-mono">CAC RC 778913</p>
            <div className="flex gap-3 mt-4">
              <a href="https://web.facebook.com/aliyu.aminu.37604303" target="_blank" rel="noopener noreferrer" aria-label="Dandurgu on Facebook" className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874l-.001 2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/dandurguairtravel/" target="_blank" rel="noopener noreferrer" aria-label="Dandurgu on Instagram" className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584.013-4.849.07-3.26-.149-4.771-1.699-4.919-4.92-.058-.149-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.79 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.44s-.644-1.441-1.439-1.441z" />
                </svg>
              </a>
              <a href="https://wa.me/2349030878676" target="_blank" rel="noopener noreferrer" aria-label="Contact Dandurgu on WhatsApp" className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-widest text-white/40 uppercase mb-5" style={{ fontFamily: "var(--font-display)" }}>Services</h4>
            <ul className="space-y-3">
              {["Umrah", "Hajj", "Flights", "Tours & Travel"].map((s) => (
                <li key={s}>
                  <a
                    href={pathForPage[s === "Umrah" ? "umrah" : "services"]}
                    onClick={(event) => { event.preventDefault(); go(s === "Umrah" ? "umrah" : "services"); }}
                    className="text-white/70 hover:text-white text-[14px] transition-colors"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-widest text-white/40 uppercase mb-5" style={{ fontFamily: "var(--font-display)" }}>Company</h4>
            <ul className="space-y-3">
              {["About", "FAQ", "Contact"].map((label, i) => {
                const pages: Page[] = ["about", "faq", "contact"];
                return (
                  <li key={label}>
                    <a href={pathForPage[pages[i]]} onClick={(event) => { event.preventDefault(); go(pages[i]); }} className="text-white/70 hover:text-white text-[14px] transition-colors">
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[11px] font-semibold tracking-widest text-white/40 uppercase mb-5" style={{ fontFamily: "var(--font-display)" }}>Contact</h4>
            <ul className="space-y-3 text-[14px] text-white/70">
              <li className="flex items-start gap-2"><span className="text-white/30 mt-0.5">📞</span><span className="text-[var(--color-brand-orange)/80] italic text-[12px]"> 0903-087-8676</span></li>
              <li className="flex items-start gap-2"><span className="text-white/30 mt-0.5">📞</span><span className="text-[var(--color-brand-orange)/80] italic text-[12px]"> 0803-786-6633</span></li>
              <li className="flex items-start gap-2"><span className="text-white/30 mt-0.5">✉</span><span className="text-[var(--color-brand-orange)/80] italic text-[12px]"> dandurguairtravels@gmail.com</span></li>
              <li className="flex items-start gap-2">
                <span className="text-white/30 mt-0.5">📍</span>
                <span className="text-[var(--color-brand-orange)/80] italic text-[12px]"><a href="https://maps.google.com/maps?cid=2650410679867385595" target="_blank" rel="noopener noreferrer">Satatima Plaza, Miller Road, Bompai Rd, Nassarawa, Kano, Nigeria</a></span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-white/40 text-[12.5px]">© {new Date().getFullYear()} Dandurgu Air Travel & Tours Ltd. All rights reserved.</p>
          <div className="flex gap-5 text-[12.5px]">
            <a href={pathForPage["privacy"]} onClick={(event) => { event.preventDefault(); go("privacy"); }} className="text-white/40 hover:text-white/70 transition-colors">Privacy Policy</a>
            <a href={pathForPage["terms"]} onClick={(event) => { event.preventDefault(); go("terms"); }} className="text-white/40 hover:text-white/70 transition-colors">Terms & Conditions</a>
            <a href={pathForPage["refund"]} onClick={(event) => { event.preventDefault(); go("refund"); }} className="text-white/40 hover:text-white/70 transition-colors">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
