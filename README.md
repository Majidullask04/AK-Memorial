# AK Memorial Homoeopathic Clinic

The clinic website for **Dr. MD Akhtaruzzaman**, Consultant Homoeopath, with chambers in Rejinagar,
Beldanga and Amtala, Murshidabad (West Bengal).

Patients can read the doctor's credentials, understand how a consultation works, find the nearest
chamber, and prepare a WhatsApp booking request — all from one page that is designed to work on a
budget Android phone as well as a desktop.

## Stack

- React 19 + TypeScript, bundled by Vite 7
- Tailwind CSS v3 with a locked token set in `src/index.css` and `tailwind.config.js`
- Radix Accordion (FAQ only) and Lucide icons
- Flask (`app.py`) serves the built `dist/` folder as a single page

## Design system

| Token | Value | Role |
| --- | --- | --- |
| `--canvas` | `#F8F6F1` | page background |
| `--band` | `#EFECE4` | alternate section surface |
| `--surface` | `#FFFFFF` | cards |
| `--hairline` | `#E2DDD3` | 1px borders |
| `--ink` | `#122320` | headings and body |
| `--ink-muted` | `#4A5C58` | secondary copy (6.5:1 on canvas) |
| `--accent` | `#0F5C4D` | buttons, links, active states |
| `--accent-tint` | `#E6F2EF` | badge and icon fills |
| `--bronze` | `#9A6B3F` | metadata icons only |

Type: **Cormorant Garamond** for display headings, **Manrope** for body and UI, with
`tabular-nums` on phone numbers and Registration No. 32853. Fonts are linked from `index.html`
so there is no render-blocking `@import` in the stylesheet.

## Project structure

```text
AK-Memorial/
├── index.html              # metadata, OpenGraph, fonts, MedicalClinic + Physician JSON-LD
├── app.py                  # Flask: serves dist/ and /health
├── run_local.sh            # venv + npm build + flask, from the repo root
├── public/images/          # the five verified clinic photographs
├── src/
│   ├── components/         # Reveal (IntersectionObserver), MobilePatientBar, ui/accordion
│   ├── content/siteData.ts # every verified clinic fact in one place
│   ├── context/            # booking state shared by chamber cards and the form
│   ├── lib/                # WhatsApp + scroll helpers
│   ├── sections/           # Hero, DoctorProfile, CarePhilosophy, Services, ConsultationFlow,
│   │                       # ClinicChambers, FAQ, ContactForm, Footer, Navigation
│   ├── App.tsx
│   └── index.css           # tokens, base styles, component classes
└── qa/                     # Playwright verification scripts
```

## Local development

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build
npm run preview
```

### Serving through Flask

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
npm install && npm run build
python app.py      # http://127.0.0.1:5000  (health check at /health)
```

`run_local.sh` does all of the above in one step.

## Verification

The `qa/` folder holds the checks used to sign off the page. Install Playwright once, start the
preview server, then run each script:

```bash
npm install --prefix qa
npm run build && npm run preview -- --port 4188 &

node qa/qa.mjs        # 4 viewports: layout, overflow, images, FAQ, chamber sync, form, drawer
node qa/geometry.mjs  # measured boxes: grid balance, section rhythm, portrait framing
node qa/audit.mjs     # tokens, contrast, reduced motion, a11y surface, copy hygiene
```

Screenshots from `qa.mjs` are written to `qa/shots/`.

## Content rules

Everything a patient reads comes from `src/content/siteData.ts`: the doctor's qualifications
(`B.H.M.S. (W.B.U.H.S.)`, `MPH`, `PGT (WBUHS)`), Registration No. `32853`, the NIH internship,
three chamber locations, both phone lines, email and the Facebook page. Do not add testimonials,
star ratings, fees or opening hours that are not confirmed by the clinic.
