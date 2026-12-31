# Mohamed Ahmed: portfolio

My personal site: what I work with, where I've worked and the projects I've built.

**Live:** https://portfolio-sable-ten-93.vercel.app

Built with Next.js, React and TypeScript, with plain CSS, and deployed on Vercel. The contact form sends email through [Resend](https://resend.com).

The text on the page is in `src/content.ts`, so a new job or project only needs a change there.

## Where things are

```
src/app/               the page, the layout and the contact API route
src/components/        the form, the slideshow and the other interactive parts
src/components/scroll/ the scroll animations, one file per part of the page
src/lib/               site details and the rules for the contact form
tests/                 tests for the contact form and its API route
```

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To run the tests:

```bash
npm test
```

For the contact form to send, add your Resend key to `.env.local`:

```
RESEND_API_KEY=your_resend_key
```
