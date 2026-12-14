const routeSvg = (k = 'body') => `<svg viewBox="0 0 640 300" role="img" aria-labelledby="route-title-${k}"><title id="route-title-${k}">Dispatch diagram: a route from the depot through two stops, with one stop flagged as delayed</title>
<defs><pattern id="g-${k}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#ffffff10"/></pattern></defs>
<rect width="640" height="300" fill="url(#g-${k})"/>
<path d="M0 90Q150 60 300 110T640 95M110 0L150 160 300 230 380 300" stroke="#ffffff14" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M60 240Q170 210 250 160T470 90 580 60" stroke="#dedbd4" stroke-width="2" stroke-dasharray="4 6" fill="none"/>
<g fill="#dedbd4"><circle cx="60" cy="240" r="7"/><circle cx="250" cy="160" r="5"/><circle cx="580" cy="60" r="5"/></g>
<circle cx="470" cy="90" r="6" fill="#d9a85c"/><circle cx="470" cy="90" r="14" fill="none" stroke="#d9a85c" stroke-opacity=".5"/>
<g font-family="Segoe UI,sans-serif" font-size="13" fill="#b4b3af"><text x="74" y="258">Depot</text><text x="262" y="152">Stop 2</text><text x="488" y="94" fill="#d9a85c">Exception: delayed</text><text x="560" y="44">Stop 4</text></g>
</svg>`;

module.exports = h => ({
  id: 'fleetdrive', theme: 'case-breeze', title: 'FleetDrive 360',
  label: 'The Metromax Group · Logistics',
  lead: 'Information architecture and dashboards that help a dispatcher act on live fleet information.',
  next: { id: 'scopely', title: 'Bingo Bash & GSN Casino' },
  hero: { tone: ['#17130a', '#c08a2c'], tag: 'UI/UX design · Logistics', screens: [
    { html: routeSvg('hero'), tag: 'Dispatch route view' } ] },
  glance: ["A dispatcher’s screen is never calm. Vehicles move, jobs queue and exceptions arrive together.","UI/UX designer at The Metromax Group.","Four modules built around the same vehicles, drivers and jobs, with the screen ranked by what needs action now.","A dispatcher can go from a delayed job to that van’s service record without re-orienting."],
  facts: [['Role', 'UI/UX designer'], ['Company', 'The Metromax Group'], ['Platform', 'Web dashboard'], ['Scope', 'Dispatch, monitoring, maintenance, reporting']],
  sections: [
    { h: 'Overview', html: `<p>FleetDrive 360 is an operations product for last-mile delivery fleets. Dispatchers use it to assign jobs and follow vehicles on the road; managers use it to keep vehicles serviced and to see how operations performed.</p>
<p>At The Metromax Group I designed its information architecture and the operational dashboards across four modules: dispatch, live monitoring, maintenance and reporting. It was one of three logistics products I worked on there, alongside <a href="?view=metromax">Metro LMD Ops Assist</a> and Drew’s 3PL Worldwide.</p>` },
    { h: 'The question', html: `<p class="question">How can a dispatcher act on live fleet information, and still find the right place for assignments, maintenance and reporting?</p>
<p>A dispatcher’s screen is never calm. Vehicles move, jobs queue and exceptions arrive together. The product had to hold that density and still make the next action obvious.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'Shared entities', h: 'Organise four modules around the same vehicles, drivers and jobs', html: h.why(
      'Dispatch, monitoring, maintenance and reporting all describe the same things, but risked becoming four tools with four ways of naming them.',
      'Separate products with their own navigation, or one structure built on shared entities.',
      'One structure. Each vehicle, driver and job looks the same in every module, so a dispatcher can move from a delayed job to that van’s service record without re-orienting.') },
    { kicker: 'Decision 02', decision: true, nav: 'Exceptions first', h: 'Rank the screen by what needs action now', html: h.why(
      'When everything updates at once, a stalled vehicle is easy to miss among dozens that are fine.',
      'Showing every live signal at equal weight, or ordering the screen by urgency.',
      'Exceptions lead. The headline state reads at a glance, anything that needs a decision rises to the top, and detail sits one interaction away.') +
      h.note('<strong>In practice.</strong> A van falls behind on its route. Monitoring raises it as an exception. The dispatcher opens the vehicle, checks its remaining stops and service status, and reassigns the stops it can no longer reach.') },
    { h: 'How the modules fit', nav: 'Workflow', html: h.story([
      ['Dispatch', 'Assign jobs to vehicles and drivers.'],
      ['Monitor', 'Follow vehicles live; exceptions rise to the top.'],
      ['Maintain', 'Keep service status on the same vehicle record.'],
      ['Report', 'Turn operational history into answers for managers.'],
    ], 'four') },
    { h: 'About the visuals', html: h.note('<strong>No product screens are shown for this project.</strong> The diagram below illustrates the dispatch idea described above. It is not a capture of FleetDrive 360.') +
      `<figure class="illustration">${routeSvg()}<figcaption>Route diagram: a van falls behind and its remaining stops are reassigned</figcaption></figure>` },
  ],
});
