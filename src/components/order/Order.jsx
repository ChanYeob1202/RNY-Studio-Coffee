import { getOrderUrl, trackOrderClick } from '../../utils/analytics';

export default function Order({ placement, label, children }) {
  return <a className="pill order" target="_blank" rel="noopener noreferrer"
    href={getOrderUrl(placement)} onClick={() => trackOrderClick(label)}>
    {children}
  </a>;
}
