import React from 'react';
import SectionHeading from '@/components/aura/SectionHeading';
import TiltCard from '@/components/aura/TiltCard';

const SERVICES = [
  {
    eyebrow: 'Orthodontics',
    title: 'Braces & Clear Aligners',
    body: 'Managed directly by NMC-registered Consultant Orthodontists (MDS) for predictable, on-schedule smile alignment.',
  },
  {
    eyebrow: 'Implants & Prosthetics',
    title: 'Dental Implants, Crowns & Bridges',
    body: 'Permanent tooth replacement, dentures, and lifelike ceramic restorations planned by prosthodontic & surgical specialists.',
  },
  {
    eyebrow: 'Endodontics',
    title: 'Root Canal & Tooth Fillings',
    body: 'Gentle tooth-saving RCTs and natural-shade fillings using modern anaesthesia and international-grade materials.',
  },
  {
    eyebrow: 'Surgery & Hygiene',
    title: 'Oral Surgery, Scaling & Whitening',
    body: 'Impacted wisdom tooth extractions, periodontal gum care, pediatric dentistry, and safe teeth whitening.',
  },
];

const FOOTER = {
  href: '#journey',
  label: 'Learn our visit flow & care standards →',
};

export default function CoreServices() {
  return (
    <section id="services" className="relative py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Core Services"
          title="Four pillars of specialist, affordable dental care."
          lead="Every treatment at Dental Villa is matched to its dedicated MDS consultant—combining universal sterilization with transparent pricing."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <TiltCard
              key={service.title}
              index={index}
              {...service}
              footerHref={FOOTER.href}
              footerLabel={FOOTER.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}