import { FiArrowUpRight, FiClock, FiMapPin, FiPhone } from 'react-icons/fi';

import { address, call, directions, phone, schedule, street, useCafeStatus } from '../../utils/cafe';

export function VisitStrip() {
  const status = useCafeStatus();
  return <div className="strip">
    <div className="wrap details">
      <a href={directions}><FiMapPin/><div><strong>Location</strong>{street}</div></a>
      <a href="#location"><FiClock/><div><strong>Today’s Hours</strong>{status.today}
        <span className={status.open ? 'status open' : 'status'}>{status.open ? 'Open now' : 'Closed'}</span>
      </div></a>
      <a href={call}><FiPhone/><div><strong>Call Us</strong>{phone}</div></a>
    </div>
  </div>;
}

export default function Location() {
  return <section className="wrap split" id="location">
    <div>
      <p className="eyebrow">Koreatown, Los Angeles</p>
      <h2>Visit <em>Us</em></h2>
      <p>{address}</p>
      <dl>
        {schedule.map(([days,time]) =>
          <div key={days}><dt>{days}</dt><dd>{time}</dd></div>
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
