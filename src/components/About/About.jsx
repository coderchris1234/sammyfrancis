import { useEffect, useRef } from 'react';
import styles from './About.module.css';

const keyFeatures = [
  { icon: '◆', label: 'Dark Skin' },
  { icon: '◆', label: 'Black Eyes' },
  { icon: '◆', label: 'Chisel Face Type' },
  { icon: '◆', label: 'Bright Smile' },
  { icon: '◆', label: 'Pronounced Cheekbones' },
  { icon: '◆', label: 'Progressive Poses' },
  { icon: '◆', label: 'Flexible & Versatile' },
  { icon: '◆', label: 'Confident' },
  { icon: '◆', label: 'Great Communicator' },
];

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add(styles.visible); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className={styles.about}>
      <div className={styles.inner} ref={ref}>
        <div className={styles.labelCol}>
          <span className={styles.label}>About</span>
          <div className={styles.line} />
        </div>

        <div className={styles.imageCol}>
          <img src="/pic1.jpg" alt="Sammy Francis" className={styles.portrait} />
        </div>

        <div className={styles.contentCol}>
          <h2 className={styles.heading}>
            More than a face —<br />
            <em>a statement.</em>
          </h2>
          <div className={styles.bio}>
            <p>
              I'm Sammy Francis, a professional model based in Nigeria with a commanding presence
              and a natural ability to embody any creative vision. With over five years in the
              industry, I've worked across editorial, commercial, and runway — bringing authenticity
              and intensity to every frame.
            </p>
            <p>
              My work is defined by versatility. Whether it's a high-fashion editorial, a brand
              campaign, or a cultural collaboration, I bring discipline, professionalism, and a
              distinct energy that translates powerfully on camera and on the runway.
            </p>
            <p>
              I believe great modeling is storytelling — and every shoot is a new chapter.
            </p>
          </div>

          <div className={styles.featuresBlock}>
            <span className={styles.featuresLabel}>Key Features</span>
            <div className={styles.featuresGrid}>
              {keyFeatures.map(f => (
                <div key={f.label} className={styles.featureItem}>
                  <span className={styles.featureDot} />
                  <span>{f.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.tags}>
            {['Editorial', 'Commercial', 'Runway', 'Brand Campaigns', 'Lookbooks'].map(tag => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
