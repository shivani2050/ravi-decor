
import { motion } from "motion/react";
import {
  Award,
  Lightbulb,
  Palette,
  ShieldCheck,
  Ruler,
  HeartHandshake
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Creative Designs",
    description:
      "Unique and modern ceiling and interior designs tailored to your space.",
    icon: Lightbulb
  },
  {
    number: "02",
    title: "Quality Workmanship",
    description:
      "Careful attention to finishing, detailing and execution at every stage.",
    icon: Award
  },
  {
    number: "03",
    title: "Custom Solutions",
    description:
      "Design solutions planned around your preferences and requirements.",
    icon: Palette
  },
  {
    number: "04",
    title: "Attention To Detail",
    description:
      "We focus on the small details that make an interior look complete.",
    icon: Ruler
  },
  {
    number: "05",
    title: "Reliable Approach",
    description:
      "Clear communication and a thoughtful approach throughout the project.",
    icon: ShieldCheck
  },
  {
    number: "06",
    title: "Customer Focus",
    description:
      "Your ideas and satisfaction remain important throughout the work.",
    icon: HeartHandshake
  }
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative bg-[#171717] py-24 md:py-32 overflow-hidden"
    >

      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 right-0
      w-80 h-80 bg-[#C5A46D]/5
      rounded-full blur-[100px]" />

      <div className="max-w-[1440px] mx-auto
      px-6 md:px-12 relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >

          <div className="flex justify-center
          items-center gap-3 mb-6">

            <span className="w-10 h-px bg-[#C5A46D]" />

            <span className="text-[#C5A46D]
            text-xs tracking-[4px] uppercase">
              The   Decor Difference
            </span>

            <span className="w-10 h-px bg-[#C5A46D]" />

          </div>

          <h2 className="heading-font text-white
          text-4xl md:text-6xl lg:text-7xl">
            Why Choose
            <span className="block text-[#C5A46D] italic">
                Decor?
            </span>
          </h2>

          <p className="text-gray-400 max-w-xl
          mx-auto text-sm leading-7 mt-6">
            We combine creative thinking, thoughtful
            planning and quality workmanship to
            transform your spaces.
          </p>

        </motion.div>

        {/* FEATURE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2
        lg:grid-cols-3 gap-5">

          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: (index % 3) * 0.12
                }}
                className="group relative p-7 md:p-9
                rounded-xl border border-white/10
                bg-white/[0.02]
                hover:bg-[#C5A46D]/[0.06]
                hover:border-[#C5A46D]/50
                transition-all duration-500"
              >

                {/* NUMBER */}
                <span className="absolute top-7 right-7
                text-white/20 text-xs tracking-widest
                group-hover:text-[#C5A46D]
                transition-colors">
                  / {item.number}
                </span>

                {/* ICON */}
                <div className="w-14 h-14 rounded-xl
                border border-[#C5A46D]/30
                flex items-center justify-center
                mb-8 group-hover:bg-[#C5A46D]
                transition-all duration-500">

                  <Icon
                    size={25}
                    strokeWidth={1.5}
                    className="text-[#C5A46D]
                    group-hover:text-[#171717]
                    transition-colors duration-500"
                  />

                </div>

                {/* CONTENT */}
                <h3 className="heading-font
                text-white text-2xl mb-4
                group-hover:text-[#D6B77A]
                transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="text-gray-400
                text-sm leading-7">
                  {item.description}
                </p>

                {/* BOTTOM LINE */}
                <div className="mt-8 h-px w-10
                bg-[#C5A46D]/50
                group-hover:w-full
                transition-all duration-700" />

              </motion.div>
            );
          })}

        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 text-center"
        >

          <p className="heading-font italic
          text-2xl md:text-4xl text-white">
            Your Space. Your Vision.
            <span className="text-[#C5A46D]">
              {" "}Our Craft.
            </span>
          </p>

          <p className="text-gray-500
          text-xs tracking-[3px] uppercase mt-5">
              Decor · Faridabad · Delhi NCR
          </p>

        </motion.div>

      </div>

    </section>
  );
}
