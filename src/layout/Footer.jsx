import { call, phone } from '../utils/cafe';
import { FiInstagram, FiMail, FiPhone } from 'react-icons/fi';
import { instagram } from '../components/about/About';
import { Logo } from './Navbar';

export default function Footer() {
  return <footer id="contact">
    <div className="wrap">
      <div className="contacts">
        <Logo/>
        <a href={call}><FiPhone/> {phone}</a>
        <a href="mailto:rnycoffeestudio@gmail.com"><FiMail/> rnycoffeestudio@gmail.com</a>
        <a href={instagram}><FiInstagram/> @rnycoffeestudio</a>
      </div>
      <small>© {new Date().getFullYear()} RNY Coffee Studio</small>
    </div>
  </footer>;
}
