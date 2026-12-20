import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiClock, FiMapPin, FiPhone } from 'react-icons/fi';

const directions = 'https://www.google.com/maps/dir/?api=1&destination=RNY+Coffee+Studio+3829+W+6th+St+Los+Angeles+CA';
const weekday = [7,22];
const hours = {Mon: weekday, Tue: weekday, Wed: weekday, Thu: weekday, Fri: weekday, Sat: [8,22], Sun: [8,19]};
const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', hourCycle: 'h23'
});
const format = ([start,end]) => start + ' AM – ' + (end - 12) + ' PM';

export function getStatus(date) {
  const parts = Object.fromEntries(clock.formatToParts(date).map(p => [p.type,p.value]));
  const today = hours[parts.weekday];
  return {open: parts.hour >= today[0] && parts.hour < today[1], today: format(today)};
}

export function VisitStrip() {
  const [status, setStatus] = useState(() => getStatus(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setStatus(getStatus(new Date())), 30000);
    return () => clearInterval(timer);
  }, []);
  return <div className="strip">
    <div className="wrap details">
      <a href={directions}><FiMapPin/><div><strong>Location</strong>3829 W 6th St, Los Angeles, CA</div></a>
      <a href="#location"><FiClock/><div><strong>Today’s Hours</strong>{status.today}
        <span className={status.open ? 'status open' : 'status'}>{status.open ? 'Open now' : 'Closed'}</span>
      </div></a>
      <a href="tel:+12139085141"><FiPhone/><div><strong>Call Us</strong>(213) 908-5141</div></a>
    </div>
  </div>;
}

export default function Location() {
  return <section className="wrap split" id="location">
    <div>
      <p className="eyebrow">Koreatown, Los Angeles</p>
      <h2>Visit <em>Us</em></h2>
      <p>3829 W 6th St, Los Angeles, CA 90020</p>
      <dl>
        {[['Monday – Friday',weekday],['Saturday',hours.Sat],['Sunday',hours.Sun]].map(([days,time]) =>
          <div key={days}><dt>{days}</dt><dd>{format(time)}</dd></div>
        )}
      </dl>
      <p>Free Wi-Fi · Valet parking after 11 AM</p>
      <a className="pill" href={directions}>Get Directions <FiArrowUpRight/></a>
    </div>
    <iframe title="RNY Coffee Studio Location Map" loading="lazy" allowFullScreen
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.219567833916!2d-118.30631969999997!3d34.063885299999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2b97348612e85%3A0xd91400aefaf5b6ef!2sRNY Coffee Studio!5e0!3m2!1sen!2sus!4v1761447499199!5m2!1sen!2sus"
    />
  </section>;
}
