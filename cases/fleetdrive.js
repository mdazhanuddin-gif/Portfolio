// Content follows the product's own public website as archived on 16 Feb 2025
// (web.archive.org/web/20250216054739/https://www.fleetdrive360.com/), before its rebrand.
module.exports = h => ({
  id: 'fleetdrive', theme: 'case-breeze', title: 'FleetDrive 360',
  label: 'The Metromax Group · Fleet compliance',
  lead: 'A cloud dashboard that keeps a trucking fleet’s drivers and vehicles DOT and FMCSA compliant, and warns the team before anything expires.',
  next: { id: 'scopely', title: 'Bingo Bash & GSN Casino' },
  hero: { tone: ['#0c0b22', '#4a45c4'], tag: 'UI/UX design · Fleet compliance', screens: [
    { src: 'fd-vehicles.webp', alt: 'Manage Vehicles dashboard with an inspection summary, vehicle status and expiry tables' },
    { src: 'fd-documents.webp', alt: 'Driver documents list with expiry dates and an Active status on each document' },
    { src: 'fd-drug-alcohol.webp', alt: 'Drug and alcohol test summary with test tables and a chart of tests by reason' } ] },
  glance: ["A carrier must keep every driver’s qualification file, drug and alcohol record, inspection and accident report current, usually across paper, email and separate portals.","UI/UX designer at The Metromax Group.","Dashboards for a single compliance hub: vehicles, driver documents, drug and alcohol testing, accident records, Clearinghouse queries and hours-of-service data.","Fleet managers see the compliance status of every driver and vehicle in one place, and get a text or email before a document expires."],
  facts: [['Role', 'UI/UX designer'], ['Company', 'The Metromax Group'], ['Platform', 'Web app · mobile access'], ['Users', 'Fleet owners, safety and compliance managers, drivers']],
  sections: [
    { h: 'Overview', html: `<p>FleetDrive 360 is cloud software for trucking companies in the United States. Carriers have to prove to the Department of Transportation (DOT) and the Federal Motor Carrier Safety Administration (FMCSA) that every driver is qualified and tested, and that every vehicle is inspected, registered and maintained. FleetDrive 360 keeps those records in one place and tracks when each one runs out.</p>
<p>At The Metromax Group I designed dashboards for the product, one of the logistics platforms I worked on there alongside <a href="?view=metromax">Metro LMD Ops Assist</a> and Drew’s 3PL Worldwide.</p>` },
    { h: 'The question', html: `<p class="question">How can a small safety team see, at a glance, whether every driver and vehicle is compliant, and act before something lapses?</p>
<p>Compliance is a long list of records that each expire on their own schedule: medical certificates, licences, motor vehicle records, inspections, registrations and leases, plus drug and alcohol tests and Clearinghouse queries. Missing one can mean a violation during an audit or a roadside inspection.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'Records as navigation', h: 'Organise the product around the records an audit asks for', html: h.why(
      'An auditor asks for files by type: driver qualification, drug and alcohol, vehicle maintenance, accidents. Managers think the same way when they prepare.',
      'A navigation built on internal features, or one that mirrors the compliance files themselves.',
      'One sidebar that reads like the audit checklist: Drivers and DQ, Driver History, Clearinghouse, Vehicles, Accident Details, Drug and Alcohol, Documents and Reports. Each section opens on a summary first, with the full table one tab away.') +
      h.fig('fd-vehicles.webp', 'Manage Vehicles dashboard with a vehicle inspection summary chart, compliant and non-compliant counts, and tables for inspection, registration and lease expiry', 'Vehicles: inspection summary, compliance status and three expiry tables') +
      h.fig('fd-documents.webp', 'Documents page with tabs for driver, vehicle, company and miscellaneous documents, listing each document with its expiry date and status', 'Documents: every file with its expiry date and status') },
    { kicker: 'Decision 02', decision: true, nav: 'Expiry first', h: 'Make expiry the thing you see first', html: h.why(
      'Most violations are not missing documents but documents that quietly ran out.',
      'Storing documents as a library to search, or treating each one as a deadline.',
      'Every record carries its expiration date and a status, tables can be sorted by expiry, and the same dates drive text and email reminders to drivers and managers before anything lapses.') +
      h.fig('fd-alert.webp', 'FleetDrive 360 email telling a driver that his motor vehicle record is about to expire and asking him to upload the renewed copy', 'Alert: a driver is asked to renew and upload before the record expires') +
      h.fig('fd-drug-alcohol.webp', 'Drug and Alcohol Test page with an alcohol test table, a drug test table and a chart of tests by reason such as pre-employment, random and post-accident', 'Drug and alcohol: tests by reason, with results for each driver') },
    { kicker: 'Decision 03', decision: true, nav: 'Bring systems in', h: 'Bring outside systems into the same screen', html: h.why(
      'Some checks live in other systems: the FMCSA Drug and Alcohol Clearinghouse and each fleet’s electronic logging device (ELD) provider.',
      'Sending managers out to each portal, or running those checks from inside FleetDrive 360.',
      'The Clearinghouse query runs from a dialog in the product, with the consent the regulation requires stated next to it, and hours-of-service violations come in by connecting the fleet’s ELD account.') +
      h.fig('fd-clearinghouse.webp', 'Conduct Query dialog over the Clearinghouse page, asking for the driver and the query type, with the limited-query consent statement', 'Clearinghouse: a query with its consent wording in one dialog') +
      h.fig('fd-hos.webp', 'Drivers page on the HOS Violations tab, asking the manager to authorise access to their Keep Truckin ELD account', 'Hours of service: connecting the fleet’s ELD account') +
      h.fig('fd-accident.webp', 'Accident Details form asking about fatalities, injuries, towing, hazardous material, drug testing and citations', 'Accident records: the registry questions in one form') },
    { h: 'What the product covers', nav: 'Workflow', html: h.story([
      ['Hire', 'Online applications, background checks and employer verification build the driver’s qualification file.'],
      ['Test', 'Drug and alcohol tests, the random testing pool and Clearinghouse queries.'],
      ['Maintain', 'Vehicle inspections, registrations, leases and maintenance logs.'],
      ['Stay ready', 'Alerts before documents expire, accident records and documents in cloud storage.'],
    ], 'four') },
    { h: 'Outcome', html: `<p>Fleet managers get one place for driver and vehicle compliance, readable on a computer or a phone, with reminders that arrive before a document runs out. The product’s website lists FleetDrive 360 among the Top 40 Innovative Technology Companies in Georgia named by the Technology Association of Georgia.</p>` +
      h.fig('fd-laptop.webp', 'FleetDrive 360 compliance dashboard on a laptop', 'The dashboard in use') +
      h.fig('fd-desktop.webp', 'FleetDrive 360 drug and alcohol testing page on a desktop monitor', 'Drug and alcohol testing on a desktop') +
      h.note('<strong>About the screens.</strong> These images come from the product’s public website as it stood in February 2025, before FleetDrive 360 was rebranded.') },
  ],
});
