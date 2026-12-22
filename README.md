# The Hoop

A responsive, accessible, community-first referral and information site built with Next.js App Router, TypeScript, and CSS.

## Run locally

```bash
npm install
npm run dev
```

Run the component tests with `npm test`, and create a production build with `npm run build`.

## Copy and organization details

The source `Shareable of The Hoop.docx` was not present in the project workspace when this site was created. Working mission, vision, about, and values copy is centralized in `src/lib/content.ts`; replace it with the approved exact language before launch. The same file contains service-area and contact placeholders. Review all visible `TODO` notes and confirm program details, eligibility, privacy, accessibility, nondiscrimination, nonprofit/fiscal sponsor, and contact information before publishing.

## Replace the emblem

`public/hoop-emblem.svg` is an original, temporary vector placeholder based on the visual direction in the project brief; it is not the supplied organization artwork. Export the approved vector from `aaronfaletogo FO52359B2DA05 REV2.ai` to an optimized SVG and replace this file while preserving the name, or update the image paths in the header, hero, and footer. Check that the exported SVG has a suitable `viewBox`, no editor metadata, and accessible alt text is still provided at each meaningful image use.

## Connect intake submissions

`src/components/intake-form.tsx` provides required-field and email validation and a transparent preview-only status. It does not transmit or store personal information. To accept live inquiries, add a server-side endpoint or trusted form provider, validate and sanitize input server-side, configure spam prevention and privacy/retention practices, then replace the preview submit handler and confirmation with explicit success and error states. Do not collect sensitive legal, health, or case details through this general intake form.
