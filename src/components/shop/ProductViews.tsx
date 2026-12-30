'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import styles from './shop.module.css';

/** Visuel d'une carte : une image, ou plusieurs vues à faire défiler. */
export default function ProductViews({ name, views, priority }: {
  name: string;
  views: { src: string; alt: string }[];
  priority: boolean;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  function show(index: number) {
    const list = track.current;
    if (!list) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({ left: index * list.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  }

  return (
    <>
      <ul
        ref={track}
        className={styles.views}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {views.map((view, i) => (
          <li key={view.src} className={styles.view}>
            <Image
              src={view.src}
              alt={view.alt}
              fill
              sizes="(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 23vw"
              className={styles.image}
              priority={priority && i === 0}
            />
          </li>
        ))}
      </ul>
      {views.length > 1 && (
        <div className={styles.dots}>
          {views.map((view, i) => (
            <button
              key={view.src}
              type="button"
              className={styles.dot}
              aria-label={`${name}, vue ${i + 1} sur ${views.length}`}
              aria-current={i === active}
              onClick={() => show(i)}
            />
          ))}
        </div>
      )}
    </>
  );
}
