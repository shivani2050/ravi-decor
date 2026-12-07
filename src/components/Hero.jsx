
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Play,
  ChevronDown
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden
      bg-[#171717] flex items-center"
    >

      {/* BACKGROUND IMAGE */}
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2.5,
          ease: "easeOut"
        }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.openai.com/static-rsc-4/v60IIOvz3_Cloe3cUZPE7ok-pUOxOWTAmC2fqtBbL3CCnjJzi59HxbEF7Pzm6H5gSw0OVn1uN9xa4clt9kana3uPDgj3kkT5sIjyTCbc3Zl3vxtK6U2wNQbgfdEyYw0__WAlFE6-OGeCWHXquuBK_IRRdbNaTYC1H5R0P8ZNMd2jQkOXbb2J7rdlqkqrhlEx?purpose=fullsize')"
        }}
      />

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-r
      from-black/90 via-black/65 to-black/20" />

      <div className="absolute inset-0 bg-black/20" />

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-[1400px]
      mx-auto w-full px-6 md:px-12 lg:px-20
      pt-28 pb-20">

        <div className="max-w-3xl">

          {/* SMALL LABEL */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex items-center gap-3 mb-7"
          >
            <span className="w-12 h-[1px] bg-[#C5A46D]" />

            <span className="text-[#D6B77A] text-xs
            md:text-sm tracking-[4px] uppercase">
              Premium Interior Design
            </span>
          </motion.div>

          {/* MAIN HEADING */}
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.7,
              duration: 1,
              ease: [0.22, 1, 0.36, 1]
            }}
            className="heading-font text-white
            text-5xl sm:text-6xl md:text-7xl
            lg:text-[88px] leading-[1.08]
            font-medium"
          >
            Transforming
            <br />

            <span className="text-[#D6B77A] italic">
              Spaces Into
            </span>

            <br />

            Timeless Elegance.
          </motion.h1>

          {/* DESCRIPTION */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="text-gray-300 text-sm
            md:text-base leading-8
            max-w-xl mt-7"
          >
            Discover beautiful false ceiling designs
            and premium interior solutions.
            We bring creativity, elegance and style
            to every space.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex flex-wrap items-center
            gap-4 mt-10"
          >

            <a
              href="#services"
              className="group flex items-center gap-4
              bg-[#C5A46D] text-[#171717]
              px-7 py-4 text-xs font-bold
              tracking-widest uppercase
              hover:bg-white transition-all duration-500"
            >
              Explore Services

              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1
                group-hover:-translate-y-1
                transition-transform duration-300"
              />
            </a>

            <a
              href="#projects"
              className="group flex items-center gap-3
              border border-white/40 text-white
              px-7 py-4 text-xs font-semibold
              tracking-widest uppercase
              hover:border-[#C5A46D]
              hover:text-[#D6B77A]
              transition-all duration-500"
            >
              <Play size={15} />

              View Projects
            </a>

          </motion.div>

          {/* LOCATION */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="mt-14 text-gray-400
            text-xs tracking-[2px] uppercase"
          >
            Faridabad · Ballabhgarh · Delhi NCR
          </motion.div>

        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{
          opacity: { delay: 2 },
          y: {
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className="absolute bottom-8 left-1/2
        -translate-x-1/2 z-10 flex flex-col
        items-center gap-2 text-white/70"
      >
        <span className="text-[9px] tracking-[4px]">
          SCROLL
        </span>

        <ChevronDown size={20} />
      </motion.a>

      {/* SIDE DECORATION */}
      <div className="hidden xl:block absolute
      right-10 bottom-12 z-10">
        <span className="text-white/60 text-[10px]
        tracking-[4px] [writing-mode:vertical-rl]">
            DECOR · INTERIOR EXCELLENCE
        </span>
      </div>

    </section>
  );
}
