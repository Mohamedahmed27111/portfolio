# Mohamed Ahmed: portfolio

My personal site: what I work with, where I've worked and the projects I've built.

**Live:** https://portfolio-sable-ten-93.vercel.app

Built with Next.js, React and TypeScript, with plain CSS, and deployed on Vercel. The contact form sends email through [Resend](https://resend.com).

The text on the page is in `src/content.ts`, so a new job or project only needs a change there.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

For the contact form to send, add your Resend key to `.env.local`:

```
RESEND_API_KEY=your_resend_key
```
