import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { IMAGES } from '@/components/aura/clinic';
import { Image } from '@/components/ui/image';
import { cn } from '@/lib/utils';

const ROOMS = [
  {
    src: IMAGES.architecture,
    alt: 'Dental Villa building exterior and open parking in Balkhu, Kathmandu',
    caption: 'Clinic exterior & dedicated parking (Balkhu–Kuleshwor Road)',
  },
  {
    src: IMAGES.lounge,
    alt: 'Dental Villa reception desk and waiting lounge',
    caption: 'Warm reception & patient lounge',
  },
  {
    src: IMAGES.operatory,
    alt: 'Dental Villa treatment operatory with overhead surgical lighting',
    caption: 'Main treatment operatory',
  },
  {
    src: IMAGES.clinician,
    alt: 'Dental Villa clinical suite equipped with dental X-ray',
    caption: 'Diagnostic & X-ray clinical suite',
  },
];

const GALLERY_PHOTOS = [
  { src: '/images/gallery/gallery-01.jpg', caption: 'Dental Villa exterior & building entrance', fit: 'cover' },
  { src: '/images/gallery/gallery-02.jpg', caption: 'Main glass entrance & wood-paneled lobby', fit: 'cover' },
  { src: '/images/gallery/gallery-03.jpg', caption: 'Dental Villa reception desk & lounge', fit: 'cover' },
  { src: '/images/gallery/gallery-04.jpg', caption: 'Modern dental operatory & treatment chair', fit: 'cover' },
  { src: '/images/gallery/gallery-05.jpg', caption: 'Multi-chair treatment suite with surgical lighting', fit: 'cover' },
  { src: '/images/gallery/gallery-06.jpg', caption: 'Consultant consultation & diagnosis room', fit: 'cover' },
  { src: '/images/gallery/gallery-07.jpg', caption: 'Private specialist office & patient seating', fit: 'cover' },
  { src: '/images/gallery/gallery-08.jpg', caption: 'Doctor consultation lounge', fit: 'cover' },
  { src: '/images/gallery/gallery-09.jpg', caption: 'Consultation suite interior', fit: 'cover' },
  { src: '/images/gallery/gallery-10.jpg', caption: 'Dental Villa street-facing entrance & open parking', fit: 'cover' },
  { src: '/images/gallery/gallery-11.jpg', caption: 'Dr. Sanjay P. Gupta & Dr. Shristi Rauniyar at entrance', fit: 'top' },
  { src: '/images/gallery/gallery-12.jpg', caption: 'Lead clinicians in the Balkhu reception', fit: 'top' },
  { src: '/images/gallery/gallery-13.jpg', caption: 'Dental Villa doctors and clinical nursing team', fit: 'top' },
  { src: '/images/gallery/gallery-14.jpg', caption: 'Dental Villa clinical team outside the clinic', fit: 'top' },
  { src: '/images/gallery/gallery-15.jpg', caption: 'Dental Villa clinic services & specialist overview', fit: 'contain' },
  { src: '/images/gallery/gallery-16.jpg', caption: 'Orthodontic & specialty dental care information', fit: 'contain' },
  { src: '/images/gallery/gallery-17.jpg', caption: 'Dental Villa evening exterior signage', fit: 'cover' },
  { src: '/images/gallery/gallery-18.jpg', caption: 'Front reception desk & patient magazines', fit: 'cover' },
  { src: '/images/gallery/gallery-19.jpg', caption: 'Clinic frontage & parking courtyard', fit: 'cover' },
  { src: '/images/gallery/gallery-20.jpg', caption: 'Waiting area & reception seating', fit: 'cover' },
  { src: '/images/gallery/gallery-21.jpg', caption: 'Sterile PPE & universal infection control protocol', fit: 'top' },
  { src: '/images/gallery/gallery-22.jpg', caption: 'Patient waiting room & glass partition', fit: 'cover' },
  { src: '/images/gallery/gallery-23.jpg', caption: 'Second reception desk & branded backdrop', fit: 'top' },
  { src: '/images/gallery/gallery-24.jpg', caption: 'Patient lounge with educational orthodontic charts', fit: 'cover' },
  { src: '/images/gallery/gallery-25.jpg', caption: 'Clinicians in full protective sterilization gear', fit: 'top' },
  { src: '/images/gallery/gallery-26.jpg', caption: 'Dedicated open parking space inside clinic compound', fit: 'cover' },
  { src: '/images/gallery/gallery-27.jpg', caption: 'Location route map — Balkhu, Kuleshwor Road', fit: 'contain' },
];

export default function StudioTour({ open, onOpenChange }) {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const handleOpenChange = (next) => {
    if (!next) setSelectedIdx(null);
    onOpenChange(next);
  };

  const activePhoto = selectedIdx !== null ? GALLERY_PHOTOS[selectedIdx] : null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[88vh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-[1.75rem] border-line/60 bg-card p-0 sm:rounded-[1.75rem]">
        <DialogHeader className="space-y-2 px-6 pr-14 pt-7 sm:px-8 sm:pr-16">
          <DialogTitle className="font-heading text-xl tracking-tight text-foreground">
            Inside Dental Villa, Balkhu
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
            Our newly constructed clinic building near Nepal SBI Bank — with open parking, modern operatories, and full clinic photo gallery.
          </DialogDescription>
        </DialogHeader>

        {/* Featured 4 rooms */}
        <div className="grid gap-3 px-6 pt-5 sm:grid-cols-2 sm:px-8">
          {ROOMS.map((room) => (
            <figure key={room.caption} className="overflow-hidden rounded-2xl border border-line/60">
              <div className="aspect-[4/3] w-full">
                <Image
                  src={room.src}
                  alt={room.alt}
                  fittingType="fill"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs text-muted-foreground">
                {room.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Lightbox preview when a gallery photo is selected */}
        {activePhoto && (
          <div className="mx-6 mt-6 rounded-2xl border border-primary/25 bg-secondary/40 p-4 sm:mx-8">
            <div className="mb-3 flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-foreground">
                Photo {selectedIdx + 1} of {GALLERY_PHOTOS.length} — {activePhoto.caption}
              </p>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIdx((selectedIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
                  }
                  aria-label="Previous photo"
                  className="glass-panel flex h-8 w-8 items-center justify-center rounded-full text-foreground hover:bg-background"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % GALLERY_PHOTOS.length)}
                  aria-label="Next photo"
                  className="glass-panel flex h-8 w-8 items-center justify-center rounded-full text-foreground hover:bg-background"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Close preview"
                  className="glass-panel flex h-8 w-8 items-center justify-center rounded-full text-foreground hover:bg-background"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="flex max-h-[55vh] items-center justify-center overflow-hidden rounded-xl bg-background">
              <img
                src={activePhoto.src}
                alt={activePhoto.caption}
                className="max-h-[55vh] w-auto object-contain"
              />
            </div>
          </div>
        )}

        {/* Complete gallery section from dentalvilla.com/gallery.html */}
        <div className="mt-6 border-t border-border px-6 pb-8 pt-6 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary">
                Clinic Photo Gallery
              </p>
              <h3 className="mt-1 font-heading text-lg tracking-tight text-foreground">
                All {GALLERY_PHOTOS.length} photos from Dental Villa
              </h3>
            </div>
            <span className="text-xs text-muted-foreground">Click any photo to enlarge</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={cn(
                  'group overflow-hidden rounded-2xl border bg-background text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-aura',
                  selectedIdx === idx ? 'border-primary ring-2 ring-primary/30' : 'border-line/60',
                )}
              >
                <div
                  className={cn(
                    'aspect-[4/3] w-full overflow-hidden',
                    photo.fit === 'contain' ? 'bg-white p-1.5' : 'bg-secondary/40',
                  )}
                >
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className={cn(
                      'h-full w-full transition-transform duration-300 group-hover:scale-[1.03]',
                      photo.fit === 'contain'
                        ? 'object-contain'
                        : photo.fit === 'top'
                          ? 'object-cover object-top'
                          : 'object-cover',
                    )}
                  />
                </div>
                <p className="line-clamp-1 px-3 py-2 text-[0.7rem] text-muted-foreground">
                  {photo.caption}
                </p>
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
