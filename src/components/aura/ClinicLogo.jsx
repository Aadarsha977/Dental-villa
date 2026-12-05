import React from 'react';
import { cn } from '@/lib/utils';
import { CONTACT } from './clinic';

/**
 * Official Dental Villa Emblem & Wordmark
 */
export function ClinicEmblem({ className = 'h-10 w-10' }) {
  return (
    <div
      className={cn(
        'relative flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-black/10 transition-transform duration-300 ease-out group-hover:scale-105',
        className,
      )}
    >
      <img
        src="/images/logo.jpg"
        alt={`${CONTACT.name} Logo`}
        className="h-full w-full object-contain"
        loading="eager"
      />
    </div>
  );
}

export default function ClinicLogo({
  variant = 'full',
  size = 'md',
  className,
  textColor = 'text-foreground',
  subColor = 'text-muted-foreground',
  showSub = true,
}) {
  const emblemSize =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-14 w-14' : 'h-9 w-9 sm:h-11 sm:w-11';

  if (variant === 'mark') {
    return <ClinicEmblem className={cn(emblemSize, className)} />;
  }

  return (
    <div className={cn('group flex items-center gap-2 sm:gap-3 select-none', className)}>
      <ClinicEmblem className={emblemSize} />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-sm font-semibold tracking-tight sm:text-[0.95rem]',
            textColor,
          )}
        >
          Dental Villa
        </span>
        <span className="mt-0.5 flex flex-col text-[0.46rem] font-semibold uppercase leading-[1.2] tracking-[0.08em] text-primary sm:text-[0.52rem] sm:tracking-[0.1em]">
          <span>Orthodontic Center and</span>
          <span>Speciality Dental Clinic</span>
        </span>
      </div>
      {showSub && (
        <div className="hidden flex-col justify-center border-l border-border/80 pl-3 leading-tight sm:flex">
          <span
            className={cn(
              'font-heading text-[0.68rem] font-semibold uppercase tracking-wider',
              textColor,
            )}
          >
            Balkhu, Kuleshwor Road
          </span>
          <span
            className={cn(
              'font-sans text-[0.58rem] font-medium uppercase tracking-[0.14em] text-primary',
              subColor,
            )}
          >
            Kathmandu • Open 7 Days
          </span>
        </div>
      )}
    </div>
  );
}
