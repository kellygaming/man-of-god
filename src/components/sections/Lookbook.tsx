import Image from 'next/image';
import { SITE } from '@/data/site';
import head from './sections.module.css';
import styles from './lookbook.module.css';

/** Affiches et photos d'ambiance : ce qui raconte la marque sans être à vendre. */
const LOOKS = [
  {
    src: '/lookbook/man-and-woman-of-god.webp',
    alt: 'Affiche MAN & WOMAN OF GOD : une femme et un homme en t-shirts délavés gris, motif des trois croix au dos',
    title: 'Plus qu’un style, une déclaration',
    text: 'Les délavés gris, pour elle et pour lui.',
  },
  {
    src: '/lookbook/communaute.webp',
    alt: 'Un homme porte le t-shirt MAN OF GOD et une femme présente le pull WOMAN OF GOD, tous deux souriants',
    title: 'Porté par la communauté',
    text: 'MAN OF GOD et WOMAN OF GOD, dans la vraie vie.',
  },
  {
    src: '/lookbook/free-galates.webp',
    alt: 'Un homme de dos et une femme de face en ensemble blanc, chaîne brisée et inscription FREE Galates 5:1',
    title: 'FREE — Galates 5:1',
    text: 'La chaîne est brisée.',
  },
  {
    src: '/lookbook/cielos.webp',
    alt: 'Affiche CIELOIS : une femme et un homme en t-shirts blancs CIELOIS dans une rue, dessin Éphésiens 2:19 au dos',
    title: 'CIELOIS',
    text: 'Notre citoyenneté est dans les cieux.',
  },
];

export default function Lookbook() {
  return (
    <section className="section" id="lookbook">
      <div className="container">
        <header className={head.head}>
          <div>
            <p className="eyebrow">Lookbook</p>
            <h2>En images</h2>
          </div>
          <p>
            La collection portée. La suite est sur TikTok,{' '}
            <a href={SITE.tiktok} target="_blank" rel="noreferrer">{SITE.tiktokHandle}</a>.
          </p>
        </header>
        <ul className={styles.grid}>
          {LOOKS.map((look) => (
            <li key={look.src}>
              <figure className={styles.look}>
                <div className={styles.frame}>
                  <Image src={look.src} alt={look.alt} fill sizes="(max-width: 760px) 80vw, 24vw" />
                </div>
                <figcaption>
                  <strong>{look.title}</strong>
                  <span>{look.text}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
