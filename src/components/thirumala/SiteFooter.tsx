import Link from "next/link";

const capabilities = [
  "Hot Forged Components",
  "Machined Components",
  "Custom OEM Solutions",
  "End-to-End Manufacturing",
  "Quality & Inspection",
];

const company = ["About Us", "Certifications", "Industries Served", "Careers", "Contact Us"];

const resources = ["Request a Quote", "FAQs", "Supplier Information"];

export function SiteFooter() {
  return (
    <footer className="bg-[#0a0a0a] pt-20 text-white">
      <div className="mx-auto grid max-w-frame gap-14 px-6 md:grid-cols-2 md:px-[88px] lg:grid-cols-4">
        <div>
          <p className="font-inter text-3xl font-black text-brand-orange">TEW</p>
          <p className="mt-4 font-montserrat text-lg font-semibold">Thirumala Engineering Works</p>
          <p className="mt-4 font-poppins text-sm font-medium leading-relaxed text-white/70">
            Complete OEM manufacturing partner delivering hot forged and precision machined
            components for industrial and engineering businesses.
          </p>
          <p className="mt-6 font-poppins text-xs text-white/50">
            ISO-certified OEM manufacturing for industrial applications.
          </p>
        </div>
        <div>
          <h3 className="font-poppins text-sm font-semibold">Capabilities</h3>
          <ul className="mt-4 space-y-3">
            {capabilities.map((c) => (
              <li key={c}>
                <Link href="#capabilities" className="font-poppins text-sm text-white/70 hover:text-white">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-poppins text-sm font-semibold">Company</h3>
          <ul className="mt-4 space-y-3">
            {company.map((c) => (
              <li key={c}>
                <Link href="#" className="font-poppins text-sm text-white/70 hover:text-white">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-poppins text-sm font-semibold">Resources</h3>
          <ul className="mt-4 space-y-3">
            {resources.map((c) => (
              <li key={c}>
                <Link href="#quote" className="font-poppins text-sm text-white/70 hover:text-white">
                  {c}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 space-y-2 font-poppins text-sm text-white/70">
            <p>No. 18/152, Guindy Industrial Estate, Chennai – 600032.</p>
            <a href="tel:+918825717297" className="block hover:text-white">
              +91 88257 17297
            </a>
            <a href="mailto:info@thirumalaeng.com" className="block hover:text-white">
              info@thirumalaeng.com
            </a>
          </div>
        </div>
      </div>
      <div className="mt-16 border-t border-white/10">
        <div className="mx-auto flex max-w-frame flex-col gap-4 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-[88px]">
          <p className="font-poppins text-xs text-white/50">
            © {new Date().getFullYear()} Thirumala Engineering Works. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6 font-poppins text-xs text-white/50">
            <Link href="#" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-white">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-white">
              Cookie Settings
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
