import React from 'react';
import { Clock, Globe, Mail, MapPin, ShieldCheck, Train } from 'lucide-react';
import ClinicLogo from '@/components/aura/ClinicLogo';
import { CONTACT, HOURS, MAPS_EMBED_SRC, MAPS_HREF, whatsappHref } from '@/components/aura/clinic';

const LINKS = [
  { label: 'Treatments', href: '#treatments' },
  { label: 'Safety & Care', href: '#approach' },
  { label: 'Patient Journey', href: '#journey' },
  { label: 'Transformations', href: '#transformations' },
  { label: 'Meet Our Specialists', href: '#team' },
  { label: 'Visit Us', href: '#visit' },
];

const DIRECTIONS_HREF =
  'https://www.google.com/maps/dir/?api=1&destination=' +
  encodeURIComponent('Dental Villa Orthodontic Center Balkhu Kuleshwor Road Kathmandu Nepal');

export default function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-24 border-t border-border pb-28 pt-16 sm:pb-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.6fr_1fr_1.1fr]">
          <div>
            <ClinicLogo size="lg" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-primary">
              {CONTACT.slogan}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Dental Villa- Orthodontic Center and Speciality Dental Clinic at Balkhu, Kuleshwor
              Road (Near Nepal SBI Bank), Kathmandu. Braces, implants, root canal therapy, oral
              surgery &amp; gentle family dentistry.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Facebook
              </a>
              <a
                href={CONTACT.social.officialWebsite}
                target="_blank"
                rel="noreferrer"
                className="glass-panel inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <Globe className="h-3 w-3" />
                dentalvilla.com
              </a>
            </div>
          </div>

          <nav className="grid content-start gap-3">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div>
            <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <Clock className="h-3.5 w-3.5 text-accent" /> Office hours
            </p>
            <dl className="mt-4 space-y-2">
              {HOURS.map((row) => (
                <div key={row.days} className="flex flex-col gap-0.5 text-xs text-muted-foreground">
                  <dt className="font-medium text-foreground/80">{row.days}</dt>
                  <dd>{row.time}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 space-y-1.5">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors duration-200 hover:text-primary"
              >
                WhatsApp / Viber: {CONTACT.phoneDisplay}
              </a>
              <div className="text-xs text-muted-foreground">
                Landline: {CONTACT.landlineDisplay}
              </div>
              <a
                href={`mailto:${CONTACT.email}`}
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
              >
                <Mail className="h-3 w-3" />
                {CONTACT.email}
              </a>
            </div>
          </div>

          <div>
            <p className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-accent" /> Contact Us
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {CONTACT.addressLine1}
              <br />
              {CONTACT.addressLine2}
            </p>
            <div className="mt-4 overflow-hidden rounded-2xl border border-border">
              <iframe
                title="Dental Villa Balkhu Kathmandu location map"
                src={MAPS_EMBED_SRC}
                className="h-44 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <a
                href={DIRECTIONS_HREF}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-primary"
              >
                <Train className="h-4 w-4 text-primary" />
                Directions
              </a>
              <a
                href={MAPS_HREF}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:text-primary"
              >
                <MapPin className="h-4 w-4 text-primary" />
                Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {CONTACT.name}.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-medium text-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              NMC Registered Specialists
            </span>
            <span>Free Consultation · Open Parking · Universal Sterilization</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
