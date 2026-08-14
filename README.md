# Elliot Damarjian — Portfolio

Personal portfolio site built with Next.js, TypeScript, and Tailwind CSS. Fully static, no backend or database required.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, static export)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [react-icons](https://react-icons.github.io/react-icons/) for skill/tool logos

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it locally.

## Editing content

All resume-derived content (bio, skills, experience, projects, contact links) lives in one place: [src/lib/data.ts](src/lib/data.ts). Update that file rather than the component files to change what's displayed.

## Building

```bash
npm run build
```

This produces a fully static site in the `out/` directory (`next.config.ts` sets `output: "export"`), ready to be served by any static host.

