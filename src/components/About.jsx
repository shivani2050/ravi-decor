
import { motion } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Award,
  Sparkles
} from "lucide-react";

const features = [
  "Modern False Ceiling Designs",
  "Premium Interior Solutions",
  "Creative & Custom Designs",
  "Quality Workmanship"
];

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-[#F5F1EB] py-24 md:py-32 overflow-hidden"
    >

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-2
        gap-16 lg:gap-24 items-center">

          {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >

            <div className="relative overflow-hidden">
              <motion.img
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                src="/images/about.jpg"
                alt=" Decor luxury interior design"
                className="w-full h-[420px] md:h-[580px]
                object-cover"
              />

              <div className="absolute inset-0
              bg-black/10" />
            </div>

            
{/* EXPERIENCE CARD */}
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.5, duration: 0.8 }}
  className="absolute -bottom-5 -right-2
  md:-right-5 bg-[#171717] text-white
  w-[155px] md:w-[175px] p-4 md:p-5
  shadow-xl z-10"
>
  <div className="flex items-center gap-2 mb-2">
    <Award
      size={23}
      className="text-[#C5A46D]"
    />

    <h3 className="heading-font text-2xl
    text-[#D6B77A]">
      Quality
    </h3>
  </div>

  <p className="text-[9px] md:text-[10px]
  text-gray-400 tracking-[2px] uppercase">
    In Every Detail
  </p>
</motion.div>


            {/* DECORATIVE LINE */}
            <div className="absolute -top-5 -left-5
            w-24 h-24 border-t border-l
            border-[#C5A46D]" />

          </motion.div>

          {/* RIGHT CONTENT */}
          <div className="pt-8 lg:pt-0">

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >

              <div className="flex items-center gap-3 mb-6">

                <span className="w-12 h-[1px]
                bg-[#C5A46D]" />

                <span className="text-[#A78650]
                text-xs tracking-[4px] uppercase">
                  About  Decor
                </span>

              </div>

              <h2 className="heading-font text-4xl
              md:text-5xl lg:text-[58px]
              leading-tight text-[#171717]">

                Creating Beautiful

                <span className="block text-[#B18D55] italic">
                  Spaces That Inspire.
                </span>

              </h2>

              <p className="text-gray-600 leading-8
              text-sm md:text-base mt-7">
                Welcome to Decor, your destination
                for modern false ceiling and interior
                decoration solutions.
              </p>

              <p className="text-gray-600 leading-8
              text-sm md:text-base mt-4">
                We focus on beautiful designs, thoughtful
                details and quality workmanship to
                transform residential and commercial
                spaces into elegant environments.
              </p>

            </motion.div>

            {/* FEATURES */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-2
              gap-5 mt-9"
            >

              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2
                    size={19}
                    className="text-[#B18D55] shrink-0"
                  />

                  <span className="text-sm text-[#333]
                  font-medium">
                    {feature}
                  </span>
                </div>
              ))}

            </motion.div>

            {/* BUTTON */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-10"
            >

              <a
                href="#services"
                className="inline-flex items-center gap-4
                bg-[#171717] text-white px-8 py-4
                text-xs tracking-widest uppercase
                font-semibold hover:bg-[#B18D55]
                transition-all duration-500 group"
              >

                Discover Our Services

                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-1
                  group-hover:-translate-y-1
                  transition-transform duration-300"
                />

              </a>

            </motion.div>

          </div>

        </div>

        {/* BOTTOM DECORATION */}
        <div className="mt-28 border-t
        border-[#D9D0C3] pt-8 flex items-center
        justify-between flex-wrap gap-4">

          <div className="flex items-center gap-3">
            <Sparkles className="text-[#B18D55]" />
            <span className="text-xs tracking-[3px]
            uppercase text-gray-500">
              Design With Purpose
            </span>
          </div>

          <span className="text-xs text-gray-500
          tracking-widest uppercase">
            Faridabad · Delhi NCR
          </span>

        </div>

      </div>

    </section>
  );
}
