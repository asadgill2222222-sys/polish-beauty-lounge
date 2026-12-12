import { dependency } from './dependencies.mjs';
import { inspectContrast } from './contrast-render.mjs';
const { chromium } = (await dependency('playwright-core')).default;
import { pages, serve, mobile, executablePath } from './server.mjs';

const widths = [360,390,430];
const routes = [...pages, '404.html'];
const {server, origin} = await serve();
const issues = [];
let browser;

function inspectLayout() {
  const errors = [];
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) errors.push('Horizontal overflow');
  const scope = document.querySelector('dialog[open]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.textContent.trim() || node.parentElement.closest('script,style,svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().height && node.parentElement.checkVisibility() &&
        parseFloat(getComputedStyle(node.parentElement).fontSize) < 16) {
      errors.push('Small text: ' + node.textContent.trim());
    }
  }
  for (const el of scope.querySelectorAll('a,button,summary,input,select,textarea')) {
    if (!el.checkVisibility({visibilityProperty:true})) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) errors.push('Small target: ' + el.outerHTML.slice(0,120));
  }
  const footer = document.querySelector('footer');
  for (const summary of footer.querySelectorAll('summary')) {
    if (innerWidth < 768 && Math.abs(summary.getBoundingClientRect().height - 56) > .1) errors.push('Small footer summary');
  }
  for (const link of footer.querySelectorAll('a')) {
    if (link.checkVisibility() && link.getBoundingClientRect().width && !link.matches(':focus-visible,:hover')) {
      const lines = document.createRange();
      lines.selectNodeContents(link);
      if(lines.getClientRects().length > 1 || link.clientHeight < 44) errors.push('Footer link rows');
    }
    if (!link.matches(':focus-visible,:hover') && getComputedStyle(link).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  }
  if (footer.querySelector('.big').scrollWidth > footer.clientWidth) errors.push('Wordmark overflow');
  return errors;
}

async function inspectReferences(servicePage) {
  const errors = [];
  const urls = new Set();
  const published = new URL(document.querySelector('link[rel="canonical"]').getAttribute('href'));
  const canonicalPath = location.pathname === '/index.html' ? '/' : location.pathname;
  if (published.href !== published.origin + canonicalPath ||
      document.querySelector('meta[property="og:url"]')?.content !== published.href) {
    errors.push('Canonical or social URL mismatch');
  }
  for (const selector of ['meta[property="og:image"]','meta[name="twitter:image"]']) {
    if (document.querySelector(selector)?.content !== published.origin + '/images/whatsapp-preview.jpg') errors.push('Incorrect share image');
  }
  const expected = new URL('https://wa.me/971509669393');
  function checkReference(value, base, isLink = false) {
    let url;
    try {
      url = new URL(value, base);
    } catch {
      errors.push('Invalid URL ' + value);
      return;
    }
    if (isLink && /wa\.me/i.test(value)) {
      if (url.origin !== expected.origin || url.pathname !== expected.pathname ||
          url.username || url.password || url.hash || /%(?![0-9a-f]{2})/i.test(value) ||
          [...url.searchParams.keys()].some(key => key !== 'text') ||
          (url.search && (url.searchParams.getAll('text').length !== 1 || !url.searchParams.get('text')?.trim()))) {
        errors.push('Invalid WhatsApp link ' + value);
      }
    }
    if (isLink && url.hostname === 'wa.me' && !url.searchParams.get('text')?.startsWith("Hello Polish, ")) errors.push('Incorrect prefill');
    if (url.protocol === 'tel:' && url.href !== 'tel:+971509669393') errors.push('Incorrect phone');
    if (url.hostname.endsWith('google.com') && url.href !== 'https://www.google.com/maps/search/?api=1&query=Polish%20Beauty%20Lounge%20Umm%20Al%20Quwain') errors.push('Incorrect Maps link');
    if (url.origin === published.origin) url = new URL(url.pathname + url.search + url.hash, location.origin);
    if (url.origin === location.origin) urls.add(url.href);
    else if (!isLink && !['data:', 'blob:'].includes(url.protocol)) errors.push('Remote asset ' + value);
  }
  for (const el of document.querySelectorAll('[src],[href],[srcset],[imagesrcset],meta[property="og:image"],meta[property="og:url"],meta[name="twitter:image"]')) {
    for (const key of ['src','href','srcset','imagesrcset','content']) {
      const value = el.getAttribute(key);
      if (!value) continue;
      const items = key.endsWith('srcset') ? value.split(',').map(item => item.trim().split(/\s+/)[0]) : [value];
      for (const item of items) checkReference(item, document.baseURI, el.tagName === 'A');
    }
  }
  const visitedSheets = new Set();
  function inspectSheet(sheet) {
    if (visitedSheets.has(sheet)) return;
    visitedSheets.add(sheet);
    const base = sheet.href || document.baseURI;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) checkReference(match[1], base);
      if (rule.styleSheet) inspectSheet(rule.styleSheet);
    }
  }
  for (const sheet of document.styleSheets) inspectSheet(sheet);
  for(const el of document.querySelectorAll('.hero-copy,.title,.title *,header .word,header button')){
    const style=getComputedStyle(el);
    if(style.boxShadow!=='none'||parseFloat(style.borderTopWidth)!==0||style.backgroundColor!=='rgba(0, 0, 0, 0)' || style.backgroundImage!=='none') errors.push('Box behind '+el.tagName);
  }
  const floating = document.querySelector('a.float');
  if (!floating || document.querySelectorAll('.float').length!==1 || floating.tagName!=='A' || !floating.hasAttribute('hidden') || !floating.hasAttribute('inert') || floating.href !== document.querySelector('.closing .primary').href ||
      floating.getAttribute('aria-label') !== 'Chat with Polish Beauty Lounge on WhatsApp') errors.push('Incorrect floating WhatsApp link');
  const route = location.pathname.slice(1).replace(/\.html$/, '') || 'index';
  const title = document.querySelector('h1').textContent.trim();
  const home = route === 'index';
  const missing = route === '404';
  const chat = home || missing ? "Hello Polish, I'd like to book a visit." : "Hello Polish, I'd like to ask about " + title + ".";
  for (const link of document.querySelectorAll('a[href*="wa.me"]')) {
    const message=new URL(link.href).searchParams.get('text');
    if (link.href!==floating?.href || (home||missing||servicePage ? message!==chat : !message?.includes(title))) errors.push('Incorrect page prefill on '+route);
  }
  const fresha='https://www.fresha.com/a/polish-beauty-lounge-salon-umm-al-quwain-naad-alswad-st-al-muqta-industrial-area-oxmw9xwk';
  const instagram='https://www.instagram.com/polish_ae/';
  for(const a of document.links) {
    if (a.origin===location.origin || ['wa.me','www.google.com'].includes(a.hostname) || a.protocol==='tel:') continue;
    if (a.href===fresha) {
      if (!a.relList.contains('noopener') || a.target!=='_blank' || a.textContent!=='See the full menu and book on Fresha') errors.push('Booking link attributes');
    } else if(a.href!==instagram || (!a.closest('footer') && route!=='contact')) errors.push('Unexpected external destination '+a.href);
  }
  if (!document.querySelector('.closing a[href="'+fresha+'"]') || !document.querySelector('footer a[href="'+instagram+'"]')) errors.push('Missing external destination');
  const preloads = [...document.querySelectorAll('link[rel="preload"][as="image"]')];
  if (missing) {
    const links = [...document.querySelectorAll('.hero a')].map(a => a.getAttribute('href'));
    if (preloads.length || document.querySelector('.hero img') ||
        document.querySelector('meta[name="robots"]')?.content !== 'noindex' ||
        links.join() !== '/index.html,/services.html,/contact.html') errors.push('Error page content');
  } else {
    const hero = document.querySelector('.hero img');
    if (!hero || preloads.length !== 1 || preloads[0].imageSrcset !== hero.srcset ||
        preloads[0].imageSizes !== hero.sizes || preloads[0].fetchPriority !== 'high' ||
        !matchMedia(preloads[0].media || 'all').matches) errors.push('Mismatched hero preload');
    if (document.querySelector('.hero a[href*="wa.me"],.hero button') || (!home && document.querySelector('.hero a'))) errors.push('Hero actions');
  }
  const fonts = [...document.querySelectorAll('link[rel="preload"][as="font"]')];
  if (fonts.length !== 2 || fonts.some(f => !f.hasAttribute('crossorigin') || f.type !== 'font/woff2') ||
      fonts.map(f => new URL(f.href).pathname).sort().join() !== '/fonts/body.woff2,/fonts/display.woff2') errors.push('Font preloads');
  if(!document.querySelector('button.toggle[aria-expanded="false"][aria-controls="menu"][aria-label="Open menu"]') || !document.querySelector('dialog#menu')) errors.push('Menu contract');
  const ratings = [...document.body.innerText.matchAll(/\d\.\d on Google/g)];
  if (ratings.length !== 1 || ratings[0][0] !== '4.6 on Google' ||
      ![...document.querySelectorAll('.closing span')].some(el => el.textContent === ratings[0][0]) ||
      /\b\d[\d,]*\s+(?:Google\s+)?reviews?\b/i.test(document.body.innerText)) errors.push('Incorrect or misplaced rating');
  const tel = document.querySelector('.closing a[href="tel:+971509669393"]');
  const mapLinks = [...document.querySelectorAll('.closing a')].filter(link => link.hostname === 'www.google.com');
  if (!tel || !['Open in Google Maps','Read our reviews on Google'].every(label => mapLinks.some(link => link.textContent === label))) errors.push('Missing contact details');

  for(const el of document.querySelectorAll('footer summary')) if(innerWidth<768 && el.getBoundingClientRect().height<44) errors.push('Small footer summary');
  for(const el of document.querySelectorAll('footer a')) if(getComputedStyle(el).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  if(!document.querySelector('footer .big[aria-hidden="true"]')) errors.push('Missing decorative wordmark');
  const menuRoutes = [...document.querySelectorAll('#menu nav a')].map(a=>a.pathname);
  const order = ["/index.html","/services.html","/services/hair-colour.html","/services/nails.html","/services/spa-packages.html","/a-visit-step-by-step.html","/your-lounge-day.html","/style-inspiration.html","/about.html","/faq.html","/contact.html"];
  if(menuRoutes.join()!==order.join()) errors.push('Menu routes');
  for(const image of document.images){
    const hero=!!image.closest('.hero');
    if(!image.closest('picture') || !image.srcset || !image.sizes || !image.alt || !image.hasAttribute('width') || !image.hasAttribute('height')) errors.push('Incomplete image metadata');
    if(hero ? image.loading==='lazy'||image.fetchPriority!=='high' : image.loading!=='lazy'||image.decoding!=='async') errors.push('Image loading');
  }
  for(const el of document.querySelectorAll('.step picture')) {
    const r=el.getBoundingClientRect();
    if(r.bottom>el.closest('.step').querySelector('h3').getBoundingClientRect().top) errors.push('Process is not image-first');
    if(Math.abs(r.width/r.height-.8)>.015) errors.push('Step image aspect ratio');
  }
  if (servicePage) {
    for (const selector of ['.spread','.included','.journey','.finishing','.audience','.faq-section','.enquiry','.closing']) {
      if (!document.querySelector(selector)) errors.push('Missing ' + selector);
    }
    if (document.querySelectorAll('.step').length !== (location.pathname.endsWith('spa-packages.html') ? 3 : 4) || ![5,6].includes(document.querySelectorAll('.faq-section details').length)) errors.push('Incomplete service sections');
    if (![...document.querySelectorAll('h2')].some(h => h.textContent === 'Who it’s for')) errors.push('Missing audience');
    const name = document.querySelector('h1')?.textContent.trim();
    const prefill = "Hello Polish, I'd like to ask about " + name + ".";
    if (![...document.querySelectorAll('a[href^="https://wa.me/"]')].some(link =>
      new URL(link.href).searchParams.get('text') === prefill)) errors.push('Missing exact service enquiry');
  }
  await Promise.all([...urls].map(async href => {
    const url = new URL(href);
    try {
      const response = await fetch(url, {method:url.hash ? 'GET' : 'HEAD'});
      if (!response.ok) {
        errors.push('Missing ' + href);
      } else if (url.hash) {
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!html.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push('Missing fragment ' + href);
      }
    } catch (error) {
      errors.push('Cannot check ' + href + ' (' + error.message + ')');
    }
  }));
  return errors;
}

async function inspectDetails(page, report, servicePage) {
  const details = await page.locator('details:visible').all();
  if (servicePage && !details.length) report('Missing service FAQs');
  for (const item of details) {
    const summary = item.locator(':scope > summary');
    const name = await summary.textContent();
    const wasOpen = await item.evaluate(el => el.open);
    await summary.focus();
    await page.keyboard.press('Enter');
    if (await item.evaluate(el => el.open) === wasOpen) report('Enter failed on ' + name);
    await page.keyboard.press('Space');
    if (await item.evaluate(el => el.open) !== wasOpen) report('Space failed on ' + name);
  }
}

async function inspectStrip() {
  const strip = document.getElementById('studies');
  if (!strip) return [];
  const controls = document.querySelector('.controls');
  const [previous, next] = controls.querySelectorAll('button');
  const limit = strip.scrollWidth - strip.clientWidth;
  const narrow = innerWidth < 768;
  if (narrow && strip.firstElementChild.clientWidth < strip.clientWidth * .75) return ['Detail images compressed on phone'];
  if (!narrow && strip.children.length === 2) return controls.hidden && limit < 2 ? [] : ['Two-up detail layout'];
  if (controls.hidden || limit < 2 || !previous.disabled || next.disabled) return ['Detail control state at start'];
  if (getComputedStyle(strip).scrollSnapType !== 'x mandatory') return ['Detail snap points missing'];
  for (const button of [next, previous]) {
    for (let i = 1; !button.disabled && i < strip.children.length; i++) {
      const from = strip.scrollLeft;
      button.click();
      await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
      if ((strip.scrollLeft - from) * (button === next ? 1 : -1) < 2) return ['Detail control did not move'];
      if (window.scrollX || document.documentElement.scrollWidth > innerWidth) return ['Detail overflow outside strip'];
    }
    const target = button === next ? limit : 0;
    if (!button.disabled || Math.abs(strip.scrollLeft - target) > 1) return ['Detail sequence incomplete'];
  }
  return [];
}

try {
  // The local server allowlists the public pages and their assets.
  browser = await chromium.launch({timeout:1800000,executablePath,args:['--no-sandbox']});
  for (const file of routes) {
    const route = '/' + file;
    const servicePage = file.startsWith('services/');
    for (const width of widths) {
      const page = await browser.newPage(mobile(width));
      page.setDefaultTimeout(1800000);
      const report = message => issues.push(route + ' ' + width + ': ' + message);
      page.on('pageerror', error => report(error.message));
      page.on('response', response => { if (response.status() >= 400) report(response.status() + ' ' + response.url()); });
      page.on('request', request => { if (new URL(request.url()).origin !== origin) report('Remote request ' + request.url()); });
      await page.goto(origin + route);
      await page.evaluate(() => document.fonts.ready);
      (await page.evaluate(inspectLayout)).forEach(report);
      if (width === widths[0]) (await page.evaluate(inspectReferences, servicePage)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      for (const disclosure of await page.locator('details').all()) {
        await disclosure.evaluate(el=>el.open=true);
        (await page.evaluate(inspectLayout)).forEach(report);
        (await page.evaluate(inspectContrast)).forEach(report);
        await disclosure.evaluate(el=>el.open=false);
      }
      const floating = page.locator('.float');
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Floating link active at the hero');
      await page.evaluate(() => scrollTo(0,document.querySelector('.hero').offsetHeight - 10));
      await page.waitForTimeout(60);
      if(await floating.isVisible() || !await floating.evaluate(el=>el.inert)) report('Floating link before hero exit');
      await page.evaluate(() => scrollTo(0,document.querySelector('.hero').offsetHeight + 10));
      await floating.waitFor({state:'visible'});
      if (!await floating.evaluate(el => el.matches('a') && el.offsetWidth>=44 && el.offsetHeight>=44 && el.href===document.querySelector('.closing .primary').href && el.getBoundingClientRect().bottom<innerHeight && el.getBoundingClientRect().right<innerWidth)) report('Floating anchor, target or destination');
      if (!await page.locator('header.past-hero').count()) report('Header after hero');
      if (await floating.evaluate(el => el.inert)) report('Floating link inert after hero');
      // Align with the top scroll padding so the short error page stays past the hero.
      await page.locator('.closing .primary').evaluate(async el => {
        el.scrollIntoView({block:'start',behavior:'instant'});
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      });
      if (!await floating.isVisible() || await floating.evaluate(el => el.inert)) report('Floating link unavailable below hero');
      await inspectDetails(page, report, servicePage);
      if (servicePage) {
        await page.emulateMedia({reducedMotion:'reduce'});
        (await page.evaluate(inspectStrip)).forEach(report);
      }
      const toggle = page.getByRole('button',{name:'Open menu'});
      await toggle.click();
      await page.getByRole('dialog').evaluate(el => Promise.all(el.getAnimations({subtree:true}).map(a => a.finished)));
      if (!await page.getByRole('dialog').isVisible() || await toggle.getAttribute('aria-expanded') !== 'true') report('Menu failed to open');
      (await page.evaluate(inspectLayout)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      const menuItems=page.locator('#menu a,#menu button');
      await menuItems.last().focus();
      await page.keyboard.press('Tab');
      if(!await menuItems.first().evaluate(el=>el===document.activeElement)) report('Tab escaped menu');
      await page.keyboard.press('Shift+Tab');
      if(!await menuItems.last().evaluate(el=>el===document.activeElement)) report('Shift+Tab escaped menu');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.activeElement === document.querySelector('.toggle'));
      await page.close();
    }
    if (servicePage) {
      const page = await browser.newPage({...mobile(390), javaScriptEnabled:false});
      await page.goto(origin + route);
      await inspectDetails(page, message => issues.push(route + ' without JavaScript: ' + message), true);
      await page.close();
    }
    for(const width of [768,1280]) {
      const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
      page.setDefaultTimeout(1800000);
      await page.goto(origin+route);
      await page.evaluate(()=>document.fonts.ready);
      const problem=msg=>issues.push(route+' '+width+': '+msg);
      (await page.evaluate(inspectLayout)).forEach(problem);
      if (servicePage) (await page.evaluate(inspectStrip)).forEach(problem);
      if(await page.locator('footer .desk-nav > div:visible').count()!==3 || await page.locator('footer summary:visible').count()) problem('Footer columns');
      const positions=await page.evaluate(()=>Array.from(document.querySelectorAll('.step'),(step,index)=>{
        const image=step.querySelector('picture').getBoundingClientRect(),text=step.querySelector('h3').getBoundingClientRect();
        return Math.abs(image.width/image.height-.8)<.01 && (index%2 ? image.x > text.x : image.x < text.x);
      }));
      if(positions.includes(false)) problem('Desktop step ratio or order');
      await page.close();
    }
    console.log(route, widths.join('/'),'desktop 768/1280');
  }
} finally {
  await browser?.close();
  server.close();
}
console.log(issues.length ? issues.join('\n') : 'ALL OK at 360/390/430 on all ' + routes.length + ' URLs, including /, /index.html, /404.html, rendered contrast, footer, floating link, menu, links, prefills, rating, hero and process layouts');
process.exitCode = issues.length ? 1 : 0;
