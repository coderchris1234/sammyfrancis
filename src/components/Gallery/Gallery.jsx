import { useEffect, useRef } from 'react';
import GalleryGrid from './GalleryGrid';
import styles from './Gallery.module.css';

export default function Gallery() {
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
    <section id="gallery" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <div className={styles.header}>
          <span className={styles.label}>Portfolio</span>
          <h2 className={styles.heading}>Gallery</h2>
        </div>
        <GalleryGrid />
      </div>
    </section>
  );
}
