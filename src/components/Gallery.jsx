
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    title: "Luxury Ceiling Design",
    category: "False Ceiling",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200"
  },
  {
    id: 2,
    title: "Modern Living Space",
    category: "Home Interior",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
  },
  {
    id: 3,
    title: "Elegant Wall Design",
    category: "Wall Decoration",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200"
  },
  {
    id: 4,
    title: "Premium Bedroom",
    category: "Home Interior",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200"
  },
  {
    id: 5,
    title: "Contemporary Interior",
    category: "Interior Design",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200"
  },
  {
    id: 6,
    title: "Modern Workspace",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200"
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="gallery"
      className="bg-[#171717] py-24 md:py-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >

          <div className="flex justify-center items-center
          gap-3 mb-6">

            <span className="w-10 h-px bg-[#C5A46D]" />

            <span className="text-[#C5A46D]
            text-xs tracking-[4px] uppercase">
              Visual Collection
            </span>

            <span className="w-10 h-px bg-[#C5A46D]" />

          </div>

          <h2 className="heading-font text-white
          text-5xl md:text-7xl">
            Our Creative
            <span className="block text-[#C5A46D] italic">
              Gallery.
            </span>
          </h2>

          <p className="text-gray-400 text-sm
          max-w-xl mx-auto mt-6 leading-7">
            Discover beautiful interior inspirations,
            elegant ceiling designs and creative
            decoration details.
          </p>

        </motion.div>

        {/* GALLERY GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2
        lg:grid-cols-3 gap-5">

          {galleryImages.map((item, index) => (
            <motion.button
              type="button"
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.7,
                delay: (index % 3) * 0.12
              }}
              onClick={() => setSelectedImage(item)}
              className={`relative group text-left
              overflow-hidden rounded-xl
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[#C5A46D]
              ${index === 0 || index === 5
                ? "lg:row-span-2 min-h-[300px] lg:min-h-[580px]"
                : "h-[300px]"
              }`}
            >

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full
                object-cover transition-transform
                duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0
              bg-gradient-to-t from-black/80
              via-transparent to-black/10
              opacity-70 group-hover:opacity-100
              transition-opacity duration-500" />

              {/* CATEGORY */}
              <span className="absolute top-5 left-5
              text-white text-[10px]
              tracking-[2px] uppercase
              bg-black/30 backdrop-blur-md
              px-4 py-2 rounded-full">
                {item.category}
              </span>

              {/* TITLE */}
              <div className="absolute bottom-0
              left-0 right-0 p-6
              flex items-end justify-between gap-3">

                <div>
                  <p className="text-[#D6B77A]
                  text-[10px] tracking-[3px] mb-2">
                    0{item.id} /  DECOR
                  </p>

                  <h3 className="heading-font
                  text-white text-2xl md:text-3xl">
                    {item.title}
                  </h3>
                </div>

                <div className="w-11 h-11 shrink-0
                rounded-full border border-white/60
                flex items-center justify-center
                text-white group-hover:bg-[#C5A46D]
                group-hover:text-black
                transition-all duration-500">
                  <ArrowUpRight size={20} />
                </div>

              </div>

            </motion.button>
          ))}

        </div>

        {/* FOOTER TEXT */}
        <div className="mt-16 pt-8
        border-t border-white/10
        text-center">

          <p className="heading-font italic
          text-2xl text-[#D6B77A]">
            Beauty Lives In Every Detail.
          </p>

          <p className="text-gray-500
          text-[10px] tracking-[3px]
          uppercase mt-3">
             Decor · Faridabad · Delhi NCR
          </p>

        </div>

      </div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]
            bg-black/95 flex items-center
            justify-center p-5 md:p-12"
            onClick={() => setSelectedImage(null)}
          >

            <button
              type="button"
              aria-label="Close image preview"
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6
              w-12 h-12 rounded-full
              bg-white/10 text-white
              flex items-center justify-center
              hover:bg-[#C5A46D] hover:text-black
              transition-all"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="max-w-5xl w-full"
              onClick={(event) => event.stopPropagation()}
            >

              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full max-h-[75vh]
                object-contain rounded-lg"
              />

              <div className="flex justify-between
              items-center mt-5 gap-4">

                <h3 className="heading-font
                text-white text-2xl">
                  {selectedImage.title}
                </h3>

                <span className="text-[#C5A46D]
                text-xs tracking-widest">
                  {selectedImage.category}
                </span>

              </div>

            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
