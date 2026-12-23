import { Link } from 'react-router';
import { Helmet } from 'react-helmet-async';
import { BlobBlue, BlobGreen, BlobLilac, BlobSmall } from '../components/Blobs';
import heroCollage from '../assets/Serenova-hero-collage.webp';

function IconHerbalWrap() {
  return (
    <svg viewBox="0 0 80 56" className="w-[6.5rem] h-[4.5rem]" aria-hidden="true">
      <path
        d="M8,36 Q6,20,20,14 Q34,8,48,16 Q62,10,70,22 Q78,34,66,42 Q54,50,38,48 Q22,50,12,44 Q6,40,8,36Z"
        fill="#F4F1E8"
        opacity="0.65"
      />
      <ellipse cx="40" cy="35" rx="22" ry="12" fill="#5F7A4C" opacity="0.8" />
      <path
        d="M28,35 Q32,22,40,20 Q48,22,52,35"
        fill="none"
        stroke="#2E4A34"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M36,20 Q38,12,40,10 Q42,12,40,20" fill="#4E6B3E" opacity="0.95" />
      <circle cx="40" cy="10" r="3.2" fill="#C47A5C" opacity="0.95" />
      <path
        d="M33,25 Q30,20,26,22"
        fill="none"
        stroke="#2E4A34"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M47,25 Q50,20,54,22"
        fill="none"
        stroke="#2E4A34"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconHotStone() {
  return (
    <svg
      viewBox="0 0 80 56"
      xmlns="http://w3.org"
      className="w-[6.5rem] h-[4.5rem]"
      aria-hidden="true"
    >
      <path
        d="M6,38 Q4,22,18,14 Q32,6,50,12 Q68,8,74,24 Q80,40,66,46 Q52,52,34,50 Q16,52,8,44 Q4,42,6,38Z"
        fill="#F4F1E8"
        opacity="0.6"
      />
      <ellipse cx="28" cy="36" rx="14" ry="9" fill="#33432B" opacity="0.85" />
      <ellipse cx="50" cy="38" rx="11" ry="7" fill="#4B5D42" opacity="0.85" />
      <ellipse cx="40" cy="30" rx="9" ry="5.5" fill="#5C5749" opacity="0.9" />
      <path
        d="M30,18 Q31,12,30,8"
        fill="none"
        stroke="#C47A5C"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M40,16 Q42,10,40,6"
        fill="none"
        stroke="#C47A5C"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M50,18 Q51,12,50,8"
        fill="none"
        stroke="#C47A5C"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

function IconFacial() {
  return (
    <svg
      viewBox="0 0 80 56"
      xmlns="http://w3.org"
      className="w-[6.5rem] h-[4.5rem]"
      aria-hidden="true"
    >
      <path
        d="M10,34 Q8,16,24,10 Q40,4,56,12 Q72,8,76,26 Q80,44,62,48 Q44,54,26,48 Q8,44,10,34Z"
        fill="#F4F1E8"
        opacity="0.65"
      />
      <ellipse cx="40" cy="32" rx="18" ry="18" fill="#D99B84" opacity="0.8" />
      <ellipse cx="40" cy="32" rx="14" ry="14" fill="#C47A5C" opacity="0.65" />
      <circle cx="34" cy="28" r="2.6" fill="#2E4A34" opacity="0.95" />
      <circle cx="46" cy="28" r="2.6" fill="#2E4A34" opacity="0.95" />
      <path
        d="M35,37 Q40,41,45,37"
        fill="none"
        stroke="#2E4A34"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M28,18 Q32,10,40,8 Q48,10,52,18" fill="#5F7A4C" opacity="0.85" />
      <circle cx="40" cy="8" r="3.6" fill="#33432B" opacity="0.95" />
    </svg>
  );
}

export function IconMeditation() {
  return (
    <svg
      viewBox="0 0 80 56"
      xmlns="http://w3.org"
      className="w-[6.5rem] h-[4.5rem]"
      aria-hidden="true"
    >
      <path
        d="M5,38 Q4,20,20,12 Q36,4,54,10 Q72,6,76,24 Q80,42,64,48 Q48,54,28,50 Q8,48,5,38Z"
        fill="#F4F1E8"
        opacity="0.6"
      />
      <circle cx="40" cy="18" r="7" fill="#C47A5C" opacity="0.9" />
      <path d="M22,40 Q28,28,40,26 Q52,28,58,40" fill="#7896B2" opacity="0.85" />
      <path
        d="M22,40 Q15,42,14,46 Q30,50,40,49 Q50,50,66,46 Q65,42,58,40"
        fill="#5F7A4C"
        opacity="0.85"
      />
      <path
        d="M30,36 Q25,34,20,38"
        fill="none"
        stroke="#2E4A34"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M50,36 Q55,34,60,38"
        fill="none"
        stroke="#2E4A34"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M38,8 Q40,4,42,8"
        fill="none"
        stroke="#C47A5C"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  );
}

function IconAromatherapy() {
  return (
    <svg
      viewBox="0 0 80 56"
      xmlns="http://w3.org"
      className="w-[6.5rem] h-[4.5rem]"
      aria-hidden="true"
    >
      <path
        d="M8,36 Q6,18,22,10 Q38,2,56,10 Q74,6,76,26 Q78,46,60,50 Q42,54,22,48 Q4,44,8,36Z"
        fill="#F4F1E8"
        opacity="0.65"
      />
      <rect x="32" y="30" width="16" height="16" rx="4" fill="#C47A5C" opacity="0.9" />
      <ellipse cx="40" cy="30" rx="8" ry="4" fill="#33432B" opacity="0.85" />
      <path d="M36,20 Q34,14,36,10 Q38,14,36,20" fill="#4E6B3E" opacity="0.95" />
      <path
        d="M40,18 Q40,10,40,6"
        fill="none"
        stroke="#2E4A34"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path d="M44,20 Q46,14,44,10 Q42,14,44,20" fill="#4E6B3E" opacity="0.95" />
      <path
        d="M28,24 Q22,20,18,24"
        fill="none"
        stroke="#6B7F5B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M52,24 Q58,20,62,24"
        fill="none"
        stroke="#6B7F5B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconDeepTissue() {
  return (
    <svg
      viewBox="0 0 80 56"
      xmlns="http://w3.org"
      className="w-[6.5rem] h-[4.5rem]"
      aria-hidden="true"
    >
      <path
        d="M6,36 Q4,18,20,10 Q36,2,54,8 Q72,4,76,24 Q80,44,62,50 Q44,56,24,50 Q4,46,6,36Z"
        fill="#F4F1E8"
        opacity="0.6"
      />
      <rect x="14" y="32" width="52" height="14" rx="7" fill="#C4866D" opacity="0.8" />
      <ellipse cx="40" cy="28" rx="20" ry="9" fill="#5F7A4C" opacity="0.75" />
      <path d="M24,28 Q28,18,40,16 Q52,18,56,28" fill="#33432B" opacity="0.75" />
      <ellipse cx="28" cy="28" rx="5" ry="5" fill="#7896B2" opacity="0.9" />
      <ellipse cx="52" cy="28" rx="5" ry="5" fill="#7896B2" opacity="0.9" />
      <path d="M36,22 Q38,16,40,14 Q42,16,40,22" fill="#4E6B3E" opacity="0.95" />
    </svg>
  );
}

const services = [
  {
    Icon: IconHerbalWrap,
    title: 'Herbal Body Wraps',
    desc: 'Envelop yourself in warm, botanical-infused wraps that draw out tension and nourish the skin.',
    tone: 'mint',
  },
  {
    Icon: IconHotStone,
    title: 'Hot Stone Therapy',
    desc: 'Heated basalt stones melt deep muscle tension while grounding your energy to the earth.',
    tone: 'lilac',
  },
  {
    Icon: IconFacial,
    title: 'Botanical Facials',
    desc: 'Plant-based formulas crafted with wildcrafted botanicals to restore your natural radiance.',
    tone: 'peach',
  },
  {
    Icon: IconMeditation,
    title: 'Guided Meditation',
    desc: 'One-on-one stillness sessions with our mindfulness practitioners to quiet the mind.',
    tone: 'blue',
  },
  {
    Icon: IconAromatherapy,
    title: 'Forest Aromatherapy',
    desc: 'Immerse your senses in pine, cedar, and eucalyptus to recalibrate and breathe fully.',
    tone: 'mint',
  },
  {
    Icon: IconDeepTissue,
    title: 'Restorative Deep Tissue',
    desc: 'Targeted therapeutic massage that releases chronic tension stored deep in the body.',
    tone: 'lilac',
  },
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Home | Serenova Spa</title>
        <meta name="description" content="Serenova Spa - Fall into Stillness" />
        <meta property="og:title" content="Home | Serenova Spa" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="home-page overflow-hidden">
        {/* Hero */}
        <section className="home-hero">
          <BlobGreen className="home-blob home-hero__blob--green" />
          <BlobLilac className="home-blob home-hero__blob--lilac" />
          <div className="home-hero__grid">
            <div className="home-hero__copy">
              <p className="home-eyebrow">A Forest Sanctuary</p>
              <h1 className="home-hero__title font-serif" style={{ color: 'var(--foreground)' }}>
                Restore your
                <br />
                <em>natural stillness</em>
              </h1>
              <p className="home-hero__description">
                Serenova is a sanctuary where forest botanicals, gentle touch, and unhurried time
                work together to return you to yourself.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/booking" className="home-button home-button--primary">
                  Book a Session
                </Link>
                <Link to="/about" className="home-button home-button--secondary">
                  Meet Our Team
                </Link>
              </div>
            </div>
            <div className="home-hero__frame">
              <BlobSmall color="#C4866D" className="home-blob home-hero__blob--small" />
              <div className="home-hero__image-wrap">
                <img
                  src={heroCollage}
                  width={864}
                  height={1152}
                  alt="Botanical forest spa collage featuring lush moss, steaming hot springs, and an outdoor soaking tub"
                  className="home-hero__image"
                  fetchPriority="high"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="home-offerings">
          <BlobBlue className="home-blob home-offerings__blob--blue" />
          <BlobGreen className="home-blob home-offerings__blob--green" />
          <div className="home-offerings__content">
            <div className="home-section-heading">
              <p className="home-eyebrow">Our Offerings</p>
              <h2 className="font-serif">Treatments designed for deep rest</h2>
              <p>Thoughtful rituals to help you settle back into yourself.</p>
            </div>
            <div className="home-offerings__grid">
              {services.map((s) => (
                <article
                  key={s.title}
                  className={`home-offering-card home-offering-card--${s.tone}`}
                >
                  <div className="home-offering-card__icon">
                    <s.Icon />
                  </div>
                  <h3 className="font-serif">{s.title}</h3>
                  <p>{s.desc}</p>
                  <Link to="/booking#choose-treatment" className="home-offering-card__link">
                    Explore treatment <span aria-hidden="true">↗</span>
                  </Link>
                </article>
              ))}
            </div>
            <div className="home-offerings__footer">
              <Link to="/booking#choose-treatment" className="home-button home-button--outline">
                See all treatments
              </Link>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="home-philosophy relative py-24 overflow-hidden">
          <BlobGreen className="absolute -left-24 top-0 w-80 h-80 pointer-events-none opacity-60" />
          <BlobLilac className="absolute -right-24 bottom-0 w-80 h-80 pointer-events-none opacity-60" />
          <div className="relative max-w-3xl mx-auto px-6 text-center">
            <p
              className="font-serif text-3xl md:text-4xl italic leading-relaxed"
              style={{ color: 'var(--foreground)' }}
            >
              "Within the stillness of the forest, the body remembers how to heal."
            </p>
            <p
              className="mt-6 text-sm tracking-widest uppercase"
              style={{ color: 'var(--muted-foreground)' }}
            >
              — Serenova Philosophy
            </p>
          </div>
        </section>

        {/* CTA banner */}
        <section className="home-cta">
          <div>
            <h2 className="font-serif">Ready to begin?</h2>
            <p>Reserve your session today and take the first step back to yourself.</p>
            <Link to="/booking" className="home-button home-button--light">
              Book Your Session
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
