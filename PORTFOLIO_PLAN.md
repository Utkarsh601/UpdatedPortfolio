# Utkarsh Mishra | Full-stack portfolio plan

## Goal

Help a hiring manager understand Utkarsh’s contribution to a team, inspect independently built software and start a conversation. The proposed audience is full-stack engineering teams building interactive products and applied AI tools.

## Content and publication

| Section | Launch content | Publication check |
| --- | --- | --- |
| Professional experience | Qualtech progression from trainee to Associate Engineering Analyst, then the earlier Telaverge R&D internship | Verify dates, title and permitted wording. Credit the team and identify individual contributions. |
| Personal projects | Notizen as the first candidate, then this portfolio once shipped | Verify authorship, repository visibility, setup instructions and working demo links. |
| About | Short introduction, degree, selected skills linked to examples | Remove stale student copy, course descriptions and unverified claims. |
| Contact | GitHub, LinkedIn, contact form and a public résumé | Prepare a separate résumé without the street address, private phone number or restricted work details. |

Keep company work in Experience. Check employment terms, confidentiality obligations and employer policy before publishing. Leave out product and client names, internal metrics, implementation details, screenshots, diagrams, data and code unless cleared. Anonymizing a project alone does not establish permission. If uncertain, use permitted role details only. Keep sensitive material out of the repository and CMS, including drafts.

Possible wording for review

> At Qualtech, I contributed to a team building tools for financial onboarding. I worked on the visual editor and built validation and simulation features that let users test workflows before publishing.

For independent proof of React skills, build an original interactive example around planning a community event. Visitors connect tasks, test a schedule and see a useful error if two tasks depend on each other. Use fictional data and a fresh design. This is optional after launch.

## GitHub review, 22 December 2026

The [public profile](https://github.com/Utkarsh601?tab=repositories) listed 16 repositories. This review used public metadata, repository trees, selected source files and README files. Demo checks covered HTTP responses only. No accounts were created.

| Candidate | Evidence and release decision |
| --- | --- |
| [Notizen](https://github.com/Utkarsh601/NoteApp) | First choice after fixes. React JavaScript/JSX, Express and MongoDB with user-specific notes, tags, search and pinning. Reconcile the résumé’s TypeScript claim. The listed demo returned HTTP 500 twice. Keep it off the site until the checks below pass. |
| [Shopping Cart](https://github.com/Utkarsh601/Shopping-Cart) | Optional older example of React, Redux Toolkit and product fetching. The homepage returned HTML. Verify product loading and cart behavior before linking. |
| [Face and Eye Detection](https://github.com/Utkarsh601/Face-Recognition) | OpenCV and Streamlit detect faces and eyes. No identity matching demonstrated. The app title mentions CyFuture. Confirm project ownership and sharing rights before listing. |
| Other repositories | Archive earlier portfolio versions and exercises from the featured list. Exclude empty repositories and the subanalytics fork from original work. |

### Before featuring Notizen

1. The public backend saves and compares passwords directly. Replace this with a maintained password hashing library following [OWASP guidance](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html). If real accounts exist, address existing records and require password resets before reopening sign-ups.
2. Review the tracked frontend environment and backend configuration files for private credentials. Rotate any exposed secrets. File names alone do not establish exposure.
3. Restore the demo and test sign-up, sign-in, CRUD, search, pinning and isolation between two test accounts. Add repeatable tests.
4. Replace README placeholders with verified links, original screenshots and setup instructions. Document one implementation decision and its trade-offs.

### Profile and project priorities

Refresh the [profile README](https://github.com/Utkarsh601/Utkarsh601) and bio to reflect professional React, TypeScript, Node.js and applied AI work. Remove outdated learning and current-project lines. Pin only tested, documented work.

If Notizen is still unavailable at launch, lead with approved experience and the shipped portfolio itself. A small original React Flow event planner would add stronger evidence of current work than more tutorial projects. Keep it separate from employer code and designs.

## Selected design — 02 Workflow

The [interactive preview](design/concepts.html) opens on Workflow. The concept switcher is for design review only.

- Use charcoal (#101419), off-white (#eef2f6) and mint (#9df1c7), with bold sans-serif headings and compact monospace labels. Reserve the dotted grid for the workflow panel.
- Pair the introduction and experience link with the event planner on desktop. Stack the introduction first on phones. Keep work and contact accessible without completing the demo.
- Include the small simulator at launch. Visitors can change venue and date readiness, test an invitation and see which step is missing. Announce results to screen readers and never send real invitations.
- Keep the expandable work list with visible employment, internship and personal project labels. Use separate detail pages for independent projects.

## Visitor experience

- **Home** — concise introduction, View projects and Résumé actions, experience highlights, personal project preview and contact. Keep both work categories visible on mobile.
- **Experience** — employer timeline with role, dates, team context and individual contribution. No private repository or demo buttons.
- **Projects** — independent work only. Each detail page covers the user problem, a working example, a technical decision, a trade-off, tests and verified links.
- **Contact** — short form with pending, success and recoverable error states. Provide a working email fallback.
- **Admin** — private editing, preview, publish and unpublish controls for project entries.

Use strong typography, high contrast, generous spacing and real personal project screenshots. Replace floating icons with skills demonstrated in context. Support keyboard navigation, reduced motion and narrow screens. Keep About on the homepage initially.

## Proposed architecture

Use one Next.js application with TypeScript and Tailwind. Render public content on the server, using client components for forms and interactive demos. Use PostgreSQL with Prisma for projects. Keep the short experience timeline in reviewed source files. Host on Vercel with managed PostgreSQL, subject to budget.

| Data or operation | Design |
| --- | --- |
| Project | Unique slug, title, summary, case study, stack, image and alt text, optional repository and demo URLs, draft or published status, timestamps |
| Public reads | Return published records only, including metadata and sitemap. Unknown and draft slugs return 404. Refresh affected pages after publication changes. |
| Admin writes | Auth.js with a single allowed owner account. Verify identity and authorization on every server mutation. Validate inputs and URLs. |
| Contact | Validate on the server, rate limit submissions and deliver through an email provider. Avoid storing message bodies in the database or logs. |
| Assets | Start with reviewed static files. Keep service credentials server-side and separate preview from production data. |

## Delivery sequence

1. **Content review.** Verify personal repositories and public links, draft approved experience summaries and prepare the public résumé. Launch can proceed without company case studies.
2. **Design.** Produce mobile and desktop layouts for Home and one project detail page. Check that visitors can distinguish employment from personal ownership at a glance.
3. **Foundation.** Preserve the current deployment while building on a separate branch. Configure strict TypeScript, linting, migrations, CI and preview deployments. Build navigation and responsive layouts.
4. **First complete feature.** Create a draft project in the admin area, preview it privately, publish it to the public listing and detail page, then verify unpublishing removes it everywhere.
5. **Public release.** Add reviewed content, contact delivery, metadata, sitemap and accessible media. Test the production build, keyboard navigation, mobile layout, broken links, denied admin access, draft isolation and email failure recovery. Verify backups and deployment rollback before switching traffic.
6. **Later additions.** Consider expanding the hero simulator into a standalone workflow editor. Add a blog only when articles are ready. Defer analytics and an AI assistant until there is a clear visitor need.

## Decisions to confirm before development

- Target roles.
- Whether editing projects in a dashboard is worth maintaining authentication and a database.
- Hosting budget and which employer details are cleared for public use.
