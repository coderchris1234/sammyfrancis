import { useEffect, useRef } from 'react';
import AttributeCard from './AttributeCard';
import styles from './Attributes.module.css';

const stats = [
  { label: 'Age', value: '28', unit: 'years' },
  { label: 'Chest', value: '40', unit: 'in' },
  { label: 'Shoulder', value: '20', unit: 'in' },
  { label: 'Neck', value: '15.5', unit: 'in' },
  { label: 'Waist', value: '31', unit: 'in' },
  { label: 'Hip', value: '43', unit: 'in' },
  { label: 'Thigh', value: '24', unit: 'in' },
  { label: 'Shoe Size', value: '45', unit: 'EU · UK 10.5 · US 11.5' },
];

export default function Attributes() {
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
    <section id="attributes" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <div className={styles.header}>
          <span className={styles.label}>Physical Stats</span>
          <h2 className={styles.heading}>Measurements</h2>
        </div>
        <div className={styles.grid}>
          {stats.map((s, i) => (
            <AttributeCard key={s.label} {...s} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
