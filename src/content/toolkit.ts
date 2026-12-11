/**
 * Free toolkit and the points programme (levels, badges, daily challenges, tips), from the 2026 design reference.
 * Points, streaks and badges live in the visitor's own browser and have no cash value (see the Terms, section 9).
 */

export const LEVELS: [name: string, from: number][] = [['Apprentice', 0], ['Fitter', 60], ['Foreman', 150], ['Site Lead', 300], ['Master Builder', 500]];

export const BADGES: { id: string; name: string; icon: string }[] = [
  ['first', 'First visit', 'star'], ['explorer', 'Explorer', 'search'], ['water', 'Water Wise', 'drop'], ['tile', 'Tile Pro', 'tile'], ['quiz', 'Quiz Master', 'quiz'],
  ['plan', 'Planner', 'list'], ['s3', '3 day streak', 'flame'], ['s7', '7 day streak', 'flame'], ['quote', 'Quotation sent', 'send'], ['faq', 'FAQ reader', 'book'],
  ['reader', 'Reader', 'book'], ['watch', 'Video Fan', 'star'], ['style', 'Style Finder', 'hat'], ['match', 'Match Maker', 'tile'],
].map(([id, name, icon]) => ({ id: id!, name: name!, icon: icon! }));

/** Daily challenges, one per day in rotation: [type, text, link] */
export const CHALLENGES: [type: string, text: string, href: string][] = [
  ['tank', 'Use the tank calculator today', '/toolkit/tank'], ['tile', 'Estimate tiles for a room', '/toolkit/tile'], ['quiz', 'Take the Build Smart quiz', '/toolkit/quiz'],
  ['plan', 'Tick a step in the planner', '/toolkit/plan'], ['faq', 'Open a question in the FAQ', '/faq'], ['read', 'Read one journal article', '/journal'],
  ['match', 'Finish a game of Tile Match', '/toolkit/match'], ['style', 'Find your space style', '/toolkit/style'], ['watch', 'Watch a video', '/media'],
];

export const TIPS = ['Measure twice. Order once.', 'Keep a spare box of tiles for future repairs.', 'Pay only to account details written in your quotation.', 'A tank needs a level, solid base.', 'Waterproof before you tile.', 'Write down your reference number and keep it safe.', 'Check delivery cost before you accept a quotation.'];

/** Toolkit tabs: [slug, translation key, English label, icon] */
export const TOOLS: [slug: string, key: string, label: string, icon: string][] = [
  ['tank', 'tab_tank', 'Tank sizing', 'drop'], ['tile', 'tab_tile', 'Tile estimator', 'tile'], ['quiz', 'tab_quiz', 'Build Smart quiz', 'quiz'], ['plan', 'tab_plan', 'Project planner', 'list'],
  ['style', '', 'Style finder', 'hat'], ['match', '', 'Tile Match', 'tile'], ['track', 'tab_track', 'Track a request', 'search'],
];

export const QUIZ: [q: string, options: string[], answer: number, why: string][] = [
  ['What should a water tank stand on?', ['Loose sand', 'A level, solid base', 'Any flat roof sheet', 'Wet soil'], 1, 'A tank is very heavy when full, so it needs a level base that can carry the weight.'],
  ['How much extra should you add when buying tiles for a straight lay?', ['Nothing', 'About 10 percent', 'About 50 percent', 'Double'], 1, 'About 10 percent covers cuts and breakages. Use 15 percent for diagonal or patterned layouts.'],
  ['5 people use 120 litres each per day. How much for 2 days?', ['600 litres', '1,200 litres', '2,400 litres', '240 litres'], 1, '5 x 120 x 2 = 1,200 litres, before any extra allowance.'],
  ['Why ask for a written quotation?', ['It is slower', 'It confirms what you get, the price and delivery', 'It is only for large orders', 'It replaces payment'], 1, 'A written quotation records items, quantities, price, delivery and payment details.'],
  ['In a bathroom, what comes before tiling?', ['Fitting the mixer', 'Painting the ceiling', 'Waterproofing', 'Sealing the joints'], 2, 'Waterproof floors and wet walls before tiling so water cannot reach the structure.'],
];

export const PLANS: Record<string, [name: string, steps: string[]]> = {
  bath: ['Bathroom', ['Measure the room and confirm fixture sizes', 'First fix plumbing and test pipes', 'Waterproof floor and wet walls', 'Choose and order tiles with 10 percent allowance', 'Tile walls and floor, then let adhesive cure', 'Fit sanitary ware and shower system', 'Fit taps and mixers', 'Seal joints and test every outlet']],
  kitchen: ['Kitchen', ['Plan layout and appliance positions', 'Confirm sink and tap sizes', 'First fix plumbing and power points', 'Fit worktops and sink', 'Fit taps and test for leaks', 'Tile splashback', 'Seal joints and clean up']],
  tank: ['Water tank', ['Work out litres needed', 'Choose a spot with a level, solid base', 'Plan inlet, outlet and overflow pipes', 'Plan pump and power', 'Ask for sizes, price and delivery in writing', 'Prepare access for delivery', 'Fill and check connections for leaks']],
};

export const STYLE_QUESTIONS: [q: string, options: string[]][] = [
  ['Pick a colour mood', ['Black and white', 'Warm wood and stone', 'Gold and marble', 'Soft neutrals']],
  ['Which finish do you love?', ['Matte black', 'Natural textures', 'Polished and glossy', 'Clean and traditional']],
  ['Your room feels best when it is', ['Sharp and minimal', 'Calm and earthy', 'Grand and bold', 'Bright and familiar']],
];
/** Results: [name, description, catalogue category slugs to look at first] */
export const STYLE_RESULTS: [name: string, text: string, categories: string[]][] = [
  ['Modern', 'Clean lines, strong contrast and nothing extra.', ['sanitary-ware', 'baths-and-showers', 'tiles']],
  ['Natural', 'Warm textures, calm tones and a lived in feel.', ['tiles', 'taps-and-mixers', 'kitchen-solutions']],
  ['Luxe', 'Statement pieces, rich finishes and confident detail.', ['baths-and-showers', 'taps-and-mixers', 'interior-finishing']],
  ['Classic', 'Timeless shapes, light colours and easy comfort.', ['sanitary-ware', 'tiles', 'interior-finishing']],
];

/** Tile Match faces: static SVG markup in the brand colours (trusted constants) */
export const MATCH_TILES = [
  '<rect width="24" height="24" fill="#141414"/><path d="M0 0h12v12H0zM12 12h12v12H12z" fill="#E8641B"/>',
  '<rect width="24" height="24" fill="#E8641B"/><path d="M0 6h24M0 12h24M0 18h24" stroke="#141414" stroke-width="3"/>',
  '<rect width="24" height="24" fill="#A8794A"/><path d="M12 2l10 10-10 10L2 12z" fill="#141414"/>',
  '<rect width="24" height="24" fill="#141414"/><circle cx="12" cy="12" r="8" fill="#A8794A"/><circle cx="12" cy="12" r="3" fill="#E8641B"/>',
  '<rect width="24" height="24" fill="#E8641B"/><path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="4"/>',
  '<rect width="24" height="24" fill="#A8794A"/><circle cx="6" cy="6" r="3" fill="#141414"/><circle cx="18" cy="6" r="3" fill="#141414"/><circle cx="6" cy="18" r="3" fill="#141414"/><circle cx="18" cy="18" r="3" fill="#141414"/>',
  '<rect width="24" height="24" fill="#141414"/><path d="M0 24L12 0l12 24z" fill="#E8641B"/>',
  '<rect width="24" height="24" fill="#fff"/><path d="M0 0l24 24M0 12l12 12M12 0l12 12" stroke="#141414" stroke-width="3"/>',
];

/** Local storage keys used by the site (all cleared by the button on the Privacy page) */
export const STORE = { game: 'stc_g', plan: 'stc_plan', refs: 'stc_quotes' } as const;
