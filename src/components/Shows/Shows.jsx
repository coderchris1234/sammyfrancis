import { useEffect, useRef } from 'react';
import styles from './Shows.module.css';

const shows = [
  { name: 'Puma Nigeria', category: 'Brand Campaign' },
  { name: 'Mai Atafo', category: 'Runway' },
  { name: 'Desperados', category: 'Brand Campaign' },
  { name: 'Infinix Nigeria', category: 'Commercial' },
  { name: 'Ti Nathan', category: 'Editorial' },
  { name: 'Coca-Cola', category: 'Brand Campaign' },
  { name: 'Emmy Kasbit', category: 'Runway' },
  { name: 'Milan Fashion Week', category: 'International Runway' },
  { name: 'London Fashion Week', category: 'International Runway' },
];

export default function Shows() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add(styles.visible); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="shows" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <div className={styles.header}>
          <span className={styles.label}>Experience</span>
          <h2 className={styles.heading}>Shows &amp; Exhibits</h2>
          <p className={styles.sub}>A selection of brands, campaigns, and runways I've had the privilege of working with.</p>
        </div>

        <div className={styles.list}>
          {shows.map((show, i) => (
            <div key={show.name} className={styles.item} style={{ transitionDelay: `${i * 60}ms` }}>
              <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
              <span className={styles.name}>{show.name}</span>
              <span className={styles.category}>{show.category}</span>
              <div className={styles.itemLine} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
