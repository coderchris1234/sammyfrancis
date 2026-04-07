import { useEffect, useRef } from 'react';
import ProjectCard from './ProjectCard';
import styles from './Projects.module.css';

const projects = [
  {
    id: 1,
    image: '/feat1.jpg',
    title: 'Emmy Kasbit Campaign I',
    description: 'Campaign shoot for Emmy Kasbit — a celebration of bold African tailoring and contemporary menswear aesthetics.',
    tags: ['Campaign', 'Fashion', 'Editorial'],
  },
  {
    id: 2,
    image: '/feat2.jpg',
    title: 'Emmy Kasbit Campaign II',
    description: 'Second look from the Emmy Kasbit campaign series, showcasing structured silhouettes and refined craftsmanship.',
    tags: ['Campaign', 'Menswear', 'Editorial'],
  },
  {
    id: 3,
    image: '/puma.jpg',
    title: 'Puma Nigeria',
    description: 'Brand campaign for Puma Nigeria — high-energy commercial shoot blending sport, culture, and street style.',
    tags: ['Commercial', 'Brand', 'Sportswear'],
  },
  {
    id: 4,
    image: '/Detail.jpg',
    title: 'Detail Africa',
    description: 'Editorial collaboration with Detail Africa, spotlighting modern African fashion and lifestyle narratives.',
    tags: ['Editorial', 'Lifestyle', 'Africa'],
  },
  {
    id: 5,
    image: '/twif.jpg',
    title: 'TWIF Official',
    description: 'Campaign work for TWIF Official — clean, confident visuals that embody the brand\'s premium identity.',
    tags: ['Campaign', 'Fashion', 'Commercial'],
  },
  {
    id: 6,
    image: '/ti.jpg',
    title: 'TI Nathan',
    description: 'Runway and editorial work for TI Nathan, one of Nigeria\'s most distinguished luxury fashion houses.',
    tags: ['Runway', 'Luxury', 'Editorial'],
  },
  {
    id: 7,
    image: '/collab.jpg',
    title: 'Collab with Lasalvy',
    description: 'Creative collaboration with Lasalvy — a fusion of artistic direction and high-fashion visual storytelling.',
    tags: ['Collab', 'Editorial', 'Creative'],
  },
  {
    id: 8,
    image: '/collab2.jpg',
    title: 'Collab with Tosin Junaid',
    description: 'Joint creative project with Tosin Junaid, merging bold styling with expressive, culture-driven imagery.',
    tags: ['Collab', 'Fashion', 'Editorial'],
  },
  {
    id: 9,
    image: '/work.jpg',
    title: 'Sense of Humor',
    description: 'Campaign work for Sense of Humor — playful yet polished visuals that capture the brand\'s distinct personality.',
    tags: ['Campaign', 'Commercial', 'Brand'],
  },
  {
    id: 10,
    image: '/atafo.jpg',
    title: 'Atafo Official',
    description: 'Work for Atafo Official — Nigeria\'s foremost luxury fashion brand, known for impeccable tailoring and elegance.',
    tags: ['Runway', 'Luxury', 'Menswear'],
  },
];

export default function Projects() {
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
    <section id="projects" className={styles.section}>
      <div className={styles.inner} ref={ref}>
        <div className={styles.header}>
          <span className={styles.label}>Featured Work</span>
          <h2 className={styles.heading}>Selected Projects</h2>
        </div>
        <div className={styles.grid}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} {...p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
