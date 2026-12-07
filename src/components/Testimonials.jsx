import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Faridabad",
    review:
      "Excellent interior work and beautiful designs. The finishing and detailing were impressive.",
  },
  {
    name: "Amit Verma",
    location: "Delhi NCR",
    review:
      "Very professional approach. The team understood our requirements and delivered a beautiful result.",
  },
  {
    name: "Neha Gupta",
    location: "Faridabad",
    review:
      "Amazing experience! The design and overall work made our space look elegant and modern.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#F5F1E9] py-24 md:py-32">

      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#A88750] text-xs tracking-[4px] uppercase">
            Client Experiences
          </span>

          <h2 className="heading-font text-[#171717] text-4xl md:text-6xl mt-5">
            What Our Clients
            <span className="block italic text-[#A88750]">
              Say About Us
            </span>
          </h2>

          <p className="text-gray-500 mt-5 max-w-xl mx-auto text-sm leading-7">
            Our clients' satisfaction inspires us to create beautiful spaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-white p-8 md:p-10 rounded-xl border border-[#C5A46D]/20 hover:shadow-xl transition-all duration-500"
            >

              <Quote size={35} className="text-[#C5A46D] mb-6" />

              <div className="flex gap-1 mb-5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    fill="#C5A46D"
                    color="#C5A46D"
                  />
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-7 mb-8">
                "{item.review}"
              </p>

              <div className="border-t border-gray-200 pt-5">
                <h3 className="heading-font text-xl text-[#171717]">
                  {item.name}
                </h3>

                <p className="text-xs text-gray-400 mt-2 tracking-wider uppercase">
                  {item.location}
                </p>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}