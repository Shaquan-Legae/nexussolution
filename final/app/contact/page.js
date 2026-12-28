import { Contact, Page } from '../parts';

export const metadata = { title: 'Contact', description: 'Book a discovery call with Nexus Solution in Mbombela, Mpumalanga, or phone one of the directors.', alternates: { canonical: '/contact' } };

export default function ContactPage() {
  return <Page><Contact title="h1" /></Page>;
}
