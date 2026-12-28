# Nexus Solution website

The company website for Nexus Solution, an AI and software company in Mbombela, South Africa. We build custom software, AI automation and our own SaaS products.

The site explains what the company builds, shows real client work, and invites visitors to book a discovery call. The home page is a drive at night: visitors say where they are stuck, and the road takes them to the service that helps.

## Contents

- [Status](#status)
- [Built with](#built-with)
- [Get started](#get-started)
- [What is on the page](#what-is-on-the-page)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Change the content](#change-the-content)
- [Design rules](#design-rules)
- [Accessibility](#accessibility)
- [Deploy](#deploy)
- [Before launch](#before-launch)
- [Problems and fixes](#problems-and-fixes)
- [Contact](#contact)

## Status

The home page is built. The site is not live yet, and there are no inner pages. See [Before launch](#before-launch).

## Built with

| Tool | Version | Used for |
| --- | --- | --- |
| [Next.js](https://nextjs.org) | 16 | Pages and production build |
| [React](https://react.dev) | 19 | Page markup |
| [three.js](https://threejs.org) | 0.187.0 | The 3D road |

The code is plain JavaScript and CSS. There is no TypeScript, CSS framework or animation library. The fonts (Inter, Arimo and Noto Sans Mono) and three.js are stored in the project, so the page loads nothing from other websites.

## Get started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```sh
git clone https://github.com/Shaquan-Legae/nexussolution.git
cd nexussolution/final
npm install
npm run dev
```

Open http://localhost:3000. The site needs no environment variables, database or accounts.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site for development and reloads on every change |
| `npm run build` | Makes the production build |
| `npm start` | Runs the production build |

## What is on the page

| Section | What visitors see |
| --- | --- |
| Opening | "Where are you stuck?" with four road signs. The answer chooses the road and fills in the first form field. |
| Services | Three billboards: Build, Automate and Grow |
| Systems at work | Five clients, with their systems and results |
| More clients and partners | Four logos |
| Contractor Growth Engine | Four lanes that merge into booked jobs |
| How a project runs | Five overhead signs: Discovery, Plan, Build, Launch, Support and improve |
| About | The company's story along one continuous road |
| What we stand for | Three values |
| Team | Everyone's name and role |
| Contact | The two directors and the enquiry form |

## Project structure

```text
final/
├── app/
│   ├── layout.js      Page title, description, and the fallback if scripts fail
│   ├── page.js        All text and structure of the home page
│   ├── globals.css    All styles
│   ├── motion.js      Starts the animations once the page is ready
│   ├── home.js        3D road, client work, growth engine and story animations
│   ├── scroll.js      Scroll loop, phone menu and contact form
│   ├── icon.svg       Browser tab icon
│   └── fonts/         Inter, Arimo and Noto Sans Mono
├── public/
│   ├── assets/        Photos, logos, client screenshots and billboard pictures
│   └── vendor/        three.js
└── package.json
```

## How it works

1. **The page comes first.** Next.js builds the page as static HTML, so the text is there before any script runs.
2. **The layout is chosen early.** A short script in `layout.js` turns on the animated layout before the first paint. If the animations have not started five seconds after the page loads, the plain layout comes back.
3. **The animations start.** `motion.js` loads `home.js`, which loads three.js and draws the road. If 3D is not available, the services appear as a normal section.
4. **Scrolling drives the scene.** `scroll.js` runs one loop that turns the scroll position into progress from 0 to 1. It offers two helpers: `pin` for sections that stay in place while you scroll, and `pass` for sections that move past.

`home.js` is written to run once per page load. Give it a cleanup step before linking to the home page with `next/link`.

### Contact form

The form checks the name and phone number, then opens the visitor's email app with a message to support@nexussolution.cloud. The visitor must press send there. The site itself sends and stores nothing.

To send enquiries to an inbox or CRM instead, replace the `mailto:` lines in `app/scroll.js`.

## Change the content

| To change | Do this |
| --- | --- |
| Text, team or contact details | Edit `app/page.js`. The overhead signs in 3D take their text from this file too. |
| A billboard | Replace `final-build.jpg`, `final-automate.jpg` or `final-grow.jpg` in `public/assets/` with a 1600 x 800 picture, and update its `alt` text in `app/page.js` |
| A client's screenshot or logo | Replace the file in `public/assets/`, and update `width`, `height` and `alt` in `app/page.js` |
| Colours | Edit the variables at the top of `app/globals.css` |
| Browser tab title or description | Edit `metadata` in `app/layout.js` |

The number of clients in "Systems at work" and of project steps is fixed. To add or remove one, also update:

- **Clients:** `UNITS` and the last client number (`4`) in `app/home.js`, and the height of `.go .work` in `app/globals.css`.
- **Project steps:** the `5` and `4` used with `driveP` and the step buttons in `app/home.js`, and the height of `.go .drive` in `app/globals.css`.

## Design rules

- **Colour:** near-black and grey with white text. Green is used sparingly. Client colours appear only on client work.
- **Words:** plain, direct and short. Notes and captions are small and italic.
- **No repeats:** show each fact, figure and screen once.
- **Real proof only:** every number belongs to a named client. Never invent testimonials, prices or results.
- **Scrollbar:** hidden, but the page must always scroll.
- **No shake:** don't move elements by script while the page scrolls past them. Devices in low power mode run scripts at half speed, and the movement shakes. Pin the section or use a CSS transition instead.

## Accessibility

- Visitors who turn on reduced motion get a still version of the page, with the same content.
- The menu, signs and form work with a keyboard, and a skip link leads to the main content.
- Form errors are shown in text and announced to screen readers.
- The target is WCAG 2.2 AA. The site has not had a formal audit.

## Deploy

Hosting is not decided. Any host that runs Node.js 20.9 or newer will work:

1. Set the project folder to `final`.
2. Install with `npm ci`.
3. Build with `npm run build`.
4. Start with `npm start`.

## Before launch

- [ ] Get each client's consent to show their name, logo, screens and figures
- [ ] Confirm the claim "Mpumalanga's biggest student accommodation"
- [ ] Confirm "Book a discovery call" as the main action
- [ ] Send form enquiries to an inbox or CRM
- [ ] Add a privacy page
- [ ] Choose hosting and connect the domain
- [ ] Test on real phones
- [ ] Build the inner pages

## Problems and fixes

| Problem | Fix |
| --- | --- |
| The page is still, with no road | Turn off reduced motion on your device, and check that the browser supports WebGL |
| Port 3000 is in use | Run `npm run dev -- -p 3001` |
| The form does nothing after "Book a discovery call" | Set a default email app on your device |
| `npm install` or the build fails | Check that `node -v` shows 20.9 or newer |

## Contact

Email support@nexussolution.cloud.

## Licence

Copyright 2026 Nexus Solution. All rights reserved. Client names, logos and screenshots belong to their owners. three.js is used under the MIT licence.
