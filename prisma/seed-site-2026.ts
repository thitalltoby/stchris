/**
 * The December 2026 site design (from _reference/St. Chris Global Limited (2).html). Applied once by the seed, and
 * like the November revision it never overwrites console edits:
 *   - company address, telephone numbers and email are filled in only where Settings → Company is still empty
 *   - category and division photographs move to the new set only while they still hold the previous default
 *   - the FAQ moves to the new grouped set only while it still holds exactly the previous default questions
 *   - six Materials Desk articles and four videos are added if their slug or link is not there yet
 */
import type { PrismaClient } from '../src/generated/prisma/client';
import { FAQS, LEGACY_FAQ_QUESTIONS } from '../src/content/seed-content';
import { FAQ_REVISION, revisionHash } from './seed-revisions';

export const SITE_2026_KEY = 'seed:revision:2026-12-site';

export const CONTACT = {
  address: 'Abraham Blessing Plaza, 108 Market Street, near Odun Ade Bus Stop, Coker, Orile-Iganmu, Lagos',
  phone: '0802 359 1840, 0706 445 0615, 0805 553 7575',
  email: 'info@stchrisglobal.com',
};

const PHOTOS: { model: 'category' | 'division'; slug: string; from: string; to: string }[] = [
  { model: 'category', slug: 'building-materials', from: 'site-rebar', to: 'site-workers-rebar' },
  { model: 'category', slug: 'water-storage-tanks', from: 'tank-black-1', to: 'geepee-tank-black' },
  { model: 'category', slug: 'sanitary-ware', from: 'bathroom-stone', to: 'bathroom-backlit-mirror' },
  { model: 'category', slug: 'baths-and-showers', from: 'shower-gold', to: 'showroom-bath-vanity' },
  { model: 'category', slug: 'taps-and-mixers', from: 'basin-mixer', to: 'basin-mixer-chrome' },
  { model: 'category', slug: 'kitchen-solutions', from: 'showroom', to: 'kitchen-showroom' },
  { model: 'category', slug: 'tiles', from: 'tiles-lobby', to: 'bathroom-marble-vanity' },
  { model: 'category', slug: 'interior-finishing', from: 'bedroom-interior', to: 'vanity-gold-taps' },
  { model: 'division', slug: 'building-materials', from: 'site-rebar', to: 'site-workers-rebar' },
  { model: 'division', slug: 'bathroom-and-kitchen', from: 'bathroom-stone', to: 'kitchen-showroom' },
  { model: 'division', slug: 'interior-finishing', from: 'tiles-lobby', to: 'bathroom-marble-vanity' },
  { model: 'division', slug: 'procurement-and-sourcing', from: 'office-laptops', to: 'executive-office' },
  { model: 'division', slug: 'importation-and-distribution', from: 'container-trailer', to: 'geepee-tanks-trio' },
  { model: 'division', slug: 'partnerships-and-enterprise-development', from: 'leadership-meeting', to: 'team-meeting' },
];

export const ARTICLES: { slug: string; category: string; title: string; excerpt: string; body: string }[] = [
  {
    slug: 'size-a-water-tank', category: 'industry-insights', title: 'How to size a water storage tank for your home or site',
    excerpt: 'A simple way to work out how many litres you really need, and what to ask for in a quotation.',
    body: `Most people guess tank size from what a neighbour has. A better way takes two minutes and uses numbers you already know.

## The formula

Multiply the number of people by the litres each person uses in a day, then by the days of reserve you want. A common planning figure is 120 litres per person per day. Add an allowance if you water a garden, wash vehicles or run a small shop or guest house.

Example: 5 people, 120 litres each, 2 days of reserve gives 1,200 litres. Add 20 percent for a garden and you plan for about 1,440 litres.

## Before you order

- Choose a level, solid base that can carry the full weight of the water.
- Think about where the water comes from and how it will be pumped.
- Ask for the next standard size above your figure, not below it.
- Ask for sizes, price and delivery in one written quotation.

Our [toolkit](/toolkit/tank) has a tank calculator that does this for you and adds the result to your project list.`,
  },
  {
    slug: 'how-many-tiles', category: 'industry-insights', title: 'How many tiles should you buy?',
    excerpt: 'Area, allowance and a spare box. Three habits that save a second trip.',
    body: `Buying exactly the area of a room is how people end up short. Tiles are cut at edges, corners and around fixtures, and some break in handling.

## Work it out

- Measure length and width in metres and multiply to get the floor area.
- Divide by the area of one tile. A 60 by 60 cm tile covers 0.36 square metres.
- Add 10 percent for a straight lay, or 15 percent for diagonal or patterned layouts.

Example: a 3 by 2.5 metre room is 7.5 square metres. With 60 by 60 cm tiles that is about 21 tiles, and about 23 with a 10 percent allowance.

## Keep a spare

Shade and size can vary between production batches, so buy everything for the room at once and keep a few spare tiles for future repairs. Confirm box counts and finishes in your written quotation.`,
  },
  {
    slug: 'read-a-quotation', category: 'business-enterprise', title: 'How to read a written quotation',
    excerpt: 'What a good quotation should say, and the one payment rule that protects you.',
    body: `A quotation turns a conversation into something you can check. Before you accept one, make sure it answers these questions.

- What exactly is being supplied, with sizes, brands and finishes?
- What is the quantity and the price for each item?
- How long does the price stay valid?
- What does delivery cost, and to where?
- Which account details should payment go to?
- What reference number identifies this request?

## The payment rule

Pay only to the account details written in your quotation. If anyone gives you different details by phone, chat or message, stop and call the numbers listed on this site to confirm first.

At St. Chris, a project list is a request for a quotation. It is not an order and it commits neither side.`,
  },
  {
    slug: 'bathroom-order-of-works', category: 'industry-insights', title: 'Bathroom works in the right order',
    excerpt: 'Doing the steps in sequence avoids leaks, cracked tiles and expensive rework.',
    body: `Most bathroom problems come from doing the right things in the wrong order. A reliable sequence looks like this.

- Plan the layout and confirm fixture sizes before any wall is opened.
- First fix plumbing, including supply and waste pipes, and test them.
- Waterproof floors and wet walls before tiling.
- Tile walls and floors, allowing the adhesive to cure.
- Fit sanitary ware, shower systems, taps and mixers.
- Seal joints and test every outlet before you sign off.

Our [planner in the toolkit](/toolkit/plan) holds this checklist and saves your ticks on your device, so you can pick it up on site.`,
  },
  {
    slug: 'what-a-distributor-partnership-means', category: 'partnerships-collaborations', title: 'What a distributor partnership should give you',
    excerpt: 'Why we value a long term relationship with the makers we supply.',
    body: `St. Chris Global is a major distributor and strategic partner of GeePee Water Tanks. For buyers, a partnership like this matters for practical reasons.

- Supply for wholesale, dealer and project orders, not only single purchases.
- One team to deal with for sizes, price and delivery.
- Written quotations that cover what you are buying and how it arrives.

If you are a dealer, contractor or developer who wants to talk about supply, send a [project list](/quote) or [contact the team](/contact).`,
  },
  {
    slug: 'st-chris-and-builda', category: 'corporate-news', title: 'St. Chris Global and Builda',
    excerpt: 'Why a materials supplier is a shareholder in a construction commerce platform.',
    body: `St. Chris Global is a shareholder in Builda, a construction commerce platform for Lagos that brings suppliers, customers, professionals and logistics together.

For us the reasoning is simple. Our years of supplying materials taught us where buyers lose time and money: unclear prices, uncertain availability and unreliable delivery. A platform built around verified suppliers, written commitments and protected payment addresses those problems at scale.

If you supply materials, or want to source through the platform, [talk to the St. Chris team](/contact) about how our trade relationships connect to it.`,
  },
];

export const VIDEOS: { title: string; url: string }[] = [
  { title: 'St. Chris on YouTube Shorts', url: 'https://youtube.com/shorts/bwbMx6iqaWM' },
  { title: 'Instagram reel one', url: 'https://www.instagram.com/reel/DgbBHMKtObO/' },
  { title: 'Instagram reel two', url: 'https://www.instagram.com/reel/DggAJDWNybc/' },
  { title: 'Instagram reel three', url: 'https://www.instagram.com/reel/Dge47p5Nx8O/' },
];

export async function applySite2026(db: PrismaClient, ownerId: string | null) {
  if (await db.siteSetting.findUnique({ where: { key: SITE_2026_KEY } })) return;
  let changed = 0;

  const company = await db.siteSetting.findUnique({ where: { key: 'company' } });
  if (company) {
    const v = company.value as Record<string, string>;
    const next = { ...v };
    for (const k of ['address', 'phone', 'email'] as const) if (!v[k]?.trim()) { next[k] = CONTACT[k]; changed++; }
    await db.siteSetting.update({ where: { key: 'company' }, data: { value: next } });
  }

  const delegates = { category: db.category, division: db.division } as Record<string, any>;
  for (const p of PHOTOS) {
    const row = await delegates[p.model].findUnique({ where: { slug: p.slug } });
    if (row?.imageKey !== p.from) continue;
    await delegates[p.model].update({ where: { slug: p.slug }, data: { imageKey: p.to } });
    changed++;
  }

  const faqs = await db.faq.findMany();
  const untouched = faqs.length > 0 && faqs.every((f) => LEGACY_FAQ_QUESTIONS.includes(f.question) || revisionHash(f.question) === FAQ_REVISION.from);
  if (untouched) {
    await db.$transaction([db.faq.deleteMany({}), db.faq.createMany({ data: FAQS.map((f, i) => ({ ...f, sortOrder: i })) })]);
    changed++;
  }

  if (ownerId) {
    for (const [i, a] of ARTICLES.entries()) {
      if (await db.article.findUnique({ where: { slug: a.slug } })) continue;
      const cat = await db.articleCategory.findUnique({ where: { slug: a.category } });
      if (!cat) continue;
      const words = a.body.split(/\s+/).length;
      // a minute apart, so the newest-first order matches the order above
      const publishedAt = new Date(Date.now() - i * 60_000);
      await db.article.create({ data: { slug: a.slug, kind: 'ARTICLE', title: a.title, excerpt: a.excerpt, body: a.body, categoryId: cat.id, authorId: ownerId, status: 'PUBLISHED', publishedAt, readingMinutes: Math.max(1, Math.round(words / 200)), tags: ['materials-desk'] } });
      changed++;
    }
  }

  for (const [i, v] of VIDEOS.entries()) {
    if (await db.mediaItem.findFirst({ where: { videoUrl: v.url } })) continue;
    await db.mediaItem.create({ data: { kind: 'VIDEO', title: v.title, url: v.url, videoUrl: v.url, source: v.url.includes('youtube') ? 'YouTube' : 'Instagram', status: 'PUBLISHED', sortOrder: i } });
    changed++;
  }

  await db.siteSetting.create({ data: { key: SITE_2026_KEY, value: { appliedAt: new Date().toISOString(), changed } } });
  if (changed) console.log(`Applied ${changed} December 2026 site defaults.`);
}
