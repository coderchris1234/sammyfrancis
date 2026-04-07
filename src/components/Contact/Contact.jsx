import { useEffect, useRef } from 'react';
import ContactSection from './ContactSection';
import styles from './Contact.module.css';

export default function Contact() {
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
    <section id="contact" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <ContactSection />
      </div>
    </section>
  );
}
