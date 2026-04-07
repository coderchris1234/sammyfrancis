import styles from './Projects.module.css';

export default function ProjectCard({ image, title, description, tags, delay = 0 }) {
  return (
    <article className={styles.card} style={{ transitionDelay: `${delay}ms` }}>
      <div className={styles.imageWrap}>
        <img src={image} alt={title} className={styles.image} />
        <div className={styles.overlay} />
      </div>
      <div className={styles.cardBody}>
        <div className={styles.tags}>
          {tags.map(t => <span key={t} className={styles.tag}>{t}</span>)}
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
      </div>
    </article>
  );
}
