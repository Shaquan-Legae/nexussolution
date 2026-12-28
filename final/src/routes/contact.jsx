import { createFileRoute } from '@tanstack/react-router';
import { head } from '../content';
import { Contact, Page } from '../components/parts';

export const Route = createFileRoute('/contact')({
  head: () => head('Contact | Nexus Solution', 'Book a discovery call with Nexus Solution in Mbombela, Mpumalanga, or phone one of the directors.', '/contact'),
  component: ContactPage,
});

function ContactPage() {
  return <Page><Contact title="h1" /></Page>;
}
