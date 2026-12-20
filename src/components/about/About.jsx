import { FiArrowUpRight, FiInstagram } from 'react-icons/fi';

export const instagram = 'https://www.instagram.com/rnycoffeestudio/';

export default function About() {
  return <div className="wrap">
    <section id="about" className="split">
      <img src="/images/hero.jpg" alt="Leather chairs and pendant lights inside RNY" loading="lazy"/>
      <div>
        <p className="eyebrow">Our Story</p>
        <h2>A corner of <em>Koreatown</em></h2>
        <p>Our studio on West 6th Street is a neighborhood coffee shop. Come in for a quick espresso, settle into a leather chair with a friend, or bring your laptop and stay awhile.</p>
        <p id="coffee">We brew Stumptown coffee, one cup at a time. Ask us what’s on pour-over today.</p>
        <a className="line-link" href="#location">Plan your visit <FiArrowUpRight/></a>
      </div>
    </section>
    <section id="gallery">
      <div className="gallery-head">
        <h2>Inside <em>RNY</em></h2>
        <a className="line-link" href={instagram}><FiInstagram/> @rnycoffeestudio</a>
      </div>
      <div className="photos">
        <img loading="lazy" src="/images/about.jpg" alt="Hand drip coffee at the bar"/>
        <img loading="lazy" src="/images/at-rny.jpg" alt="Matcha latte art beside an iced coffee"/>
        <img loading="lazy" src="/images/cups.jpg" alt="Ceramic cups ready for service"/>
      </div>
    </section>
  </div>;
}
