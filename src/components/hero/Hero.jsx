import { useState } from 'react';
import { FiArrowUpRight, FiArrowLeft, FiArrowRight, FiMapPin } from 'react-icons/fi';
import Order from '../order/Order';

const photos = [
  { file: 'at-rny.jpg', alt: 'Matcha latte art and iced coffee on the counter', position: '74%' },
  { file: 'hero.jpg', alt: 'Lounge chairs beside the studio mirror', position: '64%' },
  { file: 'about.jpg', alt: 'Coffee brewing in a brass pour-over stand', position: '48%' },
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const photo = photos[slide];
  function move(step) {
    setSlide(i => (i + step + photos.length) % photos.length);
  }
  return <section id="home" aria-label="RNY Coffee Studio">
    <img key={slide} className="hero-photo" src={'/images/' + photo.file}
      style={{ objectPosition: 'center ' + photo.position }}
      alt={photo.alt} fetchPriority="high" />
    <div className="wrap hero-inner">
      <div>
        <p className="eyebrow">Koreatown, Los Angeles</p>
        <h1>RNY Coffee<br/><em>Studio</em></h1>
        <p className="intro">Specialty coffee, matcha, and a place to slow down.</p>
        <div className="actions">
          <Order placement="hero" label="hero_order_now">View Menu <FiArrowUpRight/></Order>
          <a className="pill visit-link" href="#location"><FiMapPin/> Visit Us</a>
        </div>
      </div>
      <div className="controls">
        <button aria-label="Previous photo" onClick={() => move(-1)}><FiArrowLeft/></button>
        <button aria-label="Next photo" onClick={() => move(1)}><FiArrowRight/></button>
        <span aria-live="polite">0{slide+1}<span className="sr-only"> of {photos.length} {photo.alt}</span></span>
        <div className="track"><div style={{width: (slide+1)*100/photos.length+'%'}}/></div>
        <span aria-hidden="true">0{photos.length}</span>
      </div>
    </div>
  </section>;
}
