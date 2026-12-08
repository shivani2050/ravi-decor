
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111111] pt-20 pb-8 border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

          {/* BRAND */}
          <div>
            <h2 className="heading-font text-3xl text-white">
              RAVI <span className="text-[#C5A46D]">DECOR</span>
            </h2>

            <p className="text-gray-400 text-sm leading-7 mt-6 max-w-xs">
              Transforming ordinary spaces into beautiful and elegant interiors
              with creativity and quality workmanship.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-7">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              {[
                ["Home", "#home"],
                ["About Us", "#about"],
                ["Services", "#services"],
                ["Gallery", "#gallery"],
                ["Contact", "#contact"],
              ].map(([name, link]) => (
                <li key={name}>
                  <a
                    href={link}
                    className="hover:text-[#C5A46D] transition-colors"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-7">
              Our Services
            </h3>

            <ul className="space-y-4 text-sm text-gray-400">
              <li>Interior Design</li>
              <li>False Ceiling</li>
              <li>Modern Ceiling Design</li>
              <li>Wall Decoration</li>
              <li>Customized Interiors</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-7">
              Contact Us
            </h3>

            <div className="space-y-5 text-sm text-gray-400">

              {/* LOCATION */}
              <div className="flex gap-3 items-start">
                <MapPin
                  size={19}
                  className="text-[#C5A46D] shrink-0 mt-1"
                />

                <span className="leading-7">
                  Shop No. 20, Tigaon Road, Near Ambedkar Chowk,
                  Opposite Aggarwal College, Bohra Enclave East,
                  Brahman Wara, Sector 1, Ballabhgarh,
                  Faridabad, Haryana – 121004, India.
                </span>
              </div>

              {/* PHONE */}
              <div className="flex gap-3 items-center">
                <Phone
                  size={19}
                  className="text-[#C5A46D] shrink-0"
                />

                <a
                  href="tel:+918285926261"
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  82859 26261
                </a>
              </div>

              {/* EMAIL */}
              <div className="flex gap-3 items-start">
                <Mail
                  size={19}
                  className="text-[#C5A46D] shrink-0 mt-1"
                />

                <a
                  href="mailto:r.ravikumar070791@gmail.com"
                  className="hover:text-[#C5A46D] transition-colors break-all"
                >
                  r.ravikumar070791@gmail.com
                </a>
              </div>

            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-[#C5A46D] text-sm mt-7 hover:gap-4 transition-all"
            >
              Get In Touch
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 pt-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-xs text-center">
            © {new Date().getFullYear()} Ravi Decor. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-xs tracking-wider">
            Designed with Creativity & Craftsmanship
          </p>

        </div>
      </div>
    </footer>
  );
}
