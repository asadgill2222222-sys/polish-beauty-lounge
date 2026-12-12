# Polish Beauty Lounge

## Art direction

The ribbed lights over the manicure bar appear as rings in the header, hanging pendants in the story and menu, and fine fluting beside straight portraits. The second line of the home title steps to the right to leave room for Our story. In the home service index each choice opens one spread. The visit uses facing 4:5 portraits, an italic Roman numeral and an image-first reading order on phones. The detail strip moves by touch, keyboard or its own controls. The last line of the footer sets the whole name in a fading italic.

Arapey Regular carries display type. Arapey Italic sets the numbers and footer signature. Afacad Flux at 430 sets the reading text, captions and controls. All three Latin WOFF2 subsets and both family notices are local in fonts/.

Linen #F7F3EC, sage silk #E5E9DF and oat veil #EFE8DC form the surfaces. Espresso ink #2A2420, soft umber #584C43 and deep sage #4A5944 carry type. Espresso #2C2622 anchors the booking action. Soft sage #A9B59C and copper #B8916A are decorative.

Deep sage on sage silk has the lowest specified text contrast at 6.08:1. The top fade ends at 80px and the bottom fade follows the actual title block. The [local checks](README.md#local-checks) measure palette contrast, rendered hero contrast and photo brightness.

## Content and images

- The three service pages cover hair colour, nails and spa packages. Guests can discuss combinations with the lounge on WhatsApp.
- WhatsApp links use the supplied number with a message for each page. The owner still needs to confirm the number. Contact has the full street address. Other pages name Umm Al Quwain.
- The closing section shows the Google rating of 4.6 without a review count. Recheck the live listing before sharing.
- The photographs illustrate “Style inspiration”. Home and the [share preview](images/whatsapp-preview.jpg) show the empty manicure bar. The three service heroes show treatments in progress.
- The Nails detail strip includes a glossy manicure. FAQ & booking opens with the row of sage bottles. The spa sequence shows steam, a hand scrub and a rest with tea.
- The site uses responsive WebP photographs. The hero and body crops use separate positions.

## Design sources

- [Nailsy 128](https://www.awwwards.com/sites/nailsy-128)
- [Soho Skin](https://www.awwwards.com/sites/soho-skin)
- [Bliss](https://www.awwwards.com/sites/bliss)

The footer uses the 21st.dev Footer with Big Wordmark reference. The implementation is static HTML and CSS. The divider follows the repeated motif of the marquee as a group of pendants. Story photographs stay still. The service index adapts the grid to changing samples. Where the mobile step sequence stacks, captions follow the portrait.

## Hero map

| Page | Hero | People in hero |
|---|---|---|
| [Home](index.html) | hero-mobile | No |
| [Services](services.html) | nails-tray | No |
| [Hair colour](services/hair-colour.html) | svc-colour | Yes |
| [Nails](services/nails.html) | svc-nails | Yes |
| [Spa packages](services/spa-packages.html) | svc-spa | Yes |
| [A visit, step by step](a-visit-step-by-step.html) | step-spa-steam | No |
| [Your lounge day](your-lounge-day.html) | guide-day | No |
| [Style inspiration](style-inspiration.html) | gallery-3 | No |
| [About](about.html) | about-lounge | No |
| [FAQ & booking](faq.html) | gallery-5 | No |
| [Contact](contact.html) | closing | No |

## Home

Hero — hero-mobile

Body in reading order — svc-colour, svc-nails, svc-spa, step-colour-consult, guide-day, gallery-1, gallery-2

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Pendant divider | [Bliss](https://www.awwwards.com/sites/bliss) | [Marquee (@haydenbleasel)](https://21st.dev/@haydenbleasel/components/marquee) | design followed, coded fresh |
| What would you like to keep? | [Bliss](https://www.awwwards.com/sites/bliss) | [Parallax Image (@pulkitxm)](https://21st.dev/@pulkitxm/components/parallax-image) | design followed, coded fresh |
| Hair, nails or spa? | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Bento Grid (@lavikatiyar)](https://21st.dev/@lavikatiyar/components/bento-grid) | design followed, coded fresh |
| From photo to mirror | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Stepper (@nyxbui)](https://21st.dev/@nyxbui/components/stepper) | design followed, coded fresh |
| Your lounge day | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Style inspiration | [Bliss](https://www.awwwards.com/sites/bliss) | [Media Gallery (@aadixc0de)](https://21st.dev/@aadixc0de/components/media-gallery) | design followed, coded fresh |
| Closing — Plan a visit | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Services

Hero — nails-tray

Body in reading order — svc-colour, svc-nails, svc-spa

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Hair colour | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Bento Grid (@lavikatiyar)](https://21st.dev/@lavikatiyar/components/bento-grid) | design followed, coded fresh |
| Nails | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Bento Grid (@lavikatiyar)](https://21st.dev/@lavikatiyar/components/bento-grid) | design followed, coded fresh |
| Spa packages | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Bento Grid (@lavikatiyar)](https://21st.dev/@lavikatiyar/components/bento-grid) | design followed, coded fresh |
| More than one idea? | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Closing — Let’s choose together | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Hair colour

Hero — svc-colour

Body in reading order — colour-shades, step-colour-consult, step-colour-apply, step-colour-rinse, step-colour-finish, detail-1, gallery-2

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Pendant divider | [Bliss](https://www.awwwards.com/sites/bliss) | [Marquee (@haydenbleasel)](https://21st.dev/@haydenbleasel/components/marquee) | design followed, coded fresh |
| The shade beside your own | [Bliss](https://www.awwwards.com/sites/bliss) | [Parallax Image (@pulkitxm)](https://21st.dev/@pulkitxm/components/parallax-image) | design followed, coded fresh |
| What’s included | [Bliss](https://www.awwwards.com/sites/bliss) | [Feature 2 (@shadcnblockscom)](https://21st.dev/@shadcnblockscom/components/feature-2) | design followed, coded fresh |
| From swatch to mirror | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Stepper (@nyxbui)](https://21st.dev/@nyxbui/components/stepper) | design followed, coded fresh |
| Reading a brown | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Blinds Slider (@reacthive)](https://21st.dev/@reacthive/components/blinds-slider) | design followed, coded fresh |
| Who it’s for | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Before you pick a shade and WhatsApp invitation | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Nested Bordered Accordion (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-accordion-8) | design followed, coded fresh |
| Closing — Tell us about your colour | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Nails

Hero — svc-nails

Body in reading order — nails-tray, step-nails-soak, step-nails-shape, step-nails-polish, step-pedicure, gallery-1, detail-2, gallery-5, gallery-3

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Pendant divider | [Bliss](https://www.awwwards.com/sites/bliss) | [Marquee (@haydenbleasel)](https://21st.dev/@haydenbleasel/components/marquee) | design followed, coded fresh |
| How you use your hands | [Bliss](https://www.awwwards.com/sites/bliss) | [Parallax Image (@pulkitxm)](https://21st.dev/@pulkitxm/components/parallax-image) | design followed, coded fresh |
| What’s included | [Bliss](https://www.awwwards.com/sites/bliss) | [Feature 2 (@shadcnblockscom)](https://21st.dev/@shadcnblockscom/components/feature-2) | design followed, coded fresh |
| At the nail bar | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Stepper (@nyxbui)](https://21st.dev/@nyxbui/components/stepper) | design followed, coded fresh |
| Shape, shade and shine | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Blinds Slider (@reacthive)](https://21st.dev/@reacthive/components/blinds-slider) | design followed, coded fresh |
| Who it’s for | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| At your fingertips and WhatsApp invitation | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Nested Bordered Accordion (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-accordion-8) | design followed, coded fresh |
| Closing — Bring a nail idea | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Spa packages

Hero — svc-spa

Body in reading order — spa-suite, step-spa-steam, step-spa-scrub, step-spa-rest, gallery-4

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Pendant divider | [Bliss](https://www.awwwards.com/sites/bliss) | [Marquee (@haydenbleasel)](https://21st.dev/@haydenbleasel/components/marquee) | design followed, coded fresh |
| Where would you slow down? | [Bliss](https://www.awwwards.com/sites/bliss) | [Parallax Image (@pulkitxm)](https://21st.dev/@pulkitxm/components/parallax-image) | design followed, coded fresh |
| What’s included | [Bliss](https://www.awwwards.com/sites/bliss) | [Feature 2 (@shadcnblockscom)](https://21st.dev/@shadcnblockscom/components/feature-2) | design followed, coded fresh |
| A possible spa visit | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Stepper (@nyxbui)](https://21st.dev/@nyxbui/components/stepper) | design followed, coded fresh |
| The texture of a scrub | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Blinds Slider (@reacthive)](https://21st.dev/@reacthive/components/blinds-slider) | design followed, coded fresh |
| Who it’s for | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Choosing your rituals and WhatsApp invitation | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Nested Bordered Accordion (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-accordion-8) | design followed, coded fresh |
| Closing — Plan your spa visit | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## A visit, step by step

Hero — step-spa-steam

Body in reading order — step-message, step-welcome, step-colour-consult, step-nails-soak, step-pedicure, step-spa-scrub, step-colour-finish, step-mirror

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Before you settle in | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Stepper (@nyxbui)](https://21st.dev/@nyxbui/components/stepper) | design followed, coded fresh |
| From the bowl to the mirror | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Stepper (@nyxbui)](https://21st.dev/@nyxbui/components/stepper) | design followed, coded fresh |
| Closing — Start with your message | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Your lounge day

Hero — guide-day

Body in reading order — nails-tray, colour-shades, spa-suite, gallery-4

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| The length you live with | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Find the light you like | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Choose a favourite ritual | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Put it in one note | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Expandable Card (@kuratlielia)](https://21st.dev/@kuratlielia/components/expandable-card) | design followed, coded fresh |
| Closing — Share your choices | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Style inspiration

Hero — gallery-3

Body in reading order — gallery-1, gallery-5, gallery-2, detail-1, gallery-4

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| The line at the tip | [Bliss](https://www.awwwards.com/sites/bliss) | [Media Gallery (@aadixc0de)](https://21st.dev/@aadixc0de/components/media-gallery) | design followed, coded fresh |
| Brown in daylight | [Bliss](https://www.awwwards.com/sites/bliss) | [Media Gallery (@aadixc0de)](https://21st.dev/@aadixc0de/components/media-gallery) | design followed, coded fresh |
| A softer texture | [Bliss](https://www.awwwards.com/sites/bliss) | [Media Gallery (@aadixc0de)](https://21st.dev/@aadixc0de/components/media-gallery) | design followed, coded fresh |
| Closing — Send us a detail you like | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## About

Hero — about-lounge

Body in reading order — step-colour-consult, step-spa-rest

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Pendant divider | [Bliss](https://www.awwwards.com/sites/bliss) | [Marquee (@haydenbleasel)](https://21st.dev/@haydenbleasel/components/marquee) | design followed, coded fresh |
| The things you notice | [Bliss](https://www.awwwards.com/sites/bliss) | [Parallax Image (@pulkitxm)](https://21st.dev/@pulkitxm/components/parallax-image) | design followed, coded fresh |
| A conversation in colour | [Bliss](https://www.awwwards.com/sites/bliss) | [Parallax Image (@pulkitxm)](https://21st.dev/@pulkitxm/components/parallax-image) | design followed, coded fresh |
| When you want to linger | [Bliss](https://www.awwwards.com/sites/bliss) | [Parallax Image (@pulkitxm)](https://21st.dev/@pulkitxm/components/parallax-image) | design followed, coded fresh |
| Closing — Come to the lounge | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## FAQ & booking

Hero — gallery-5

Body in reading order — step-message

Closing — closing

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Booking with the lounge | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Nested Bordered Accordion (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-accordion-8) | design followed, coded fresh |
| Before your appointment | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Nested Bordered Accordion (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-accordion-8) | design followed, coded fresh |
| Closing — Arrange your booking | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Contact

Hero — closing

Body in reading order — step-message

Closing — about-lounge

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Full-bleed hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Visit the lounge | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| On your way here | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Nested Bordered Accordion (@cnippet-dev)](https://21st.dev/@cnippet-dev/components/v-accordion-8) | design followed, coded fresh |
| Closing — Talk to the lounge | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Page not found

The [error page](404.html) uses a text heading on linen with links to Home, Services and Contact. It shares the Home page’s menu, booking message, closing section and footer.

| Section | Awwwards site | 21st.dev component + URL | Code fetched |
|---|---|---|---|
| Header and menu | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Navbar (@geekles007)](https://21st.dev/@geekles007/components/navbar) | design followed, coded fresh |
| Text hero | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Hero Section (@prebuiltui)](https://21st.dev/@prebuiltui/components/hero-section) | design followed, coded fresh |
| Closing — Plan a visit | [Soho Skin](https://www.awwwards.com/sites/soho-skin) | [Contact Block 21 (@uiable)](https://21st.dev/@uiable/components/uiable-block-contact-21) | design followed, coded fresh |
| Floating WhatsApp | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Slide Action Button (@starc007)](https://21st.dev/@starc007/components/slide-action-button) | design followed, coded fresh |
| Footer | [Nailsy 128](https://www.awwwards.com/sites/nailsy-128) | [Footer with Big Wordmark (@vilqor/wordmark-footer)](https://21st.dev/@vilqor/components/wordmark-footer) | Yes, styled for Polish Beauty Lounge |

## Image slots

Each name identifies a family of WebP files in `images/`.

| Slot | Ratio | Largest WebP | Photograph description |
|---|---|---|---|
| hero-mobile | 9:16 | 720 × 1280 | Ribbed glass pendants above a pale oak manicure bar with plush sage stools and eucalyptus. |
| svc-colour | 4:5 | 864 × 1080 | A colourist brushes warm brown colour through long hair above a linen cape. |
| svc-nails | 4:5 | 864 × 1080 | A nail technician paints a soft sage green coat on a nail at an oak counter. |
| svc-spa | 4:5 | 864 × 1080 | A therapist arranges folded towels beside a woman resting in a robe and towel turban. |
| step-colour-consult | 4:5 | 864 × 1080 | A colourist holds out a fan of brown hair swatches by a mirror. |
| step-colour-apply | 4:5 | 864 × 1080 | Gloved hands part dark hair with a fine comb and brush on a chocolate brown tint. |
| step-colour-rinse | 4:5 | 864 × 1080 | A stylist rinses colour from a woman’s hair at a pale basin. |
| step-colour-finish | 4:5 | 864 × 1080 | A stylist uses a round brush and dryer on glossy chocolate brown hair. |
| step-nails-soak | 4:5 | 864 × 1080 | Hands soaking in a small ceramic bowl of warm water and rose petals. |
| step-nails-shape | 4:5 | 864 × 1080 | A technician files the tips of the nails into soft ovals over a linen towel. |
| step-nails-polish | 4:5 | 864 × 1080 | A brush draws a creamy nude coat up to the glossy edge of a nail. |
| step-spa-steam | 4:5 | 864 × 1080 | Steam rising from a copper bowl with eucalyptus beside rolled towels. |
| step-spa-scrub | 4:5 | 864 × 1080 | A therapist works a grainy scrub over a hand and forearm beside a small bowl. |
| step-spa-rest | 4:5 | 864 × 1080 | A woman in a white robe rests beside the linen curtains with a cup of tea. |
| colour-shades | 4:5 | 864 × 1080 | Brown, caramel and copper hair swatches beside a tint brush on an oak counter. |
| nails-tray | 4:5 | 864 × 1080 | Glass bottles of sage, nude, blush, sand and deep red nail colour on a tray with a file. |
| spa-suite | 4:5 | 864 × 1080 | A spa bed, folded robe, copper bowl and eucalyptus in soft daylight. |
| step-message | 4:5 | 864 × 1080 | Hands holding a phone beside a cup of mint tea on an oak table. |
| step-welcome | 4:5 | 864 × 1080 | A receptionist greets a woman in a long dress at a pale oak desk. |
| step-pedicure | 4:5 | 864 × 1080 | A technician dries a foot with a white towel over a copper bowl of water and petals. |
| step-mirror | 4:5 | 864 × 1080 | A guest in an embroidered abaya watches a technician apply nude colour to her nails. |
| guide-day | 4:5 | 864 × 1080 | A rolled towel, green nail colour, shade samples, mint tea and eucalyptus on linen. |
| about-lounge | 4:5 | 864 × 1080 | A linen sofa with plush sage cushions beside an oak table and a ribbed glass lamp. |
| detail-1 | 1:1 | 1024 × 1024 | Caramel tones catch the light in a close view of glossy brown hair. |
| detail-2 | 1:1 | 1024 × 1024 | Close detail of a glossy sage green manicure against linen. |
| gallery-1 | 4:5 | 864 × 1080 | Creamy nude oval nails with narrow white tips on a linen cushion. |
| gallery-2 | 4:5 | 864 × 1080 | Smooth warm brown hair falling across the back of a high-necked sage blouse. |
| gallery-3 | 4:5 | 864 × 1080 | Two cream pedicure chairs with white towels and copper basins of water and petals. |
| gallery-4 | 4:5 | 864 × 1080 | White towels, a ceramic bowl of pale scrub and eucalyptus on an oak shelf. |
| gallery-5 | 4:5 | 864 × 1080 | A row of glass bottles ranging from light sage to forest green on linen. |
| closing | 4:5 | 864 × 1080 | Round glass pendant lights above an empty oak manicure bar and sage stools. |
