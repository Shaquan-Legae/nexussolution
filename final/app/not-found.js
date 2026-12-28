import { Page } from './parts';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return <Page><section className="hero solo"><div><h1>This road goes nowhere</h1><p className="big">The page you want has moved or does not exist.</p><a className="btn" href="/">Go to the home page</a></div></section></Page>;
}
