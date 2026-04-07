import styles from './Gallery.module.css';

const images = [
  { id: 1, src: '/okay.jpg',  alt: 'Sammy Francis — Portfolio shot 1', span: 'tall' },
  { id: 2, src: '/pic1.jpg',  alt: 'Sammy Francis — Portfolio shot 2', span: '' },
  { id: 3, src: '/pic2.jpg',  alt: 'Sammy Francis — Portfolio shot 3', span: '' },
  { id: 4, src: '/ga1.jpg',   alt: 'Sammy Francis — Portfolio shot 4', span: '' },
  { id: 5, src: '/gal2.jpg',  alt: 'Sammy Francis — Portfolio shot 5', span: 'tall' },
  { id: 6, src: '/gal3.jpg',  alt: 'Sammy Francis — Portfolio shot 6', span: '' },
];

export default function GalleryGrid() {
  return (
    <div className={styles.grid}>
      {images.map(img => (
        <div key={img.id} className={`${styles.item} ${img.span ? styles[img.span] : ''}`}>
          <img src={img.src} alt={img.alt} className={styles.img} />
          <div className={styles.hoverOverlay}>
            <span className={styles.hoverIcon}>+</span>
          </div>
        </div>
      ))}
    </div>
  );
}
