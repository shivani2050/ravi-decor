
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "False Ceiling",
    subtitle: "GYPSUM • POP • PVC",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    description:
      "Modern and elegant ceiling designs for beautiful spaces."
  },
  {
    number: "02",
    title: "Lighting Design",
    subtitle: "LED • PROFILE • COVE",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    description:
      "Beautiful lighting solutions that transform your interiors."
  },
  {
    number: "03",
    title: "Wall Decoration",
    subtitle: "WPC • PVC • FLUTED",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
    description:
      "Creative wall panels and decorative finishes."
  },
  {
    number: "04",
    title: "Home Interior",
    subtitle: "LIVING • BEDROOM • KITCHEN",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    description:
      "Complete interior solutions designed around your lifestyle."
  },
  {
    number: "05",
    title: "Office Interior",
    subtitle: "OFFICE • SHOWROOM • SHOP",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    description:
      "Functional and sophisticated commercial spaces."
  },
  {
    number: "06",
    title: "Renovation Work",
    subtitle: "REPAIR • PAINT • FINISHING",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    description:
      "Refresh your existing space with quality finishing."
  }
];

export default function Services() {
  return (
    <section
      id="services"
      className="bg-[#171717] py-24 md:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row
          justify-between items-start md:items-end
          gap-8 mb-16"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-[#C5A46D]" />

              <span className="text-[#C5A46D]
              text-xs tracking-[4px] uppercase">
                What We Do
              </span>
            </div>

            <h2 className="heading-font text-white
            text-4xl md:text-6xl lg:text-7xl
            leading-tight">
              Our Premium
              <span className="block text-[#C5A46D] italic">
                Services.
              </span>
            </h2>
          </div>

          <p className="text-gray-400 text-sm
          leading-7 max-w-sm">
            From elegant false ceilings to complete
            interior transformations, we bring
            creativity and craftsmanship to every space.
          </p>
        </motion.div>

        {/* SERVICE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2
        lg:grid-cols-3 gap-6">

          {services.map((service, index) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: (index % 3) * 0.12
              }}
              className="group relative overflow-hidden
              rounded-xl bg-[#242424] cursor-pointer"
            >

              {/* IMAGE */}
              <div className="relative h-[330px]
              md:h-[380px] overflow-hidden">

                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover
                  transition-transform duration-700
                  ease-out group-hover:scale-110"
                />

                <div className="absolute inset-0
                bg-gradient-to-t from-black/90
                via-black/20 to-transparent
                opacity-90" />

                {/* NUMBER */}
                <span className="absolute top-5 left-5
                text-white/80 text-xs tracking-[3px]">
                  / {service.number}
                </span>

                {/* GOLD CORNER */}
                <div className="absolute top-0 right-0
                w-16 h-16 border-t-2 border-r-2
                border-[#C5A46D] opacity-0
                group-hover:opacity-100
                transition-opacity duration-500" />

                {/* CONTENT */}
                <div className="absolute bottom-0
                left-0 right-0 p-6">

                  <p className="text-[#D6B77A]
                  text-[9px] tracking-[3px] mb-3">
                    {service.subtitle}
                  </p>

                  <div className="flex items-center
                  justify-between gap-3">

                    <h3 className="heading-font
                    text-white text-2xl md:text-3xl">
                      {service.title}
                    </h3>

                    <div className="w-11 h-11
                    rounded-full border border-white/50
                    flex items-center justify-center
                    text-white group-hover:bg-[#C5A46D]
                    group-hover:border-[#C5A46D]
                    group-hover:text-black
                    transition-all duration-500">
                      <ArrowUpRight size={20} />
                    </div>

                  </div>

                  <div className="grid grid-rows-[0fr]
                  group-hover:grid-rows-[1fr]
                  transition-all duration-500">

                    <div className="overflow-hidden">
                      <p className="text-gray-300
                      text-xs leading-6 pt-3">
                        {service.description}
                      </p>
                    </div>

                  </div>

                </div>
              </div>

              {/* BOTTOM GOLD LINE */}
              <div className="h-[2px] w-0
              bg-[#C5A46D] group-hover:w-full
              transition-all duration-700" />

            </motion.div>
          ))}

        </div>

        {/* BOTTOM TEXT */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-16 pt-8 border-t
          border-white/10 flex flex-col md:flex-row
          justify-between gap-4"
        >
          <p className="text-gray-400 text-xs
          tracking-[2px] uppercase">
            Designed With Creativity. Built With Quality.
          </p>

          <p className="text-[#C5A46D] text-xs
          tracking-[2px] uppercase">
              Decor · Delhi NCR
          </p>
        </motion.div>

      </div>
    </section>
  );
}
