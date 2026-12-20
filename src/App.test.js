import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import {getStatus} from './sections/location/Location';

test('menu and ordering both use Toast, and photos cycle', () => {
  render(<App/>);
  for (const name of ['View Menu','Order Online']) {
    expect(screen.getByRole('link',{name}).href).toMatch(/^https:\/\/order.toasttab.com\/online\/rny-coffee-studio-3829-west-6th-street\?utm_source=website/);
  }
  fireEvent.click(screen.getByLabelText('Previous photo'));
  expect(screen.getByAltText(/brass pour-over/)).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Next photo'));
  expect(screen.getByAltText(/Matcha latte art and iced coffee/)).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Open navigation'));
  fireEvent.click(screen.getByText('Gallery'));
  expect(screen.getByLabelText('Open navigation')).toHaveAttribute('aria-expanded','false');
});

test.each([
  ['2026-12-21T14:59Z',false], ['2026-12-21T15:00Z',true],
  ['2026-06-22T01:59Z',true], ['2026-06-22T02:00Z',false],
])('LA opening hours at %s', (time, open) => {
  expect(getStatus(new Date(time)).open).toBe(open);
});
