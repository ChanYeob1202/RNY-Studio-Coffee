import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import {getStatus} from './utils/cafe';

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

test('Ask RNY shows preset answers, switches languages and restores focus', () => {
  render(<App/>);
  const launcher = screen.getByRole('button', {name:'Ask RNY'});
  fireEvent.click(launcher);
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  fireEvent.click(screen.getByText('Is parking available?'));
  expect(screen.getByText(/Valet parking is available/)).toBeVisible();
  fireEvent.click(screen.getByText('한국어'));
  expect(screen.getByText(/오전 11시/)).toBeVisible();
  fireEvent.click(screen.getByText(/메뉴 확인과 주문/));
  expect(screen.getByText(/오전 11시/)).not.toBeVisible();
  expect(screen.getByRole('link',{name:'메뉴 보기 및 주문'}).href).toContain('utm_medium=faq');
  fireEvent.keyDown(screen.getByLabelText('닫기'), {key:'Escape'});
  expect(launcher).toHaveFocus();
  expect(launcher).toHaveAttribute('aria-expanded','false');
});
