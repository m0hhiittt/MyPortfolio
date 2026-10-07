# Mohit Arora — Portfolio (React + TypeScript)

A single-page portfolio built with **React, TypeScript, Vite and Tailwind CSS**. There is no backend.

## Run it

```bash
npm install
npm run dev        # open the address it prints (http://localhost:5173)
npm run build      # production build goes to /dist
```

## How the project is organised

```
public/
  Mohan_Arora_Resume.pdf     <- the "Download Resume" file (replace it to update)
src/
  main.tsx                   <- starts React
  App.tsx                    <- the whole page: lists the sections in order
  index.css                  <- animations + shared styles (glow cards, buttons...)
  data/
    portfolio.ts             <- ALL the text: skills, projects, experience, stages...
    architecture.ts          <- boxes and arrows of the Azure diagram
    images.ts                <- imports every image once
  hooks/                     <- small reusable helpers
    useInView.ts             <- "has this scrolled into view?"
    useScrollProgress.ts     <- how far down the page (0 to 1)
    useCountUp.ts            <- numbers counting up
    useTyped.ts              <- typewriter text
  components/                <- one file per section / UI piece
    Hero, Stats, Marquee, TechStack, FeaturedProject, Architecture,
    Experience, Projects, CaseStudy, DevOps, Contact, Footer, Header ...
```

**To change content, edit `src/data/portfolio.ts`.** You rarely need to touch a component.

## Contact form -> your Gmail (one-time setup)

The form uses [Web3Forms](https://web3forms.com), which forwards messages to your inbox.

1. Go to https://web3forms.com, enter `mohanarora987@gmail.com`, click **Create Access Key**.
2. The key arrives in your Gmail. Copy `.env.example` to a new file named `.env` and paste it:
   `VITE_WEB3FORMS_KEY=your-key`
3. Restart `npm run dev`. Send a test message from the form.
4. When deploying (Vercel / Netlify / etc.), add the same `VITE_WEB3FORMS_KEY` variable in the
   hosting dashboard's Environment Variables, then redeploy.

If sending ever fails, the form shows an "email me directly" link so visitors can still reach you.

## Auto-scrolling logo rows

`src/components/Marquee.tsx`. The movement is a plain CSS animation, so scrolling the page
cannot change its speed. Change `SPEED` (pixels per second) at the top of the file to adjust it.
