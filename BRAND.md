# Polish Beauty Lounge
Umm Al Quwain

## Mood

Linen, sage silk, pale oak, ribbed glass and eucalyptus give the lounge a calm, natural feel. The soft light of a spa meets the precise edges of a manicure counter.

## Palette

Linen, sage silk and oat veil fill the broad surfaces. Reserve espresso for buttons and small details. Keep soft sage and copper decorative.

| Token | Hex | Use |
|---|---|---|
| linen | #F7F3EC | main page background |
| sage silk | #E5E9DF | alternating section bands, cards |
| oat veil | #EFE8DC | calm panels, image mats, footer |
| espresso | #2C2622 | primary buttons, floating WhatsApp icon (never a full-width dark band) |
| soft sage | #A9B59C | decoration only |
| copper | #B8916A | fine rules and frames only |
| espresso ink | #2A2420 | headings, body text, links |
| deep sage | #4A5944 | small labels, numerals, captions |
| soft umber | #584C43 | secondary text |

### Contrast (WCAG, calculated)
| Text | linen #F7F3EC | sage silk #E5E9DF | oat veil #EFE8DC |
|---|---:|---:|---:|
| espresso ink #2A2420 | 13.84 | 12.43 | 12.57 |
| deep sage #4A5944 | 6.77 | 6.08 | 6.15 |
| soft umber #584C43 | 7.51 | 6.74 | 6.82 |
- linen #F7F3EC on espresso #2C2622: 13.49:1
- pale sage #CDD8C3 on espresso #2C2622: 10.09:1
The lowest text contrast is 6.08:1 for deep sage on sage silk.

## Typography

Arapey Regular sets the full wordmark, heads and service names. Its fine strokes and generous curved bowls let the title fill the width without making the page heavy. The true italic is reserved for the Roman step numerals and the decorative wordmark at the foot. Afacad Flux at 430 sets the reading text, captions and controls with the open spacing of a printed spa menu. Reading size starts at 19px with a 16px floor for labels. Both families use local Latin WOFF2 subsets. Their notices are in `fonts/licenses/`. The site is in English.

## Layout signature

The round ribbed pendants over the manicure bar give the pages their rhythm. Narrow nested ellipses form a glass globe next to the written name. A group of pendants at different heights descends into the opening story. Straight picture edges echo the counter, with a strip of fine vertical fluting beside selected portraits. Shape comes from the relationship between the upright glass lines and the soft italic type.

- At the bottom of the unboxed home photograph the name steps right on its second line, leaving the quiet story link in the space to the left of Lounge. On a phone the short service and city line sits beneath the name. At desktop width it sits opposite the name on the same baseline. The two fades stop outside the clear centre.
- The sage menu drops from above. The destinations run down the right on phones, with a staggered cluster of copper pendants hanging in the open left margin. At desktop width two columns meet under a single rail. Motion settles once and honours reduced motion.
- On Home, a set of large ruled names opens a service note alongside its own rectangular photograph. The Services page gives each subject a separate spread. This lets a reader choose by name or by photo and still works without scripting.
- Process portraits alternate across a central margin. Italic Roman numerals introduce the step titles and fine ribs continue the portrait edge. On phones the image always leads. Detail strips snap by hand. Inspiration pairs a full image with a smaller offset study.
- The booking close is light sage silk with an espresso action. The oat veil footer has compact columns, a location and phone bar, and the whole name in a single fading italic line along the bottom.

## Awwwards references
| Reference | URL | Design reference |
|---|---|---|
| Nailsy 128 | https://www.awwwards.com/sites/nailsy-128 | Service photography and the atmosphere of a nail salon. |
| Soho Skin | https://www.awwwards.com/sites/soho-skin | Quiet product layouts and natural colour blocking. |
| Bliss | https://www.awwwards.com/sites/bliss | The pace of the spa package story and the space between sections. |

## 21st.dev components
| Section | Awwwards reference | 21st.dev component | URL | Status |
|---|---|---|---|---|
| Header + menu | Nailsy 128 | Navbar (@geekles007) | https://21st.dev/@geekles007/components/navbar | design followed, coded fresh |
| Home hero (full-bleed photo, no box) | Soho Skin | Hero Section (@prebuiltui) | https://21st.dev/@prebuiltui/components/hero-section | design followed, coded fresh |
| Brand story / About | Bliss | Parallax Image (@pulkitxm) | https://21st.dev/@pulkitxm/components/parallax-image | design followed, coded fresh |
| Services (home + index) | Nailsy 128 | Bento Grid (@lavikatiyar) | https://21st.dev/@lavikatiyar/components/bento-grid | design followed, coded fresh |
| Process steps (zig-zag, 4:5) | Soho Skin | Stepper (@nyxbui) | https://21st.dev/@nyxbui/components/stepper | design followed, coded fresh |
| What's included | Bliss | Feature 2 (@shadcnblockscom) | https://21st.dev/@shadcnblockscom/components/feature-2 | design followed, coded fresh |
| Details row (CSS scroll-snap, no autoscroll) | Nailsy 128 | Blinds Slider (@reacthive) | https://21st.dev/@reacthive/components/blinds-slider | design followed, coded fresh |
| Guide page / who it's for | Soho Skin | Expandable Card (@kuratlielia) | https://21st.dev/@kuratlielia/components/expandable-card | design followed, coded fresh |
| Style inspiration gallery | Bliss | Media Gallery (@aadixc0de) | https://21st.dev/@aadixc0de/components/media-gallery | design followed, coded fresh |
| FAQ & booking | Nailsy 128 | Nested Bordered Accordion (@cnippet-dev) | https://21st.dev/@cnippet-dev/components/v-accordion-8 | design followed, coded fresh |
| Closing + contact | Soho Skin | Contact Block 21 (@uiable) | https://21st.dev/@uiable/components/uiable-block-contact-21 | design followed, coded fresh |
| Section ornament / divider | Bliss | Marquee (@haydenbleasel) | https://21st.dev/@haydenbleasel/components/marquee | design followed, coded fresh |
| Floating WhatsApp (plain <a>) | Nailsy 128 | Slide Action Button (@starc007) | https://21st.dev/@starc007/components/slide-action-button | design followed, coded fresh |
| Footer | Nailsy 128 | Footer with Big Wordmark (@vilqor/wordmark-footer) | https://21st.dev/@vilqor/components/wordmark-footer | Code fetched and styled for Polish Beauty Lounge |
