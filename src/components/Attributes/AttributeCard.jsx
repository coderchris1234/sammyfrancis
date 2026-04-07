import styles from './Attributes.module.css';

export default function AttributeCard({ label, value, unit, delay = 0 }) {
  return (
    <div className={styles.card} style={{ transitionDelay: `${delay}ms` }}>
      <span className={styles.cardLabel}>{label}</span>
      <span className={styles.cardValue}>{value}</span>
      <span className={styles.cardUnit}>{unit}</span>
    </div>
  );
}
