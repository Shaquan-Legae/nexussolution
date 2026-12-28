import { createFileRoute } from '@tanstack/react-router';
import { head, email } from '../content';
import { Page } from '../components/parts';

export const Route = createFileRoute('/privacy')({
  head: () => head('Privacy notice | Nexus Solution', 'What Nexus Solution does with the details you send us.', '/privacy'),
  component: Privacy,
});

// Draft: a director must confirm the Information Officer and how long enquiries are kept before launch.
function Privacy() {
  return <Page>
    <section className="hero solo"><div><h1>Privacy notice</h1><p className="big">How we handle your personal information under the Protection of Personal Information Act (POPIA).</p></div></section>
    <section><div className="prose">
      <h2>What we collect</h2><p>Your name, your phone number and what you need help with. The form on this site opens your own email app, so we receive these details only when you press send. We also receive whatever you tell us by phone or email.</p>
      <h2>Why we collect it</h2><p>To reply to you, set up a call and, if you become a client, do the work. Giving us your details is your choice, but we cannot phone you without a number. We do not sell your information.</p>
      <h2>Cookies and tracking</h2><p>This site sets no cookies and uses no analytics or advertising trackers.</p>
      <h2>Your rights</h2><p>You may ask what we hold about you, and ask us to correct or delete it. You may also object to us using it. Write to <a href={`mailto:${email}`}>{email}</a>.</p>
      <h2>Complaints</h2><p>If you are not happy with our answer, you may complain to the Information Regulator of South Africa at <a href="https://inforegulator.org.za">inforegulator.org.za</a>.</p>
    </div></section>
  </Page>;
}
