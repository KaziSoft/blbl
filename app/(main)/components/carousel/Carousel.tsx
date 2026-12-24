'use client';

import { useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

import styles from './Carousel.module.css';

// Placeholder slides: replace with your own text, images and links.
const SLIDES = [
  {
    title: 'Store sunshine for the night',
    text: 'Lithium storage for home and rooftop solar systems.',
    image: '/img/product-01.webp',
    href: '/products',
  },
  {
    title: 'Stay on when the power goes off',
    text: 'Backup batteries for IPS and UPS systems at home and work.',
    image: '/img/product-02.png',
    href: '/products',
  },
  {
    title: 'Keep your wheels moving',
    text: 'Battery packs for e-rickshaws and electric vehicles.',
    image: '/img/product-03.webp',
    href: '/products',
  },
];

const Carousel = () => {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const startX = useRef<number | null>(null);

  const paused = stopped || hovered || focused;

  const goTo = (next: number) => setIndex((next + SLIDES.length) % SLIDES.length);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') goTo(index - 1);
    if (event.key === 'ArrowRight') goTo(index + 1);
  };

  const handlePointerUp = (event: PointerEvent) => {
    if (startX.current === null) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    if (Math.abs(distance) > 50) goTo(distance < 0 ? index + 1 : index - 1);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured batteries"
      className={styles.carousel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        className={styles.viewport}
        aria-live={paused ? 'polite' : 'off'}
        onPointerDown={(event) => {
          startX.current = event.clientX;
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${SLIDES.length}`}
            className={`${styles.slide} ${i === index ? styles.active : ''}`}
            inert={i !== index}
          >
            <div className={styles.content}>
              <h2 className={styles.title}>{slide.title}</h2>
              <p className={styles.text}>{slide.text}</p>
              <Link href={slide.href} className={styles.button}>
                <span aria-hidden className={styles.cells}>
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
                View products
              </Link>
            </div>
            <div className={styles.media}>
              <Image
                src={slide.image}
                alt=""
                fill
                priority={i === 0}
                sizes="(min-width: 768px) 50vw, 100vw"
                className={styles.image}
                draggable={false}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.control} aria-label="Previous slide" onClick={() => goTo(index - 1)}>
          <ChevronLeft size={20} />
        </button>

        <div className={styles.bars}>
          {SLIDES.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              className={styles.bar}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            >
              <span className={styles.track}>
                {i === index && (
                  <span
                    className={styles.fill}
                    style={{ animationPlayState: paused ? 'paused' : 'running' }}
                    onAnimationEnd={() => goTo(index + 1)}
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <button type="button" className={styles.control} aria-label="Next slide" onClick={() => goTo(index + 1)}>
          <ChevronRight size={20} />
        </button>
        <button
          type="button"
          className={styles.control}
          aria-label={stopped ? 'Start autoplay' : 'Stop autoplay'}
          onClick={() => setStopped(!stopped)}
        >
          {stopped ? <Play size={18} /> : <Pause size={18} />}
        </button>
      </div>
    </section>
  );
};

export default Carousel;
