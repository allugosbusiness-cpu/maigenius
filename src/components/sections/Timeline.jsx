import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import PhotoFrame from '../ui/PhotoFrame';
import { loveData } from '../../data/loveData';

export default function Timeline({ id }) {
  const items = loveData.timeline;

  return (
    <section id={id} className="section-spacer relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          heading="Our little story"
          subheading="The moments that brought us here"
          center
        />

        <div className="relative md:px-12">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blush/40" />

          {items.map((item, i) => {
            const ref = useRef(null);
            const isInView = useInView(ref, { once: true, amount: 0.15 });
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={item.id}
                ref={ref}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
                transition={{ duration: 0.7 }}
                className={`relative mb-24 md:mb-32 ${isLeft ? 'md:pr-[52%]' : 'md:pl-[52%]'}`}
              >
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full border-4 border-wine bg-white z-10 shadow-lg"
                  style={{ top: isLeft ? 'auto' : 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0.5 }}
                />

                <div className="relative">
                  <span className="inline-block px-3 py-1 rounded-full border border-wine/40 bg-white text-wine text-xs font-bold tracking-widest mb-2">
                    {item.date}
                  </span>
                  <h3 className="font-serif text-[clamp(1.25rem,3vw,1.75rem)] text-wine leading-tight mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-soft-charcoal/75 leading-relaxed">
                    {item.description}
                  </p>
                  {item.photo && (
                    <div className="mt-6">
                      <PhotoFrame src={item.photo} rotation={isLeft ? -3 : 3} />
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
