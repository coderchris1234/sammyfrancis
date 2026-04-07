import { useEffect, useRef } from 'react';
import styles from './Press.module.css';

const press = [
  {
    outlet: 'BellaNaija Online',
    description: 'Featured coverage on Nigeria\'s leading lifestyle and entertainment platform.',
    type: 'Online Feature',
  },
  {
    outlet: 'Spice TV',
    description: 'Television appearance and feature on Africa\'s premier music and entertainment channel.',
    type: 'Television',
  },
];

export default function Press() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add(styles.visible); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="press" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <div className={styles.header}>
          <span className={styles.label}>As Seen In</span>
          <h2 className={styles.heading}>Press Mentions</h2>
        </div>

        <div className={styles.grid}>
          {press.map((item, i) => (
            <div key={item.outlet} className={styles.card} style={{ transitionDelay: `${i * 100}ms` }}>
              <div className={styles.cardTop}>
                <span className={styles.type}>{item.type}</span>
                <svg className={styles.quoteIcon} width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.95.78-3 .53-.81 1.24-1.48 2.13-2.01L9.24 6c-1.52.88-2.68 1.99-3.48 3.33-.8 1.34-1.2 2.75-1.2 4.23 0 1.73.52 3.09 1.56 4.08 1.04.99 2.3 1.49 3.78 1.49 1.2 0 2.17-.38 2.91-1.14.74-.76 1.11-1.73 1.11-2.91l-.73-.33zm8.96 0c0-.88-.23-1.618-.69-2.217-.326-.42-.77-.692-1.327-.817-.56-.124-1.074-.13-1.54-.022-.16-.95.1-1.95.78-3 .53-.81 1.24-1.48 2.13-2.01L18.2 6c-1.52.88-2.68 1.99-3.48 3.33-.8 1.34-1.2 2.75-1.2 4.23 0 1.73.52 3.09 1.56 4.08 1.04.99 2.3 1.49 3.78 1.49 1.2 0 2.17-.38 2.91-1.14.74-.76 1.11-1.73 1.11-2.91l-.73-.33z"/>
                </svg>
              </div>
              <h3 className={styles.outlet}>{item.outlet}</h3>
              <p className={styles.desc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
