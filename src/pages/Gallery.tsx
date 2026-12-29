import { useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { BlobGreen, BlobLilac, BlobBlue } from '../components/Blobs';

const photos = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/6560273/pexels-photo-6560273.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/6560273/pexels-photo-6560273.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Spa treatment room with soft candlelight and herbal arrangement',
    category: 'Spaces',
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/17890769/pexels-photo-17890769.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/17890769/pexels-photo-17890769.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Warm herbal bowl with fresh botanicals for a wrap treatment',
    category: 'Treatments',
  },
  {
    id: 3,
    src: 'https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/12115040/pexels-photo-12115040.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Facial treatment using botanical serums and gentle massage',
    category: 'Treatments',
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/6724507/pexels-photo-6724507.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/6724507/pexels-photo-6724507.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Serene spa waiting area with massage tincture, linen towel, and fresh flowers',
    category: 'Spaces',
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/1138746/pexels-photo-1138746.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/1138746/pexels-photo-1138746.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Tinctures, massage oils, and apothecary on a wooden shelf',
    category: 'Botanicals',
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/31690582/pexels-photo-31690582.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/31690582/pexels-photo-31690582.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Hot stone preparation for a hot stone massage treatment',
    category: 'Treatments',
  },
  {
    id: 7,
    src: 'https://images.pexels.com/photos/17152661/pexels-photo-17152661.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/17152661/pexels-photo-17152661.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Sunlit forest path leading to the spa entrance',
    category: 'Nature',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=400&h=300&fit=crop&auto=format',
    alt: 'Quiet woodland meditation space framed by native shrubs and cedar cabins',
    category: 'Nature',
  },
  {
    id: 9,
    src: 'https://images.pexels.com/photos/6620860/pexels-photo-6620860.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/6620860/pexels-photo-6620860.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Stone bathtub for after-treatment release and relaxation',
    category: 'Spaces',
  },
  {
    id: 10,
    src: 'https://images.pexels.com/photos/36077580/pexels-photo-36077580.jpeg?w=700&h=520&fit=crop&auto=format',
    thumb:
      'https://images.pexels.com/photos/36077580/pexels-photo-36077580.jpeg?w=400&h=300&fit=crop&auto=format',
    alt: 'Private hot coal sauna room with skylight',
    category: 'Spaces',
  },
];

const categories = ['All', 'Spaces', 'Treatments', 'Botanicals', 'Nature'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<(typeof photos)[0] | null>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const dialog = lightboxRef.current;
    const closeButton = dialog?.querySelector<HTMLButtonElement>(
      "button[aria-label='Close image']",
    );
    closeButton?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        setLightbox(null);
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])",
        ),
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      openerRef.current?.focus();
    };
  }, [lightbox]);

  const filtered =
    activeCategory === 'All' ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <>
      <Helmet>
        <title>Gallery | Serenova Spa</title>
        <meta
          name="description"
          content="Serenova Spa - Gallery of images showcasing our spaces, treatments, botanicals we use, meditation garden and other outdoor natural elements."
        />
        <meta property="og:title" content="Gallery | Serenova Spa" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="relative overflow-hidden" inert={Boolean(lightbox)}>
        <BlobGreen className="absolute -top-16 -right-16 w-64 h-64 pointer-events-none opacity-50" />
        <BlobLilac className="absolute top-60 -left-20 w-72 h-72 pointer-events-none opacity-40" />

        {/* Header */}
        <section className="site-intro py-20 text-center relative">
          <div className="max-w-2xl mx-auto px-6">
            <p
              className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
              style={{ color: 'var(--primary)' }}
            >
              Our World
            </p>
            <h1
              className="font-serif text-5xl font-semibold mb-4"
              style={{ color: 'var(--foreground)' }}
            >
              A glimpse inside
            </h1>
            <p className="text-base leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
              From our forest-side treatment rooms to the botanicals we grow in-house — step into
              the world of Serenova.
            </p>
          </div>
        </section>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 flex-wrap px-6 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
              style={{
                backgroundColor: activeCategory === cat ? 'var(--primary)' : 'var(--surface-lilac)',
                color: activeCategory === cat ? 'white' : 'var(--muted-foreground)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="gallery-container columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((photo) => (
              <button
                key={photo.id}
                type="button"
                className="break-inside-avoid rounded-2xl overflow-hidden cursor-pointer group relative block w-full border-0 p-0 text-left"
                aria-label={`View image: ${photo.alt}`}
                onClick={(event) => {
                  openerRef.current = event.currentTarget;
                  setLightbox(photo);
                }}
                style={{ backgroundColor: 'var(--muted)' }}
              >
                <img
                  src={photo.thumb}
                  alt={photo.alt}
                  width={400}
                  height={300}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackApplied) return;
                    img.dataset.fallbackApplied = '1';
                    img.src = photo.src;
                  }}
                />
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                  style={{
                    background: 'linear-gradient(to top, rgba(58,48,40,0.55), transparent)',
                  }}
                >
                  <span className="text-white text-xs font-semibold tracking-wide">
                    {photo.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center py-16" style={{ color: 'var(--muted-foreground)' }}>
              No images in this category yet.
            </p>
          )}
        </section>

        {/* Lightbox */}
        {lightbox && (
          <dialog
            ref={lightboxRef}
            open
            aria-modal="true"
            aria-label={`Image preview: ${lightbox.alt}`}
            className="fixed inset-0 z-50 m-0 flex h-full w-full max-h-none max-w-none items-center justify-center border-0 bg-transparent p-6"
          >
            <button
              type="button"
              aria-label="Close image preview"
              className="absolute inset-0 h-full w-full cursor-default border-0"
              style={{
                backgroundColor: 'rgba(30,22,18,0.85)',
                backdropFilter: 'blur(8px)',
              }}
              onClick={() => setLightbox(null)}
            />
            <div className="relative z-10 w-full max-w-4xl">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                width={700}
                height={520}
                decoding="async"
                className="w-full aspect-[700/520] max-h-[80vh] w-auto mx-auto rounded-2xl object-cover"
              />
              <p className="text-center mt-4 text-sm text-white opacity-80">{lightbox.alt}</p>
              <button
                type="button"
                aria-label="Close image"
                onClick={() => setLightbox(null)}
                className="absolute -top-4 -right-4 w-9 h-9 rounded-full flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: 'var(--primary-strong)', color: 'white' }}
              >
                ×
              </button>
            </div>
          </dialog>
        )}

        <BlobBlue className="absolute bottom-20 right-0 w-56 h-56 pointer-events-none opacity-40" />
      </div>
    </>
  );
}
