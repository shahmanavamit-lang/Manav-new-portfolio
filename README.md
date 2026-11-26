# Manav Shah — Mindspace

An entirely separate portfolio: a draggable spatial room, persistent navigation dock, selectable project gallery, reading-room paper previews, profile spread, journey noticeboard, and contact scene. Both earlier portfolios remain untouched.

Open index.html directly in a browser. Everything is local, including fonts, portrait, certificates, résumé, and papers. JavaScript must be enabled for scene navigation.

Optional preview: run `npm run dev`, then open http://127.0.0.1:4182.
Build for static hosting: run `npm run build` and upload the contents of dist/. No npm install is needed. Node.js is needed only for building; Python 3 for the optional preview command.

Edit index.html for profile and journey content, mindspace.js for project content and interactions, papers.js for the preserved research overviews, and mindspace.css for styling.

Verified: JavaScript syntax, static build, desktop and 390px mobile presentation, project selection, paper opening/closing, and mobile page width. External destinations are retained from the original portfolio. This deliverable is a local website; it has not been published to a public URL.

## Offline portfolio assistant

The Let’s talk scene includes a local Q&A guide in chat.js. It matches questions to curated portfolio facts and provides relevant links. It is not a generative AI model. No API key or server is required; messages remain in memory in the current tab and are cleared on reload. Unknown questions are directed to Manav’s email.

## Final Connect upgrade

The homepage composition is preserved. Interior pages received gallery, reading-room, and noticeboard styling refinements. Connect now has a dedicated chat panel, contextual suggested questions, original repository links, project comparison, basic Hinglish matching, and editable mailto drafts. It does not generate unrestricted AI responses and never claims unlisted personal details.

The pure answer engine is in guide.js; presentation is in chat.js. Run npm test for 14 checks covering project identification, follow-ups, comparisons, topic switching, and unknown questions. Conversations are tab-local and clear on reload or Reset. Email drafts open in the visitor’s email app; they are not automatically sent.
