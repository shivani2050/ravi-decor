
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "Luxury Living Room",
    category: "False Ceiling",
    location: "Faridabad",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200",
    size: "large"
  },
  {
    id: "02",
    title: "Modern Bedroom",
    category: "Home Interior",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000",
    size: "normal"
  },
  {
    id: "03",
    title: "Elegant Interior",
    category: "Wall Design",
    location: "Ballabhgarh",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
    size: "normal"
  },
  {
    id: "04",
    title: "Premium Living Space",
    category: "Home Interior",
    location: "Faridabad",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
    size: "normal"
  },
  {
    id: "05",
    title: "Contemporary Workspace",
    category: "Commercial",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200",
    size: "large"
  },
  {
    id: "06",
    title: "Designer Bedroom",
    category: "False Ceiling",
    location: "Ballabhgarh",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000",
    size: "normal"
  }
];

const categories = [
  "All",
  "False Ceiling",
  "Home Interior",
  "Wall Design",
  "Commercial"
];

export default function Projects() {
  const [active, setActive] = useState("All");

  const filteredProjects =
    active === "All"
      ? projects
      : projects.filter(
          (project) => project.category === active
        );

  return (
    <section
      id="projects"
      className="bg-[#F5F1EB] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row
          justify-between lg:items-end gap-8 mb-12"
        >
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-px bg-[#B18D55]" />
              <span className="text-[#B18D55]
              text-xs tracking-[4px] uppercase">
                Our Portfolio
              </span>
            </div>

            <h2 className="heading-font text-5xl
            md:text-6xl lg:text-7xl text-[#171717]">
              Selected
              <span className="block text-[#B18D55] italic">
                Projects.
              </span>
            </h2>
          </div>

          <p className="text-gray-600 text-sm
          leading-7 max-w-sm">
            Explore our collection of interior
            spaces, false ceiling designs and
            creative decoration projects.
          </p>
        </motion.div>

        {/* FILTER BUTTONS */}
        <div className="flex gap-3 overflow-x-auto
        pb-4 mb-10 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`shrink-0 px-5 py-3 text-xs
              tracking-wider transition-all duration-300
              border rounded-full ${
                active === category
                  ? "bg-[#171717] text-white border-[#171717]"
                  : "bg-transparent text-gray-600 border-gray-300 hover:border-[#B18D55] hover:text-[#B18D55]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2
          gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45 }}
                className="group"
              >

                {/* IMAGE */}
                <div className={`relative overflow-hidden
                rounded-xl bg-[#D9D0C3]
                ${project.size === "large"
                  ? "h-[300px] md:h-[430px]"
                  : "h-[300px] md:h-[360px]"
                }`}>

                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover
                    transition-transform duration-1000
                    group-hover:scale-110"
                  />

                  <div className="absolute inset-0
                  bg-gradient-to-t from-black/50
                  via-transparent to-black/10
                  opacity-70 group-hover:opacity-100
                  transition-opacity duration-500" />

                  <span className="absolute top-5 left-5
                  text-white text-xs tracking-[3px]">
                    / {project.id}
                  </span>

                  <div className="absolute top-5 right-5
                  bg-white/90 text-[#171717]
                  rounded-full px-4 py-2
                  text-[10px] tracking-wider uppercase">
                    {project.category}
                  </div>

                  <div className="absolute bottom-5
                  right-5 w-12 h-12 rounded-full
                  bg-[#C5A46D] flex items-center
                  justify-center text-black
                  group-hover:rotate-45
                  transition-transform duration-500">
                    <ArrowUpRight size={22} />
                  </div>

                </div>

                {/* PROJECT DETAILS */}
                <div className="flex justify-between
                items-start gap-4 mt-5 pb-5
                border-b border-[#D8D0C4]">

                  <div>
                    <h3 className="heading-font
                    text-2xl md:text-3xl text-[#171717]
                    group-hover:text-[#B18D55]
                    transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-gray-500
                    text-xs tracking-wider mt-2">
                      {project.location}
                    </p>
                  </div>

                  <span className="text-[#B18D55]
                  text-xs tracking-widest">
                    {project.id}
                  </span>

                </div>

              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* BOTTOM */}
        <div className="mt-16 text-center">
          <p className="heading-font italic
          text-2xl md:text-3xl text-[#171717]">
            Every Space Tells A Story.
          </p>

          <p className="text-gray-500 text-xs
          tracking-[3px] uppercase mt-3">
              Decor · Interior Excellence
          </p>
        </div>

      </div>
    </section>
  );
}
