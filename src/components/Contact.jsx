
import { motion } from "motion/react";
import {
  MapPin,
  Phone,
  Mail,
  Send
} from "lucide-react";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Location",
    value: "Shop No. 20, Tigaon Road, Near Ambedkar Chowk, Opposite Aggarwal College, Bohra Enclave East, Brahman Wara, Sector 1, Ballabhgarh, Faridabad, Haryana – 121004, India."
  },
  {
    icon: Phone,
    title: "Phone Number",
    value: "82859 26261",
    link: "tel:+918285926261"
  },
  {
    icon: Mail,
    title: "Email Address",
    value: "r.ravikumar070791@gmail.com",
    link: "mailto:r.ravikumar070791@gmail.com"
  }
];

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your form is ready for backend integration.");
  };

  return (
    <section
      id="contact"
      className="bg-[#171717] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#C5A46D] text-xs tracking-[4px] uppercase">
            Get In Touch
          </span>

          <h2 className="heading-font text-white text-4xl md:text-6xl mt-5">
            Let's Create
            <span className="block italic text-[#C5A46D]">
              Something Beautiful
            </span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto text-sm leading-7">
            Have a project in mind? Contact us and let's discuss
            how we can transform your space.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

          {/* CONTACT DETAILS */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <h3 className="heading-font text-white text-3xl mb-4">
                Let's Talk About Your Project
              </h3>

              <p className="text-gray-400 text-sm leading-7 max-w-md">
                We are here to help you create beautiful and
                functional spaces with thoughtful designs.
              </p>
            </div>

            {contactDetails.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="flex items-center gap-5 group"
                >
                  <div className="w-14 h-14 rounded-xl border border-[#C5A46D]/30 flex items-center justify-center shrink-0 group-hover:bg-[#C5A46D] transition-all duration-300">
                    <Icon
                      className="text-[#C5A46D] group-hover:text-[#171717] transition-colors"
                      size={23}
                    />
                  </div>

                  <div>
                    <h4 className="text-white text-sm font-semibold">
                      {item.title}
                    </h4>

                    {item.link ? (
  <a
    href={item.link}
    className="text-gray-400 text-sm mt-2 block hover:text-[#C5A46D] transition-colors"
  >
    {item.value}
  </a>
) : (
  <p className="text-gray-400 text-sm mt-2 leading-7 max-w-md">
    {item.value}
  </p>
)}
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* CONTACT FORM */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            onSubmit={handleSubmit}
            className="bg-white/[0.04] border border-white/10 rounded-2xl p-7 md:p-10 space-y-6"
          >

            <div>
              <label htmlFor="name" className="text-gray-300 text-sm block mb-2">
                Your Name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your name"
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 text-white placeholder:text-gray-500 outline-none focus:border-[#C5A46D] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-gray-300 text-sm block mb-2">
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 text-white placeholder:text-gray-500 outline-none focus:border-[#C5A46D] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="phone" className="text-gray-300 text-sm block mb-2">
                Phone Number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 text-white placeholder:text-gray-500 outline-none focus:border-[#C5A46D] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="text-gray-300 text-sm block mb-2">
                Your Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="4"
                placeholder="Tell us about your project..."
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-4 text-white placeholder:text-gray-500 outline-none focus:border-[#C5A46D] resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#C5A46D] text-[#171717] py-4 rounded-lg font-semibold flex items-center justify-center gap-3 hover:bg-[#D6B77A] hover:shadow-lg transition-all duration-300"
            >
              Send Message
              <Send size={18} />
            </button>

          </motion.form>

        </div>
      </div>
    </section>
  );
}
