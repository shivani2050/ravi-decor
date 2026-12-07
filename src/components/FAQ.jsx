import { useState } from "react";
import { motion } from "motion/react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What services does   Decor provide?",
    answer:
      "We provide interior design, false ceiling, modern ceiling designs and customized interior decoration solutions."
  },
  {
    question: "Do you provide customized interior designs?",
    answer:
      "Yes, we create customized designs according to your space, preferences and requirements."
  },
  {
    question: "Do you provide services in Delhi NCR?",
    answer:
      "Yes,  Decor provides interior and decoration services across Faridabad, Delhi NCR and nearby areas."
  },
  {
    question: "How can I get a project quotation?",
    answer:
      "You can contact our team through the contact form or phone to discuss your requirements and get a quotation."
  },
  {
    question: "How long does an interior project take?",
    answer:
      "Project timelines depend on the size, design and complexity of the work. We discuss the estimated timeline before starting."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-[#F5F1E9] py-24 md:py-32">

      <div className="max-w-5xl mx-auto px-6 md:px-12">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#A88750] text-xs tracking-[4px] uppercase">
            Got Questions?
          </span>

          <h2 className="heading-font text-[#171717] text-4xl md:text-6xl mt-5">
            Frequently Asked
            <span className="block italic text-[#A88750]">
              Questions
            </span>
          </h2>
        </motion.div>

        <div className="space-y-4">

          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-[#C5A46D]/30 rounded-xl overflow-hidden bg-white"
            >

              <button
                onClick={() =>
                  setActiveIndex(activeIndex === index ? -1 : index)
                }
                className="w-full flex items-center justify-between gap-5 p-6 text-left"
              >

                <span className="heading-font text-lg md:text-xl text-[#171717]">
                  {faq.question}
                </span>

                {activeIndex === index ? (
                  <Minus className="text-[#A88750] shrink-0" />
                ) : (
                  <Plus className="text-[#A88750] shrink-0" />
                )}

              </button>

              {activeIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-500 text-sm leading-7">
                    {faq.answer}
                  </p>
                </div>
              )}

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}