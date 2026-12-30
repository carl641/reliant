// Content for tools/link-articles.mjs. Edit here, then run: node tools/link-articles.mjs

// Credentials come from the author pages on reliantfinishingsystems.com.
export const AUTHORS = {
  bruce: {
    name: 'Bruce Chirrey',
    role: 'Senior Applications Specialist',
    bio: 'Bruce has worked in industrial finishing for more than 25 years, in field technical service, applications lab management and technical sales. He has helped implement liquid and powder finishing lines for clients including Kubota, John Deere and Masonite, and teaches hands-on powder coating classes.',
  },
  michael: {
    name: 'Michael Schuerer',
    role: 'Founder and President',
    bio: 'Michael entered the finishing industry in 1999 and founded Reliant in 2005. He has visited hundreds of manufacturing facilities to evaluate process requirements, discuss finishing equipment and troubleshoot operational issues.',
  },
  aaron: { name: 'Aaron Anderson', role: 'Customer Service Manager' },
  kevin: { name: 'Kevin Courtney' }, // The current site gives no job title.
  reliant: { name: 'Reliant Finishing Systems' },
};

// Equipment cards shown beside an article. `audit` adds the line audit request.
const AUDIT = true;
export const EQUIPMENT = {
  guns: { url: 'powder-coating-guns', name: 'Powder coating guns', text: 'Professional box-fed and hopper-fed guns from Wagner, for manual and automated coating.', more: [['parts-filters', 'Parts and filters']], audit: AUDIT },
  pretreatment: { url: 'manual-industrial-parts-washer', name: 'Pretreatment washers', text: 'Stainless steel wash enclosures for degreasing, cleaning and phosphatizing parts.', more: [['automated-industrial-parts-washer', 'Automated parts washers'], ['steam-units', 'Steam units and spray wands']], audit: AUDIT },
  ovens: { url: 'powder-coating-ovens', name: 'Powder coating ovens', text: 'Batch and conveyor ovens with 6” insulated panels, in standard and custom sizes.', more: [['size-your-system', 'Size your system']], audit: AUDIT },
  ovenBuying: { url: 'powder-coating-ovens', name: 'Powder coating ovens', text: 'Batch and conveyor ovens with 6” insulated panels, in standard and custom sizes.', more: [['size-your-system', 'Size your system'], ['electric-powder-coating-ovens', 'Electric ovens']] },
  industrial: { url: 'industrial-curing-ovens', name: 'Industrial curing ovens', text: 'Batch and continuous ovens for powder, composites, adhesives and more.', more: [['powder-coating-ovens', 'Powder coating ovens']] },
  booths: { url: 'powder-spray-booths', name: 'Powder spray booths', text: 'Full-enclosure, open-face and tunnel booths with cartridge or disposable filters.', more: [['parts-filters', 'Replacement filters'], ['size-your-system', 'Size your system']], audit: AUDIT },
  blast: { url: 'blast-rooms-and-enclosures', name: 'Blast rooms', text: 'Blast rooms with dust collection and media reclamation options.', more: [['blast-pot', 'Blast pots'], ['manual-industrial-parts-washer', 'Pretreatment washers']] },
  systems: { url: 'powder-coating-systems', name: 'Complete coating systems', text: 'Batch and automated systems, with design, installation and training support.', more: [['size-your-system', 'Size your system'], ['starter-powder-coating-package', 'Starter package']] },
  process: { url: 'powder-coating-systems', name: 'Complete coating systems', text: 'Batch and automated systems, with design, installation and training support.', more: [['services/on-site-training', 'On-site training']], audit: AUDIT },
  automated: { url: 'automated-finishing-systems', name: 'Automated finishing systems', text: 'Turn-key conveyor lines, plus upgrades for existing ones.', more: [['automated-industrial-parts-washer', 'Automated parts washers'], ['powder-coating-systems', 'Batch systems']] },
  service: { url: 'services/repair-maintenance', name: 'Repair and maintenance', text: 'Service for ovens, booths, blast rooms and pretreatment equipment.', more: [['parts-filters', 'Parts and filters']], audit: AUDIT },
  training: { url: 'services/on-site-training', name: 'On-site training', text: 'Coating and quality control instruction for your team, at your facility.', more: [['powder-coating-guns', 'Powder coating guns']], audit: AUDIT },
};

// Three guides above the quote form on each equipment page: [article, label].
const OVEN_SIZE = ['what-size-powder-coating-oven-do-you-need', 'Oven sizing'];
const GAS = ['how-do-gas-electric-powder-coating-ovens-work', 'Gas vs. electric'];
const AIRFLOW = ['innovative-powder-coating-oven-airflow-leads-to-improved-performance', 'Oven airflow'];
const OVEN_COMPARE = ['powder-curing-oven-comparison-guide-for-professionals', 'Oven comparison'];
const OVEN_LOAD = ['the-instant-powder-coating-system-expert-how-to-size-a-powder-coating-oven-for-the-best-performance-throughput', 'Oven sizing'];
const BOOTH_SIZE = ['what-size-powder-spray-booth-do-you-need', 'Booth sizing'];
const BOOTH_EXHAUST = ['the-instant-powder-coating-system-expert-choosing-the-right-powder-spray-booth-exhaust-system', 'Filters and exhaust'];
const BOOTH_MYTHS = ['three-common-powder-spray-booth-misconceptions', 'Booth comparison'];
const BOOTH_CARE = ['get-best-finish-from-your-powder-spray-booth-with-these-five-tips', 'Booth performance'];
const BLAST_ROOM = ['getting-the-right-blast-room-for-your-operation', 'Blast room sizing'];
const BLAST_START = ['a-beginners-guide-to-abrasive-media-blasting-for-powder-coating-and-industrial-painting', 'Blasting setup'];
const STRIP = ['common-methods-for-stripping-coated-parts', 'Stripping methods'];
const IRON = ['iron-phospate-better-powder-coated-finish', 'Iron phosphate'];
const CLEAN_1 = ['cleaning-pretreatment-primer-part-one', 'Pretreatment options'];
const CLEAN_2 = ['cleaning-pretreatment-primer-part-two-meeting-standards', 'Pretreatment standards'];
const PRETREAT = ['the-instant-powder-coating-system-expert-why-pretreatment-matters-most-in-powder-coating', 'Choosing pretreatment'];
const BATCH = ['the-instant-powder-coating-system-expert-batch-vs-conveyor-powder-coating-systems-which-is-right-for-your-business', 'Batch vs. conveyor'];
const AUTOMATE = ['deciding-if-an-automated-coating-system-is-right-for-your-operation', 'Batch vs. automated'];
const LINE_PLAN = ['automatic-powder-coating-line-planning-for-success', 'Line planning'];
const CAPACITY = ['the-instant-powder-coating-system-expert-how-to-calculate-powder-coating-throughput-real-finishing-capacity', 'Throughput'];
const COST = ['how-much-does-an-industrial-sized-powder-coating-system-cost', 'System cost'];
const MISTAKES = ['the-instant-powder-coating-system-expert-powder-coating-system-design-mistakes-buyers-should-avoid', 'System design'];
const OWNERSHIP = ['the-instant-powder-coating-system-expert-total-cost-of-ownership-in-powder-coating-systems', 'Cost of ownership'];
const CHOOSE = ['choosing-your-powder-coating-equipment', 'Equipment sizing'];
const BUYING = ['powder-coating-equipment-buying-guide-for-new-shops-how-to-choose-the-right-equipment-package-supplier', 'Buying guide'];
const USED = ['buying-new-vs-used-powder-coating-equipment', 'New vs. used'];
const GUN_COMPARE = ['powder-coating-gun-comparison', 'Gun comparison'];
const GUN_FEED = ['manual-powder-coating-gun-comparison-box-fed-vs-hopper-fed', 'Box-fed vs. hopper-fed'];
const GUN_SET = ['powder-coating-gun-settings', 'Gun settings'];
const GUN_CARE = ['powder-spray-gun-maintenance-manual', 'Gun maintenance'];
const UPKEEP = ['the-high-cost-of-poor-finishing-equipment-maintenance', 'Maintenance'];
const LIQUID = ['powder-coating-vs-liquid-paint-3-reasons-why-powder-is-the-smart-choice', 'Powder vs. liquid'];
const SWITCH = ['switching-from-liquid-to-powder-coating', 'Cost comparison'];

export const GUIDES = {
  'powder-coating-ovens': [OVEN_SIZE, GAS, AIRFLOW],
  'electric-powder-coating-ovens': [GAS, OVEN_SIZE, OVEN_COMPARE],
  'industrial-curing-ovens': [['industrial-curing-ovens-choosing-between-continuous-process-and-batch-curing-ovens', 'Continuous vs. batch'], OVEN_LOAD, OVEN_COMPARE],
  'powder-spray-booths': [BOOTH_SIZE, BOOTH_EXHAUST, BOOTH_MYTHS],
  'powder-coating-booth': [BOOTH_SIZE, BOOTH_EXHAUST, BOOTH_MYTHS],
  'powder-coating-booths': [BOOTH_SIZE, BOOTH_EXHAUST, BOOTH_MYTHS],
  'paint-spray-booths': [LIQUID, SWITCH, BOOTH_SIZE],
  'powder-spray-wall-plenums': [BOOTH_SIZE, BOOTH_EXHAUST, BOOTH_CARE],
  'blast-rooms-and-enclosures': [BLAST_ROOM, BLAST_START, STRIP],
  'blast-booth': [BLAST_ROOM, BLAST_START, STRIP],
  'blast-booth-manufacturers': [BLAST_ROOM, BLAST_START, STRIP],
  'sandblasting-booth': [BLAST_ROOM, BLAST_START, STRIP],
  'blast-pot': [BLAST_START, BLAST_ROOM, STRIP],
  'powder-coating-guns': [GUN_COMPARE, GUN_FEED, GUN_SET],
  'steam-units': [IRON, CLEAN_1, PRETREAT],
  'manual-industrial-parts-washer': [CLEAN_1, IRON, PRETREAT],
  'automated-industrial-parts-washer': [PRETREAT, CLEAN_2, AUTOMATE],
  'powder-coating-equipment/pretreatment-stations': [CLEAN_1, IRON, PRETREAT],
  'automated-finishing-systems': [BATCH, AUTOMATE, LINE_PLAN],
  'automated-powder-coating': [BATCH, AUTOMATE, LINE_PLAN],
  'automatic-powder-coating-machine': [AUTOMATE, BATCH, LINE_PLAN],
  'powder-coating-line': [BATCH, CAPACITY, LINE_PLAN],
  'powder-coating-systems': [BATCH, CAPACITY, COST],
  'powder-coating-equipment': [CHOOSE, BUYING, USED],
  'powder-coating-machine': [CHOOSE, BATCH, COST],
  'custom-coating-equipment': [MISTAKES, CAPACITY, OWNERSHIP],
  'starter-powder-coating-package': [BUYING, OVEN_SIZE, GUN_FEED],
  'parts-filters': [UPKEEP, GUN_CARE, BOOTH_CARE],
  catalog: [CHOOSE, OVEN_SIZE, BOOTH_SIZE],
};

// slug: { by, gear, take, sections?, reviewed? }
// by: author key, or { answers: key } for a Q&A.
// sections: { 'Jump link label': 'first words of the paragraph' }, for articles without headings.
// reviewed: { date: '2027-01-15', by: 'bruce' } shows the Last Reviewed badge.
//   Add it only after that person has actually checked the article.
export const ARTICLES = {
  '10-tips-for-building-the-perfect-powder-coating-parts-rack': { by: 'bruce', gear: 'process', take: [
    'Use cast steel or aluminum wheels, 6” or larger. They need to survive 400°F or more every day.',
    'Keep parts about 2’ to 6’ off the floor, and the rack at least 1’ from every surface inside the oven.',
    'Don’t ground through the wheels. Weld a grounding tab to the rack and clamp it to a rod near the booth.'] },
  '10-tips-for-the-perfect-powder-coated-finish': { by: 'bruce', gear: 'process', take: [
    'Poor cleaning and preparation is the number one cause of rework.',
    'Feed the gun clean, dry air at a steady 80 psi or so, and ground through an 8’ rod rather than the gun’s own wire.',
    'Inspect with an LED flashlight before curing, while a defect is still quick and cheap to fix.'] },
  '2026-focused-on-powder-coating': { by: 'reliant', gear: 'systems', take: [
    'Outsourced finishing carries hidden costs: freight, extra handling, damage, rework and missed ship dates.',
    'Ordering early leaves time to install, train and fix process issues before the busy season.',
    'Modular batch equipment lets you start at today’s volume and add capacity later.'],
    sections: { 'Equipment as a growth multiplier': 'Capital Equipment Is a Growth', 'Buying before you’re overloaded': 'Fortune Favors the Bold', 'The real cost of outsourcing': 'Outsourcing Finishing Is More', 'Timing the installation': 'Early Investment Aligns', 'Systems that scale': 'Reliant’s Finishing Systems Are Designed', 'Labor and workforce': 'Workforce Efficiency Matters' } },
  '5-proven-strategies-to-boost-your-powder-coating-success': { by: 'reliant', gear: 'training', take: [
    'Train coaters on your own equipment instead of sending them to sales-led seminars.',
    'Surface preparation is the top cause of finish quality complaints, so fix it first.',
    'Write procedures for storage, gun settings, filters, film thickness and cure, then check parts at every stage.'] },
  'a-beginners-guide-to-abrasive-media-blasting-for-powder-coating-and-industrial-painting': { by: 'bruce', gear: 'blast', take: [
    'Size the compressor and air lines first. Most blast pots need 80 psi or more to work correctly.',
    'Use the smallest nozzle and least aggressive media that will do the job. Bigger nozzles use far more air.',
    'Don’t blast with sand. It creates a silicosis hazard, so choose another media and give operators proper breathing protection.'] },
  'a-beginners-guide-to-powder-coating-equipment': { by: 'kevin', gear: 'systems', take: [
    'Professional powder coating takes three kinds of equipment: pretreatment, application and curing.',
    'Rust, scale and old paint call for a blast room. Oils and residue call for a wash station.',
    'Curing ovens usually run between 325°F and 450°F. Small, light parts can cure in about ten minutes, and heavier parts take longer.'] },
  'a-coaters-guide-to-thriving-during-pre-election-uncertainty': { by: 'reliant', gear: 'systems', take: [
    'Election-year slowdowns are usually short-lived, so plan for a dip and not a collapse.',
    'Protect cash: shorten payment terms, build a reserve and set up a credit line before you need it.',
    'Spread your customer base, keep marketing while competitors pull back, and use slow weeks to improve your process.'] },
  'add-value-make-your-coating-operation-more-successful': { by: 'reliant', gear: 'systems', take: [
    'Sell saved time, solved problems and reliability instead of a commodity finish.',
    'Specialty powders, larger equipment and extra services win work that nearby shops can’t take.',
    'OEMs want traceability and process records. Good documentation sets you apart from smaller shops.'],
    sections: { 'Specialty coatings': 'One powerful way to add value', 'Equipment as an advantage': 'The most obvious way to differentiate', 'Extra services': 'Beyond the coating itself', 'Lead time and flexibility': 'Lead time and flexibility are', 'Documentation': 'Communication and documentation' } },
  'advantages-of-powder-coating-over-liquid-coating': { by: 'bruce', gear: 'systems', take: [
    'Powder cures in about 10 minutes once the metal nears 400°F. Catalyzed liquid polyurethane takes 2 to 4 hours to cure to touch.',
    'Powder is 100% solids, so one pass can reach a film build that liquid needs several coats to match.',
    'A powder booth moves about half the air of a similar liquid booth, which means smaller fans and less energy.'] },
  'an-introduction-to-powder-coating-quality-control-testing': { by: 'bruce', gear: 'training', take: [
    'Test film thickness, cure, adhesion and appearance daily, or at least once with every batch.',
    'Aim for 2 to 3 mils. Below 2 risks thin coverage, and more than 5 to 7 in one coat can waste powder or cause surface defects.',
    'The tape-and-grid adhesion test is destructive, so use a test panel or a part you can afford to scrap.'] },
  'automatic-powder-coating-line-planning-for-success': { by: 'bruce', gear: 'automated', take: [
    'Lock down detailed drawings, a project timeline and a change-order budget before the equipment arrives.',
    'Put one project manager in charge, and bring in the building inspector and fire marshal early.',
    'Expect a learning curve at launch, and start preventive maintenance and QA from day one.'] },
  'batch-system-vs-automated-line-tips-to-choose-the-right-powder-coating-system': { by: 'reliant', gear: 'systems', take: [
    'Thousands of similar parts per shift favors automation. A varied mix favors batch.',
    'If coating is holding up output, look at automation. If it already outpaces manufacturing, batch is the better fit.',
    'Batch systems usually take less floor space and often cost less than half as much as a comparable automated line.'],
    sections: { 'Volume and part mix': 'Consider the volume of work', 'Speed': 'Determine how quickly', 'Floor space': 'Evaluate floor space', 'Budget': 'Budget is always' } },
  'beginners-guide-to-pricing-powder-coating-services': { by: 'reliant', gear: 'systems', take: [
    'The price ranges here are U.S. samples from 2021 to 2023. Use them as a starting point and check your local market.',
    'Size, complexity, masking and surface condition move the price most.',
    'Work out your own costs first, then set a margin and a consistent pricing method.'],
    sections: { 'Small items': 'Smaller items such as', 'Medium items': 'Medium items such as', 'Large items': 'Coating larger items', 'Bulk orders': 'Most powder coating shops offer', 'Working out your own costs': 'Perform In-House Cost', 'Checking competitors': 'Analyze Your Competition' } },
  'bringing-your-powder-coating-in-house': { by: 'bruce', gear: 'systems', take: [
    'Better quality control is the most common reason manufacturers bring coating in-house.',
    'In the worked example, coating a wheel rim in-house costs roughly $5.50, before overhead and equipment.',
    'If you coat only a few items a year, outsourcing may still be the better choice.'] },
  'buying-new-vs-used-powder-coating-equipment': { by: 'kevin', gear: 'systems', take: [
    'Used equipment rarely comes with a warranty or factory support, and some original makers are out of business.',
    'Check voltage, missing parts and code compliance first. Burners and control panels are the costliest parts to replace.',
    'Installation labor is the biggest gamble. Teardown, freight and reassembly can erase a low purchase price.'] },
  'choosing-your-powder-coating-equipment': { by: 'bruce', gear: 'systems', take: [
    'Start with the largest part you’ll coat routinely, then add 2 to 3 feet around it in the booth.',
    'A batch system is only as fast as its slowest stage, which is usually cure.',
    'Plan for turning space, staging areas and local code clearances before you choose equipment.'] },
  'cleaning-pretreatment-primer-part-one': { by: 'bruce', gear: 'pretreatment', take: [
    'Match the cleaning to the metal. Sheet steel often needs only light oil removal, while castings and angle iron often need blasting.',
    'Solvent wiping is the least reliable method, because the rags can spread contamination.',
    'Clean metal can be coated as is, but etching, phosphating or zirconium pretreatment improves adhesion or corrosion resistance.'] },
  'cleaning-pretreatment-primer-part-two-meeting-standards': { by: 'bruce', gear: 'pretreatment', take: [
    'Clean metal with one coat of polyester lasts about 250 hours in salt spray. Adding phosphate chemistry can take it to 500.',
    'At 750 hours and above, you will almost certainly need an automated pretreatment system.',
    'A zinc-rich primer under polyester is the common shortcut for smaller shops. Never dump spent chemistry down a drain or on the ground.'] },
  'common-methods-for-stripping-coated-parts': { by: 'bruce', gear: 'blast', take: [
    'Sanding or buffing is usually the most labor-intensive way to strip a part. If you blast instead, choose the media carefully.',
    'Chemical stripping suits shops that refinish many smaller parts. These solvents are aggressive, so use full protective equipment.',
    'Bare metal can flash rust quickly, so treat and coat stripped parts promptly.'] },
  'considering-a-manual-conveyor-conventional-batch-coating-is-better': { by: 'reliant', gear: 'systems', take: [
    'Batch systems handle mixed part sizes and quick changes better than a manual push-pull conveyor.',
    'They cost less to buy and install, and a problem in one place is less likely to stop everything.',
    'Modular booths and ovens can be lengthened later. Extending a conveyor often means a major investment.'] },
  'dealing-with-unhappy-powder-coating-customers': { by: 'kevin', gear: 'training', take: [
    'Respond quickly. Being ignored is what angers unhappy customers most.',
    'Don’t assume silence means satisfaction. Have someone follow up after delivery.',
    'Many complaints trace back to finish quality, so better quality control is the fastest fix.'],
    sections: { 'Respond quickly': 'What angers already-irritated', 'Improve quality control': 'One area that powder coating shops', 'Be aware': 'BE AWARE', 'Be active': 'BE ACTIVE', 'Remain engaged': 'REMAIN ENGAGED' } },
  'deciding-if-an-automated-coating-system-is-right-for-your-operation': { by: 'bruce', gear: 'automated', take: [
    'Throughput is the main reason to automate. Look for a bottleneck you can fix in your batch system first.',
    'Automated lines give repeatable quality with less labor per part, but usually cost 3 to 5 times as much.',
    'They suit consistent parts and steady schedules. One failure can stop the whole line.'] },
  'entry-level-ovens-a-poor-investment': { by: 'reliant', gear: 'ovenBuying', take: [
    'Budget ovens usually have thinner panels and weaker temperature control, which hurts cure quality.',
    'Check warranty length, parts availability and safety compliance before comparing prices.',
    'Compare lifetime cost. Downtime, fuel and a shorter service life can outweigh a low purchase price.'] },
  'essential-powder-coating-supplies-industry-bruce-chirrey': { by: 'bruce', gear: 'guns', take: [
    'Every shop needs media or cleaner, racks, hooks, filters, gun wear parts, plugs, high-temp tape and heat-resistant gloves.',
    'Start with small quantities and try different brands before you buy in bulk.',
    'Architectural, marine, pipe, automotive and military work each call for their own powders and pretreatment.'] },
  'five-things-you-should-never-do-with-your-batch-powder-coating-oven': { by: 'kevin', gear: 'service', take: [
    'Never run the oven above its rating. Most batch ovens are built for sustained use up to 450°F.',
    'Never restrict the exhaust or bypass the safeties to save fuel. It breaks safety codes and voids the warranty.',
    'Don’t overload the oven, skip maintenance, or install it where overspray or fumes can be drawn in.'] },
  'get-best-finish-from-your-powder-spray-booth-with-these-five-tips': { by: 'kevin', gear: 'booths', take: [
    'Clean parts, a good ground and dry, fresh powder come before any booth adjustment.',
    'Blanket filters usually last 3 days to 2 weeks, and bag filters about 2 to 4 months.',
    'Never blow filters clean with compressed air.'] },
  'getting-the-right-blast-room-for-your-operation': { by: 'kevin', gear: 'blast', take: [
    'Dust abatement clears the air. Media reclamation recovers the abrasive. One doesn’t replace the other.',
    'Cartridge dust collection offers most buyers the best mix of price and performance.',
    'Match the reclaim system to the media. Pneumatic suits lighter media, and augers suit steel shot.'] },
  'how-do-electrostatic-powder-coating-guns-work': { by: 'reliant', gear: 'guns', take: [
    'The gun charges the powder and the grounded part attracts it. Without a good ground, neither coverage nor efficiency holds up.',
    'Corona guns charge with high voltage and can struggle in recesses. Tribo guns charge by friction but need tighter control.',
    'Feed the gun cool, clean, dry air. The powder still has to be cured to form a durable finish.'] },
  'how-do-gas-electric-powder-coating-ovens-work': { by: 'reliant', gear: 'ovenBuying', take: [
    'Ovens larger than about 6’ x 6’ x 10’ are almost always gas. Electric convection costs much more to run at that size.',
    'Convection suits complex or varied parts. Infrared heats only what it can “see,” so it suits simple shapes.',
    'Some high-throughput lines use both: infrared to start the melt, then convection to finish the cure.'] },
  'how-manufacturers-fabricators-coaters-can-thrive-in-2025': { by: 'reliant', gear: 'systems', take: [
    'This covers U.S. tariffs as they stood in spring 2025. Check current rates before acting on the figures.',
    'Review suppliers, film thickness and powder reclaim first. They are the quickest places to cut cost.',
    'Domestic sourcing, short runs and added finishing services can win work from reshoring manufacturers.'] },
  'how-much-does-an-industrial-sized-powder-coating-system-cost': { by: 'reliant', gear: 'systems', take: [
    'A conveyorized automated line can cost 3 to 10 times as much as a batch system.',
    'Five answers set your budget: largest part, daily volume, floor space, finish spec and labor goals.',
    'In a batch system, curing usually limits output. A larger oven or a second one raises it.'],
    sections: { 'Largest part': 'What’s the largest part', 'Daily volume': 'How many parts do you need', 'Floor space': 'How much room do you have', 'Finish quality': 'What are the quality requirements', 'Labor costs': 'What are your goals in terms' } },
  'how-to-apply-thick-powder-coating-fences-outdoor-use': { by: { answers: 'bruce' }, gear: 'systems', take: [
    'There are two routes to a thick outdoor film: PVC powder or fusion bonded epoxy.',
    'PVC needs a primer first, or it won’t adhere properly.',
    'Fusion bonded epoxy is probably the better choice for fencing. It is sprayed onto parts preheated to 400-450°F.'] },
  'how-to-avoid-a-hidden-batch-powder-coating-bottleneck': { by: 'aaron', gear: 'ovens', take: [
    'Size a batch system by parts per shift, not just by the largest part.',
    'Oven air temperature is not part temperature. In the example, a planned 27-minute cure really takes 32 to 57 minutes.',
    'Color changes, washing, racking and shared labor can limit output as much as the oven does.'] },
  'how-to-deal-with-aging-finishing-equipment': { by: 'reliant', gear: 'service', take: [
    'Get an outside, objective evaluation before you decide to repair or replace.',
    'On older ovens, check insulation, temperature probes, burners and fan belts first.',
    'On booths, look for powder caked on the exhaust fan. On washers, check tanks, pumps and fans for corrosion.'],
    sections: { 'Oven insulation': 'With ovens that have been in service', 'Temperature probes and wiring': 'Damaged temperature probes', 'Burners': 'Older ovens also tend', 'Fans and belts': 'On belt-driven booth', 'Booths': 'With older booths', 'Pretreatment washers': 'If you’re using an automated multi-stage', 'Line audits': 'In addition to assessing' } },
  'how-to-get-the-best-powder-coating-training-for-your-business': { by: 'reliant', gear: 'training', take: [
    'Let new coaters learn beside experienced ones before you pay for a class.',
    'On-site training on your own equipment is one of the best options.',
    'Skip classes with little hands-on time and “get rich” offers. The Powder Coating Institute is a good place to start.'] },
  'how-to-produce-specialty-finishes-powder-coating': { by: 'bruce', gear: 'guns', take: [
    'Multi-coat finishes depend on metal prep, technique, a detailed curing plan and a repeatable process.',
    'Partial cures matter. Curing a base coat too far can make the topcoat delaminate.',
    'Turn the kV down for later coats, because the earlier layers insulate the part.'] },
  'how-to-select-a-powder-coating-equipment-supplier': { by: 'reliant', gear: 'systems', take: [
    'Compare equipment of similar size and features. A low quote may leave something out.',
    'Ask for references you can call directly, and find out who answers when you need technical support.',
    'Get lead times, warranty terms and installation scope confirmed before you order.'],
    sections: { 'Research': 'Research Suppliers', 'Size and quality': 'Size & Quality', 'Installation': 'Installation & Calibration', 'References': 'References & Reviews', 'Technical support': 'Technical Support', 'Warranty': 'Warranty & Service', 'Price': 'Price & Budget', 'Lead times': 'Delivery and Lead', 'Code compliance': 'Regulatory Compliance' } },
  'how-to-sell-powder-coating-services': { by: 'reliant', gear: 'systems', take: [
    'Decide which local industries you want before you spend on advertising.',
    'A professional website, good photos and free local listings are the foundation.',
    'Personal networking and partnerships bring in work that online ads won’t.'],
    sections: { 'Know your customers': 'Know Your Customer', 'Website': 'Build a Professional Website', 'Social media': 'Use Social Media', 'Online advertising': 'Test Online Advertising', 'Local listings': 'Use Local Directories', 'Networking': 'Invest Time In Personal', 'Partnerships': 'Develop Partnerships' } },
  'improving-performance-batch-powder-curing-oven': { by: 'kevin', gear: 'ovens', take: [
    'Keep parts clear of walls, doors, ducts and the floor so air can move around them.',
    'No oven is perfectly uniform. Check temperatures routinely and learn where yours runs cool.',
    'If performance changes suddenly, check for shop drafts and seasonal gas supply changes before blaming the oven.'] },
  'industrial-curing-ovens-choosing-between-continuous-process-and-batch-curing-ovens': { by: 'bruce', gear: 'industrial', take: [
    'Continuous ovens suit steady runs of similar parts and need less handling.',
    'Batch ovens usually cost significantly less and suit limited volume or varied parts.',
    'Know your thermal profile and throughput before you ask for a quote.'] },
  'info/a-comprehensive-guide-on-how-much-it-costs-to-start-powder-coating': { by: 'reliant', gear: 'systems', take: [
    'Budget for a booth, oven, blasting, gun, pretreatment, compressed air, permits and powder.',
    'The oven is often the most expensive single item.',
    'Compressed air supplies both the gun and the blasting equipment, so don’t leave it out.'],
    sections: { 'Booth': 'First, let’s consider', 'Oven': 'The second expense', 'Surface preparation': 'The third expense', 'Powder gun': 'The fourth expense', 'Pretreatment': 'The fifth expense', 'Permits, powder and fees': 'The sixth expense', 'Compressed air': 'Finally, you will need' } },
  'info/does-a-powder-coating-oven-need-a-vent-to-operate': { by: 'reliant', gear: 'ovens', take: [
    'Yes. A powder coating oven typically needs a vent to run properly and safely.',
    'Without one, gases released during curing can build up and create a fire or health risk.',
    'Venting also helps keep oven conditions, and your results, consistent.'] },
  'info/how-much-does-it-cost-to-get-a-powder-coating-oven': { by: 'reliant', gear: 'ovenBuying', take: [
    'Size, materials and customization drive the cost of an oven.',
    'DIY ovens carry safety and liability risks, and even heating is hard to achieve.',
    'Used ovens cost less up front but usually come with unknown history, no warranty and hidden costs.'] },
  'info/powder-coating-oven-temperatures': { by: 'reliant', gear: 'ovens', take: [
    'This page is about how much heat a finished coating can take, not the cure temperature.',
    'Most general-purpose powder coatings handle service temperatures up to about 200°F.',
    'Hotter parts need a high-heat powder. Categories run up to 500°F, 800°F and 1,800°F.'] },
  'info/powder-coating-ovens-how-do-they-work': { by: 'reliant', gear: 'ovenBuying', take: [
    'Charged powder sticks to the metal first. The oven then melts and cures it into a finish.',
    'Reliant’s powder coating ovens can sustain temperatures up to 450°F.',
    'Powder needs no solvents, which makes environmental compliance simpler than with liquid paint.'] },
  'info/what-is-a-powder-coating-machine': { by: 'reliant', gear: 'systems', take: [
    '“Powder coating machine” usually means a whole system, not one machine.',
    'The core pieces are pretreatment, a spray booth, a gun and feed system, and a curing oven.',
    'The process runs in four steps: prepare, spray, cure, then cool and inspect.'] },
  'info/what-is-powder-coating': { by: 'reliant', gear: 'systems', take: [
    'Powder coating is a dry finish: charged powder is sprayed on, then heated.',
    'It resists chipping, fading and scratching better than many liquid finishes.',
    'Equipment can cost more up front, but the process is cost-effective over the long term.'] },
  'innovative-powder-coating-oven-airflow-leads-to-improved-performance': { by: 'kevin', gear: 'ovens', take: [
    'Reliant ovens push hot air down through the ceiling and draw the coldest air off the floor.',
    'That evens out hot and cold spots, so powder cures more uniformly.',
    'Standard models typically reach 400°F or more within 10 to 15 minutes, with floor-mounted equipment that is easier to service.'] },
  'iron-phospate-better-powder-coated-finish': { by: 'bruce', gear: 'pretreatment', take: [
    'Iron phosphate helps powder grip bare, clean steel and adds a second layer of corrosion protection.',
    'It can raise a typical 250-hour salt spray rating to between 500 and 1,500 hours, depending on the process.',
    'You can wipe, spray, dip or automate it. Heated spray wands suit most manual shops, and multi-stage washers are the most consistent.'] },
  'knowing-your-powder': { by: 'bruce', gear: 'guns', take: [
    'Polyester is the most widely used powder and the usual starting point for new coaters.',
    'Epoxy resists chemicals but shouldn’t be used in sunlight.',
    'Urethane and Kynar cover demanding exterior work. Check the customer’s specification before you choose.'] },
  'manual-powder-coating-gun-comparison-box-fed-vs-hopper-fed': { by: 'bruce', gear: 'guns', take: [
    'Choose box-fed for frequent color changes. A change can take as little as 3 to 5 minutes.',
    'Choose hopper-fed for special effects, reclaimed powder, humid shops or long runs of a few colors.',
    'Never stir a hopper with a stick. It can damage the fluidizing membrane.'] },
  'maximizing-powder-coating-first-pass-transfer-efficiency-8-essential-factors': { by: 'michael', gear: 'guns', take: [
    '60% to 70% is a reasonable production baseline. Real-world results above 80% to 85% are rare.',
    'Check grounding, racking density and booth airflow before you blame the gun.',
    'Use higher voltage on flat parts, and drop to 40-60 kV for recesses and detail.'] },
  'maximizing-profits-applying-yield-management-techniques-to-your-fab-or-coating-shop': { by: 'reliant', gear: 'systems', take: [
    'Yield management means adjusting price to demand and capacity instead of charging one flat rate.',
    'Start by forecasting your busy and slow periods and grouping customers by what they need.',
    'Fill slow periods with offers, and bundle related services to raise the value of each order.'],
    sections: { 'What yield management is': 'Understanding Yield', 'Forecasting demand': 'Demand Forecasting', 'Dynamic pricing': '2. Dynamic Pricing', 'Managing capacity': '3. Capacity Management', 'Bundling and upselling': '4. Bundling', 'Technology and data': '5. Leveraging', 'Example': 'Case Study' } },
  'outgassing-a-practical-guide-for-powder-coaters': { by: 'michael', gear: 'ovens', take: [
    'Many defects blamed on outgassing are really contamination or trapped liquid. Note where the defects appear first.',
    'Pre-baking is the most reliable in-house fix. Hold for 20 to 60 minutes after the part itself reaches temperature.',
    'Don’t cover pinholes with more powder. Rejected parts usually need to be stripped.'] },
  'pinholes-and-outgassing-troubleshooting-your-powder-finish': { by: 'kevin', gear: 'ovens', take: [
    'Pinholes form when trapped gas escapes through the powder during cure.',
    'Check three things: surface contamination, cast or galvanized parts, and too much powder.',
    'For cast parts, pre-bake slightly above cure temperature and let the part cool before coating.'] },
  'poor-process-balance-the-overlooked-powder-coating-problem': { by: 'reliant', gear: 'process', take: [
    'Each machine can work acceptably while the line as a whole loses money. Look at the full process.',
    'Start with preparation, which causes the vast majority of finish defects, then check grounding and racking.',
    'Track rework, powder used and time lost to waiting. Those numbers show where the bottleneck is.'],
    sections: { 'Parts preparation': 'Let’s move through', 'Transfer efficiency': 'As an example, coating inefficiencies', 'Grounding': 'Grounding is a related', 'Booth airflow': 'Another common issue is poor airflow', 'Oven airflow': 'Similarly, airflow issues', 'Questions to ask': 'Typical questions might include' } },
  'powder-coating-equipment-buying-guide-for-new-shops-how-to-choose-the-right-equipment-package-supplier': { by: 'kevin', gear: 'systems', take: [
    'Batch equipment is the practical starting point for most new shops.',
    'Two quotes for the same size can hide big differences in panel thickness, airflow, burners and support.',
    'Use the buyer’s checklist, and call references who have owned the equipment for years.'] },
  'powder-coating-gun-application-issues-powder-surge': { by: 'bruce', gear: 'guns', take: [
    'Check air first. Set fluidizing air so the powder looks like a small volcano (box-fed) or boiling water (hopper-fed), with a steady 60 to 80 pounds of dry air.',
    'Keep moisture out. Store powder in a cool, dry room, bring it out about 2 hours before use, and dry your compressed air.',
    'Replace a venturi sleeve that is grooved or no longer round. Then adjust settings one at a time and log each change.'] },
  'powder-coating-gun-comparison': { by: 'bruce', gear: 'guns', take: [
    'Compares three manual guns: Wagner Sprint X, Gema Optiflex 2 and Nordson Encore XT. Check current models and prices before you buy.',
    'The Wagner had the lowest price and highest powder output, at 450 grams per minute.',
    'The Gema stood out for durability and warranty, and the Nordson for shops planning to add an automatic line.'] },
  'powder-coating-gun-settings': { by: 'bruce', gear: 'guns', take: [
    'Use high kV for flat panels and lower kV for corners, recesses and metallics.',
    'The factory presets for flat panels, repaints and Faraday areas are good starting points.',
    'Spray away from the part until the cloud is smooth, then check for thin spots with a bright light before curing.'] },
  'powder-coating-outdoor-equipment': { by: 'bruce', gear: 'pretreatment', take: [
    'In the trailer example, wet paint lasted 50 hours in salt spray and powder over the same prep lasted 250.',
    'Adding blasting and phosphate pretreatment took the same product to 1,000 hours.',
    'Salt spray compares processes. It doesn’t predict exact outdoor life, so ask what your customer needs.'] },
  'powder-coating-oven-recorder-can-solve-curing-problems': { by: 'bruce', gear: 'ovens', take: [
    'A data recorder shows how fast the metal reaches cure temperature, which the oven display can’t tell you.',
    'Dips in air temperature lengthen cures. Spikes waste fuel and can damage the finish.',
    'Run one at start-up, when you add a new powder, and when curing problems appear.'] },
  'powder-coating-particle-size': { by: 'bruce', gear: 'guns', take: [
    'Too many fine particles can cause picture-framing and make the gun spit.',
    'Reclaimed powder skews toward heavier particles that are less attracted to the part, so test it.',
    'If you suspect the powder, call your supplier first. They can measure particle size for you.'] },
  'powder-coating-qa-touching-up-your-powder-coated-finish': { by: { answers: 'bruce' }, gear: 'guns', take: [
    'If the part can be recoated, recoat the whole part.',
    'Use much less powder than you did on the original coat.',
    'The alcohol method can work, but the result may not match on a visible surface.'] },
  'powder-coating-qa-what-should-i-watch-out-for-on-an-older-curing-oven': { by: { answers: 'bruce' }, gear: 'service', take: [
    'Wiring doesn’t automatically go bad with age, but have a certified electrician check an oven that has sat unused.',
    'Inspect temperature probes, insulation, belts and the burner next.',
    'Then run an oven recorder to confirm the temperature before you put it back into production.'],
    sections: { 'Wiring': 'Answer: Oven wiring', 'Temperature probes': 'The next issue that we see', 'Insulation': 'One of the main things', 'Fans and belts': 'On belt-driven exhaust', 'Burner': 'Older ovens also tend', 'Temperature test': 'Once the wiring, belts' } },
  'powder-coating-special-effects': { by: 'bruce', gear: 'guns', take: [
    'Textures, veins and hammertones can be one step. Candies and two-tones need several coats and cures.',
    'Use a hopper-fed gun for effect powders, because they must stay evenly mixed.',
    'If metallics spray in odd patterns, turn the kV down to the 20 to 40 range.'] },
  'powder-coating-tip-of-the-week-gas-pressure-problems-remember-the-season': { by: 'reliant', gear: 'service', take: [
    'Gas pressure and gas volume are different. An oven can show good pressure and still be short of fuel.',
    'Nearby schools, hospitals and factories can change your supply from season to season.',
    'An oven tuned in one season may misbehave in another, so check the fuel supply before replacing parts.'] },
  'powder-coating-tip-of-the-week-three-simple-rules-for-parts-cleaning-pretreatment': { by: 'reliant', gear: 'pretreatment', take: [
    'Review your cleaning process with a pretreatment chemistry specialist.',
    'Design the routine around your dirtiest parts, not your cleanest.',
    'As a rule, organic soils need an alkaline cleaner and inorganic soils need an acid.'],
    sections: { 'Rule 1: Get expert help': 'Rule #1', 'Rule 2: Plan for the worst parts': 'Rule #2', 'Rule 3: Match cleaner to soil': 'Rule #3' } },
  'powder-coating-vs-liquid-paint-3-reasons-why-powder-is-the-smart-choice': { by: 'michael', gear: 'systems', take: [
    'In the 2025 example, material costs about $0.21 per square foot for powder and $0.52 for liquid polyurethane.',
    'Powder is harder, needs less operator training, and many errors can be fixed before curing.',
    'Don’t reuse liquid booths and ovens. Airflow, filtration and temperatures are different.'] },
  'powder-curing-oven-comparison-guide-for-professionals': { by: 'reliant', gear: 'ovenBuying', take: [
    'Compare design first: modular panels, a name-brand burner, and where the heater and exhaust are mounted.',
    'Ask for wall, roof and door thickness and insulation density. Thicker and denser holds heat better.',
    'Ask who builds, installs, calibrates and supports the oven, and what the warranty covers.'] },
  'powder-spray-gun-maintenance-manual': { by: 'bruce', gear: 'guns', take: [
    'If powder is falling to the floor, check grounding first. Hooks lose their ground after about 4 to 6 uses.',
    'Flush the hose daily, and do a deeper clean at every color change and at the end of the week.',
    'Keep a spare venturi sleeve, powder hose and gun tip on hand.'] },
  'proper-grounding-techniques-powder-coating': { by: 'bruce', gear: 'guns', take: [
    'Install a 6’ to 10’ copper ground rod just outside the booth. The gun’s own clamp is a poor substitute.',
    'You need bare metal contact all the way from rod to rack to hook to part.',
    'Clean contact points every 5 to 6 cycles, and use a megohmmeter if you’re unsure.'],
    sections: { 'Grounding rod': 'Grounding Rod.', 'Rack or cart': 'Parts Rack or Cart.', 'Hooks': 'Hooks.', 'Parts': 'Parts.', 'Checking your ground': 'If you’re worried' } },
  'resolving-chemical-pretreatment-issues-for-powder-coating-industrial-painting': { by: 'reliant', gear: 'pretreatment', take: [
    'In this case, coating peeled in large flakes because of rust and poor pretreatment, not handling damage.',
    'Stronger chemistry and longer dwell made it worse. Dried phosphate residue can stop powder from adhering.',
    'Follow the supplier’s mix and dwell times, rinse properly, and log how every batch was treated.'] },
  'resolving-powder-coating-pinhole-problems': { by: 'bruce', gear: 'ovens', take: [
    'Start with clean metal, then preheat problem parts so trapped gas escapes before you coat.',
    'Keep film at 2 to 3 mils or more, with clean, cool, dry air and no WD-40 or similar sprays nearby.',
    'To fix a pinholed part, try one recoat at about 200°F. If that fails, strip it and start over.'] },
  'seven-hidden-risks-when-purchasing-imported-powder-coating-equipment': { by: 'reliant', gear: 'systems', take: [
    'Duties, freight, warehousing and inspection can wipe out a low import price.',
    'Check for compliance with NFPA 86, 79 and 33 before you buy.',
    'Confirm who will supply U.S. warranty service and spare parts.'],
    sections: { 'Quality': '1. Quality Concerns', 'Warranty and support': '2. Lack of Warranty', 'Duties and taxes': '3. Import Duties', 'Code compliance': '4. Code Compliance', 'Hidden expenses': '5. Hidden Expenses', 'Supply chain': '6. Supply Chain', 'Spare parts': '7. Long-Term Maintenance' } },
  'start-a-small-powder-coating-business': { by: 'reliant', gear: 'systems', take: [
    'You can start small, in an existing shop or small warehouse, and add equipment as work grows.',
    'Blasting, pretreatment and custom finishes add revenue on top of basic coating.',
    'Many smaller towns and suburbs are under-served, so research your local market first.'] },
  'switching-from-liquid-to-powder-coating': { by: 'bruce', gear: 'systems', take: [
    'In this 2015 example, material cost about $0.10 per square foot for powder and $0.38 for liquid.',
    'Powder is more durable and easier to apply, and operators need less training.',
    'Don’t spray powder in a liquid booth. The stronger airflow pulls powder away from the part.'] },
  'ten-expert-tips-for-achieving-a-flawless-powder-coated-finish': { by: 'reliant', gear: 'process', take: [
    'Surface preparation comes first. Reliant’s CEO links over 90% of finish defects at most operations to it.',
    'Adjust the gun for each part, and keep distance and speed consistent.',
    'Follow the powder maker’s cure schedule, then inspect, handle and store parts carefully.'],
    sections: { 'Surface preparation': '# 1.', 'Masking': '# 2.', 'Choosing powder': '# 3.', 'Environment': '# 4.', 'Gun adjustment': '# 5.', 'Technique': '# 6.', 'Curing': '# 7.', 'Inspection': '# 8.', 'Handling and storage': '# 9.', 'Equipment care': '# 10.' } },
  'the-6-most-expensive-mistakes-powder-coaters-make': { by: 'reliant', gear: 'process', take: [
    'Poor surface prep is one of the costliest mistakes. One bad batch can wipe out a day’s profit.',
    'Losing one hour a day to changeovers and poor scheduling can cost over $20,000 a year.',
    'Track time, materials and profit on every job so you can quote accurately and drop work that doesn’t pay.'] },
  'the-basics-of-powder-coating-coverage': { by: 'bruce', gear: 'guns', take: [
    'Coverage per pound = 192.3 ÷ specific gravity ÷ mils x transfer efficiency.',
    'In the example, $5.00 powder at 2 mils and 50% efficiency costs about $0.16 per square foot.',
    'Untrained operators may reach only 25% to 30% efficiency. Better grounding, training and gun setup lower your cost.'] },
  'the-best-batch-powder-coating-tip-of-the-year': { by: 'reliant', gear: 'process', take: [
    'To cut powder build-up on racks, insulate the frame from the rail your parts hang on.',
    'If powder isn’t sticking to parts, the problem may be a weak ground.',
    'Add one or more 8’ copper ground rods in or near the booth and connect them to the rack.'] },
  'the-high-cost-of-poor-finishing-equipment-maintenance': { by: 'reliant', gear: 'service', take: [
    'Write a preventive maintenance schedule, enforce it and keep records.',
    'Postponed maintenance is a top cause of unscheduled downtime on batch and conveyor lines alike.',
    'Stock filters and common parts, and consider a line audit every year.'] },
  'the-instant-powder-coating-system-expert-batch-vs-conveyor-powder-coating-systems-which-is-right-for-your-business': { by: 'michael', gear: 'systems', take: [
    'Batch suits low to moderate volume, very large parts and varied work.',
    'Conveyor lines suit a steady flow of parts and cost much more, so they need volume to pay back.',
    'Weigh part mix, color changes, labor, floor space and 3 to 5 year growth, not volume alone.'],
    sections: { 'When batch fits': 'A batch powder coating system is', 'When conveyor fits': 'In comparison, a conveyorized', 'Production volume': 'The biggest factor', 'Part mix': 'Another key factor', 'Labor': 'Labor requirements should', 'Floor space': 'Floor space matters', 'Cost': 'The capital cost', 'Questions to ask': 'The best finishing equipment decisions' } },
  'the-instant-powder-coating-system-expert-choosing-the-right-powder-spray-booth-exhaust-system': { by: 'michael', gear: 'booths', take: [
    'Decide between flexibility and maximum throughput first, then count your color changes per shift.',
    'Airflow has to be balanced. Too little hurts visibility and housekeeping, and too much pulls powder off the part.',
    'Reclaim pays when colors are stable and powder use is high. Custom shops often do better without it.'],
    sections: { 'Flexibility or throughput': 'The first decision is', 'Airflow': 'Regardless of production style', 'Filtration': 'The exhaust filtration', 'Booth size and access': 'Booth size and parts access', 'Cleaning': 'Cleaning and maintenance', 'Color changes': 'As mentioned previously, color', 'Reclaim': 'Another issue is reclaim', 'Questions to ask': 'Questions worth asking' } },
  'the-instant-powder-coating-system-expert-how-to-calculate-powder-coating-throughput-real-finishing-capacity': { by: 'michael', gear: 'systems', take: [
    'Your slowest stage sets your capacity, so measure every step from loading to unloading.',
    'In batch systems the limit is usually cure time and handling labor.',
    'Plan on real shifts, staffing and part mix, not theoretical maximums.'],
    sections: { 'Map every stage': 'To estimate throughput accurately', 'Batch limits': 'In batch operations, throughput', 'Conveyor limits': 'In conveyorized systems', 'Part mix': 'Part mix also matters', 'Labor': 'Labor availability should', 'Finding the bottleneck': 'Another useful concept', 'Planning for reality': 'Capacity planning should' } },
  'the-instant-powder-coating-system-expert-how-to-improve-powder-coating-transfer-efficiency': { by: 'michael', gear: 'guns', take: [
    'Check grounding first. It is one of the most common causes of poor transfer efficiency.',
    'More powder and more voltage don’t mean faster coating. Both can add waste.',
    'Operator technique, booth airflow, racking and worn nozzles all affect how much powder reaches the part.'],
    sections: { 'Grounding': 'One of the most common causes', 'Gun setup': 'Gun set-up is', 'Operator technique': 'Operator technique matters', 'Booth airflow': 'Booth airflow also', 'Racking': 'Part presentation is', 'Film build': 'Film-build control', 'Maintenance': 'Preventive maintenance supports', 'Questions to ask': 'Questions worth asking' } },
  'the-instant-powder-coating-system-expert-how-to-reduce-rework-in-a-powder-coating-operation': { by: 'michael', gear: 'process', take: [
    'Rework usually comes from an inconsistent process, and pretreatment is the most common source.',
    'More parts fail from under-curing than over-curing, usually because timing starts before the part is hot.',
    'Record where and why parts fail. You can’t cut rework you don’t measure.'],
    sections: { 'Pretreatment': 'Pretreatment problems are', 'Grounding and technique': 'Grounding and application', 'Cure': 'Cure consistency is', 'Handling damage': 'Handling damage should', 'Contamination': 'Contamination is another', 'Measuring rework': 'Reducing rework starts', 'Procedures and training': 'Standard operating procedures' } },
  'the-instant-powder-coating-system-expert-how-to-size-a-powder-coating-oven-for-the-best-performance-throughput': { by: 'michael', gear: 'ovenBuying', take: [
    'Fitting the part isn’t enough. The oven has to heat the load, hold temperature and keep up with production.',
    'Weight matters as much as size. A compact, heavy weldment can take much longer than a large, light part.',
    'Size by loads per shift, and leave space between parts so air can circulate.'],
    sections: { 'What an oven must do': 'A curing oven must do', 'Part weight': 'One of the most common mistakes', 'Throughput': 'Throughput is another', 'Heat and airflow': 'It’s important that the oven', 'Part spacing': 'Another important issue', 'Energy use': 'Energy efficiency should', 'Questions to ask': 'Questions powder curing oven' } },
  'the-instant-powder-coating-system-expert-powder-coating-system-design-mistakes-buyers-should-avoid': { by: 'michael', gear: 'systems', take: [
    'Treat pretreatment as a core process. Poor pretreatment is the number one cause of coating failures.',
    'Size for likely growth and for thermal load, not just today’s parts and dimensions.',
    'Walk through loading, movement, labor and support before you compare prices.'] },
  'the-instant-powder-coating-system-expert-total-cost-of-ownership-in-powder-coating-systems': { by: 'michael', gear: 'systems', take: [
    'Purchase price is only part of the cost. Labor, maintenance, energy and rework follow for years.',
    'Rework is one of the most overlooked costs, because it uses extra labor, powder and oven time.',
    'Ask what operators, consumables, fuel and support the system needs, and check with references.'],
    sections: { 'Labor': 'Labor is often', 'Maintenance': 'Maintenance costs should', 'Energy': 'Energy consumption is', 'Rework': 'Rework is often', 'Productivity': 'Productivity and throughput', 'Support': 'Another very important', 'Questions to ask': 'When evaluating total cost' } },
  'the-instant-powder-coating-system-expert-why-pretreatment-matters-most-in-powder-coating': { by: 'michael', gear: 'pretreatment', take: [
    'Pretreatment drives adhesion, corrosion resistance and appearance, so choose it as carefully as the booth and oven.',
    'Design it around your real soil load and the performance you must meet.',
    'A multi-stage washer is the most repeatable option for many operations, but only if someone monitors the chemistry and nozzles.'],
    sections: { 'What the process requires': 'Buyers should understand', 'Multi-stage washers': 'For many operations', 'Matching the soil load': 'The most important principle', 'Maintenance': 'Another important factor is maintenance', 'Effect on the line': 'Pretreatment is so important', 'Questions to ask': 'For buyers comparing' } },
  'the-resurgence-of-american-manufacturing-why-companies-are-bringing-production-back-home': { by: 'reliant', gear: 'systems', take: [
    'Rising overseas costs, tariffs and supply chain risk are bringing production back to North America.',
    'Shorter supply chains make quality control and quick delivery easier.',
    'More domestic manufacturing means more demand for coating, both in-house and at job shops.'] },
  'three-common-powder-spray-booth-misconceptions': { by: 'kevin', gear: 'booths', take: [
    'Even a well-built booth needs regular filter changes. Stretching filter life costs more in the long run.',
    'Two booths with the same CFM rating can perform very differently as filters load up. Ask what type of fan is used.',
    'Aim for about 100 to 150 foot-candles at the part. Wall-mounted lights can cause glare and hide detail.'] },
  'touching-up-powder-coated-finish': { by: 'bruce', gear: 'guns', take: [
    'The cheapest time to fix a mistake is before curing, when powder can be blown or wiped off.',
    'Liquid touch-up is fast but shows on visible surfaces. Recoating looks better, but test adhesion first.',
    'For severe adhesion failures, stripping to bare metal may be the only real fix.'] },
  'troubleshooting-common-issues-with-powder-coating-equipment': { by: 'reliant', gear: 'process', take: [
    'Start with surface prep. It is probably the number one cause of poor results.',
    'Poor transfer efficiency usually points to a weak ground, damp or low-grade powder, or dirty hooks.',
    'Don’t overload the oven or rush the cure, and let parts cool properly before handling.'] },
  'understanding-powder-coating-cure-times-temperature-settings-a-powder-coaters-guide-to-getting-great-curing-results-every-time': { by: 'reliant', gear: 'ovens', take: [
    'Start timing when the part reaches cure temperature, not when the oven does.',
    'A full batch of moderately heavy parts usually needs 25 to 45 minutes in total.',
    'Measure with a thermocouple on the slowest-heating spot, and keep a written routine for each group of similar parts.'] },
  'using-masking-plugs-powder-coating-application': { by: 'bruce', gear: 'guns', take: [
    'Use tape and plugs rated for your cure temperature, typically 380°F to 450°F.',
    'Mask after pretreatment, once the part is fully dry.',
    'Remove tape and plugs when the part is around 200°F for the cleanest edges.'] },
  'want-to-bring-powder-coating-in-house-in-2024': { by: 'reliant', gear: 'systems', take: [
    'In the example, 100 small parts cost $1,200 plus shipping to outsource, and about $300 to coat in-house.',
    'Doing it yourself also cuts handling damage and makes rush jobs and prototypes easier.',
    'If your volume is low, outsourcing can still be the better choice.'],
    sections: { 'Cost example': 'A primary reason', 'Handling and quality': 'When outsourcing, you also', 'Rush work': 'It’s not uncommon', 'Prototypes': 'Performing coating in-house', 'Is it right for you?': 'How do you decide' } },
  'want-to-start-powder-coating-succeed-by-avoiding-these-4-common-pitfalls': { by: 'reliant', gear: 'systems', take: [
    'Plan the market, competition, floor space and full budget before you buy equipment.',
    'Buying too small is a common regret. Oversized jobs go to the shop that can fit them.',
    'Put money and people into sales, and line up customers before you open.'] },
  'what-finish-do-you-need': { by: 'bruce', gear: 'systems', take: [
    'Start with the customer’s finish specification. It decides powder, pretreatment, cure and equipment.',
    'If you’ll run more than one type of finish, size the equipment for the more demanding one.',
    'Think about where production will be in five years before you choose.'] },
  'what-size-powder-coating-oven-do-you-need': { by: 'kevin', gear: 'ovenBuying', take: [
    'The largest part and its rack must fit without angling and without touching walls or ducts.',
    'Compare exterior dimensions with your space. An 8’ x 8’ x 25’ oven is larger outside, and codes may require 3’ of clearance.',
    'Buy the largest oven you expect to need. Expanding later costs more than sizing it right now.'] },
  'what-size-powder-spray-booth-do-you-need': { by: 'kevin', gear: 'booths', take: [
    'The booth should fully enclose your largest part, with room for the operator to move around it.',
    'For a single large rack, make the booth 2’ to 6’ wider than the oven.',
    'Allow for the exhaust chamber, about 2’ of header height, and at least 3’ of clearance around the booth.'] },
  'when-to-stop-repairing-an-existing-powder-coating-line': { by: 'reliant', gear: 'service', take: [
    'Consider replacement when yearly repairs reach 8% to 12% of what a new system would cost.',
    'Other warning signs are obsolete controls, rising gas use, longer heat-up times and repeat adhesion failures.',
    'Never let anyone bypass a tripped safety to keep an old line running.'] },
  'why-doesnt-reliant-finishing-systems-use-distributors': { by: 'reliant', gear: 'systems', take: [
    'Reliant sells factory-direct, so sales, warranty and technical support come from the company that built the equipment.',
    'Buying direct avoids the distributor’s mark-up and makes custom work easier to specify.',
    'Local reps still make sense for blasting media, pretreatment chemistry and powder.'] },
  'why-investing-in-a-powder-coating-system-in-q4-2025-is-a-smart-move': { by: 'michael', gear: 'systems', take: [
    'Written for late 2025. Check current tax rules, financing and lead times before you plan around them.',
    'Custom equipment can take several weeks to a few months, so order ahead of your busy season.',
    'A complete package from one manufacturer means the components are designed to work together.'] },
  'why-powder-coating-is-good-for-the-environment': { by: 'kevin', gear: 'systems', take: [
    'Powder coating releases almost no VOCs, unlike solvent-based wet paint.',
    'It creates much less hazardous waste, and mistakes are easier to fix before curing.',
    'Overspray can be reclaimed. That works best when you run only one or two main colors.'] },
};
