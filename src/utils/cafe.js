import { useEffect, useState } from 'react';
export const directions = 'https://www.google.com/maps/dir/?api=1&destination=RNY+Coffee+Studio+3829+W+6th+St+Los+Angeles+CA';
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

export function useCafeStatus() {
  const [status, setStatus] = useState(() => getStatus(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setStatus(getStatus(new Date())), 30000);
    return () => clearInterval(timer);
  }, []);
  return status;
}

export const phone = '(213) 908-5141';
export const call = 'tel:+1' + phone.replace(/\D/g, '');
export const street = '3829 W 6th St, Los Angeles';
export const address = street + ', CA 90020';
export const schedule = [['Monday – Friday',weekday],['Saturday',hours.Sat],['Sunday',hours.Sun]]
  .map(([days, time]) => [days, format(time)]);
