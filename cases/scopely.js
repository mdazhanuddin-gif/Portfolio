module.exports = h => ({
  id: 'scopely', theme: 'case-alpine', title: 'Bingo Bash & GSN Casino',
  label: 'Scopely · via The Metromax Group',
  lead: 'Web pages, store promotions and return visits for two Scopely game titles.',
  next: { id: 'mix3d', title: 'Mix3D.ai' },
  hero: { tone: ['#25082f', '#e0408f'], tag: 'UI/UX design · Game websites', screens: [
    { src: 'gsn-home.webp', alt: 'GSN Casino homepage' },
    { src: 'bingo-home.webp', alt: 'Bingo Bash homepage' },
    { src: 'bingo-store.webp', alt: 'Bingo Bash store' } ] },
  glance: ["Two game brands run constant campaigns, and when every element shouts, nothing leads.","UI/UX designer for Scopely, via The Metromax Group.","Pages with one primary action, reusable promotion slots, and surfaces that change for the second visit.","The redesigned pages contributed to increased visits to both websites."],
  facts: [['Role', 'UI/UX designer'], ['Client', 'Scopely, via The Metromax Group'], ['Platform', 'Responsive web'], ['Titles', 'Bingo Bash · GSN Casino']],
  sections: [
    { h: 'Overview', html: `<p>Bingo Bash and GSN Casino are Scopely game titles with their own websites. Players visit them to start playing, buy coins and power-ups, and follow events. Through The Metromax Group, I worked on gaming UI and website experiences for both titles: landing pages, store and promotion layouts, and the pages that bring players back.</p>` },
    { h: 'The question', html: `<p class="question">How can two game brands run constant campaigns and keep the offer and the next step clear?</p>
<p>Game websites need energy, but when every element shouts, nothing leads. Offers also change constantly, so layouts had to absorb new promotions without being redesigned each time.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'One clear action', h: 'Let the brand carry the energy and the layout carry the action', html: h.why(
      'Bright art, characters and offers competed for attention with the button that mattered.',
      'Toning the brand down, or keeping its character in the hero and making the hierarchy below it strict.',
      'Keep the character up front, and give each page one unmistakable primary action, such as Play Bingo.') +
      h.pair(h.fig('bingo-home.webp', 'Bingo Bash homepage hero with a Play Bingo call to action', 'Bingo Bash homepage', 'tall-crop'),
             h.fig('gsn-home.webp', 'GSN Casino homepage hero with the GSN Casino logo over a city skyline', 'GSN Casino homepage', 'tall-crop')) },
    { kicker: 'Decision 02', decision: true, nav: 'Reusable store layouts', h: 'Build store pages from reusable promotion slots', html: h.why(
      'New packs, flash sales and time-limited deals arrived faster than pages could be redesigned.',
      'A custom page per campaign, or a fixed structure that new offers slot into.',
      'A fixed structure: featured packs, time-limited deals and tiered offers each have a place, so a new campaign launches without reinventing the page and still looks like the brand.') +
      h.pair(h.fig('bingo-store.webp', 'Bingo Bash store with power packs and a daily spin wheel', 'Bingo Bash store and daily spin', 'tall-crop'),
             h.fig('gsn-store.webp', 'GSN Casino store with high-roller deals and tiered coin packs', 'GSN Casino store', 'tall-crop')) },
    { kicker: 'Decision 03', decision: true, nav: 'Reasons to return', h: 'Design for the second visit', html: h.why(
      'A page that converts once doesn’t bring a player back next week.',
      'Focusing only on acquisition pages, or adding surfaces that change with every visit.',
      'Surfaces that change: a weekly leaderboard, articles and events, and even a 404 page that sends players back to the store and articles.') +
      h.pair(h.fig('bingo-leaderboard.webp', 'Bingo Bash leaderboard ranking players for the current week', 'Weekly leaderboard', 'tall-crop'),
             h.fig('bingo-articles.webp', 'Bingo Bash articles and events hub', 'Articles and events', 'tall-crop')) +
      h.fig('bingo-404.webp', 'Bingo Bash 404 page with links to the store, articles and home', 'An on-brand 404 page that still offers a way forward') },
    { h: 'A player’s path', nav: 'Workflow', html: h.story([
      ['Land', 'A bold hero with one obvious action: play.'],
      ['Buy', 'Store promotions in a familiar structure.'],
      ['Return', 'Leaderboards, articles and events to come back to.'],
    ]) },
    { h: 'Outcome', html: `<p>The redesigned pages contributed to increased visits to the websites. Engagement and conversion were the design intent; I don’t have verified figures to share for them.</p>` },
  ],
});
