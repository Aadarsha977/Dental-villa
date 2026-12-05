import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from '@/components/aura/SectionHeading';
import StatCounter from '@/components/aura/StatCounter';
import { IMAGES } from '@/components/aura/clinic';
import { Image } from '@/components/ui/image';

const STATS = [
  { value: 6, suffix: ' Specialists', label: 'MDS & Senior Dental Surgeons Under One Roof' },
  { display: 'Free', label: 'Initial Consultation & Wi-Fi' },
  { display: 'Open 7 Days', label: 'Sun–Fri 8AM–7PM · Sat 8AM–1PM' },
];

export default function Philosophy() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'start 32%'] });
  // Rectangular mask expands from the centre outward as the photo scrolls into view.
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(0 50% 0 50%)', 'inset(0 0% 0 0%)']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section id="philosophy" className="relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <SectionHeading
            eyebrow="Dental Home for Dental Excellence"
            title="Specialist care in a calm, family-friendly clinic."
            lead="Dental Villa was established by a team of qualified and experienced dental specialists committed to safe, sterile, and affordable oral health care. From consultant-led braces to painless root canals, every visit puts your comfort first."
          />
          <motion.div
            ref={ref}
            style={{ clipPath: clip }}
            className="overflow-hidden rounded-[2.25rem] border border-line/60"
          >
            <motion.div style={{ scale }} className="aspect-[3/4] w-full">
              <Image
                src={IMAGES.teamHero}
                alt="Dr. Sanjay P. Gupta and Dr. Shristi Rauniyar (Gupta) at Dental Villa reception"
                fittingType="fill"
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-10 border-t border-border pt-12 sm:grid-cols-3 sm:gap-8">
          {STATS.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}