// Atlas Get My Price configuration. Demolition only: no online rates, the price comes in writing after a free site visit.

export const BRAND = Object.freeze({
  name: 'ATLAS Demolition & Site Work',
  short: 'Atlas',
  phone: '(573) 234-6641',
  phoneHref: 'tel:5732346641',
  smsHref: 'sms:5732346641',
  email: 'chris@deployatlas.com',
  office: 'Columbia, MO',
  city: 'Columbia, MO',
  serviceArea: 'Columbia, Jefferson City, Fulton, Boonville, Mexico, Ashland and the rest of mid-Missouri (about 45 minutes around Columbia). Farther out? Call us.',
});

// Lead delivery. On the production host, forms POST to Netlify Forms (same rail as the public consultation
// form); Netlify emails each submission to the address configured in the Netlify dashboard. Anywhere else
// (loopback prototype) nothing is sent and the request is saved to the device.
export const DELIVERY = Object.freeze({
  productionHosts: ['deployatlas.com', 'www.deployatlas.com'],
  previewHostSuffix: '.netlify.app',
  notifyEmail: 'chris@deployatlas.com', // configured in Netlify → Forms → Notifications (not used by the code)
  forms: { lead: 'site-visit-request', contact: 'contact' }, // Get my price + general contact
});

export const STATUS = Object.freeze({
  notSent: 'NOT SENT / NOT BOOKED',
  sent: 'SENT — we got it. We call or text back fast to set up your free site visit.',
  sendFailed: 'Could not send. Call or text (573) 234-6641 and we will take it from there.',
});

// Service area box used to keep address suggestions local: west, south, east, north (about an hour around Columbia).
export const REGION = Object.freeze({ area: [-93.05, 38.3, -91.6, 39.6] });

export const LEAD_FORM = Object.freeze({
  timing: [{ id: 'asap', label: 'As soon as possible' }, { id: 'month', label: 'This month' }, { id: 'flexible', label: 'I am flexible' }],
  contact: [{ id: 'call', label: 'Call' }, { id: 'text', label: 'Text' }, { id: 'email', label: 'Email' }],
});

// ---- Demolition questions (asked one at a time). The answers go with the request and the fixed price comes
// in writing after a free site visit. ----
const NOT_SURE = { id: 'not_sure', label: 'Not sure' };
export const DEMO_FLOW = Object.freeze({
  what: [
    { id: 'house', label: 'House', blurb: 'Whole house teardown' },
    { id: 'mobile_home', label: 'Mobile home', blurb: 'Single or double wide' },
    { id: 'garage_barn_shed', label: 'Garage, barn or shed', blurb: 'Outbuildings of any size' },
    { id: 'deck', label: 'Deck', blurb: 'Tear off and haul away' },
    { id: 'concrete', label: 'Concrete or asphalt', blurb: 'Driveway, slab, foundation or parking lot' },
    { id: 'interior', label: 'Interior demo', blurb: 'Selective tear-out inside a building' },
    { id: 'other', label: 'Something else', blurb: 'Tell us in a sentence' },
  ],
  size: {
    house: { ask: 'About how big is the house?', choices: [{ id: 'under_1000', label: 'Under 1,000 sq ft' }, { id: '1000_2000', label: '1,000 to 2,000 sq ft' }, { id: '2000_3000', label: '2,000 to 3,000 sq ft' }, { id: 'over_3000', label: 'Over 3,000 sq ft' }, NOT_SURE] },
    mobile_home: { ask: 'Single wide or double wide?', choices: [{ id: 'single', label: 'Single wide' }, { id: 'double', label: 'Double wide' }, NOT_SURE] },
    garage_barn_shed: { ask: 'About how big is it?', choices: [{ id: 'small', label: 'Shed or 1-car garage' }, { id: 'medium', label: '2-car garage' }, { id: 'large', label: 'Barn or large shop' }, NOT_SURE] },
    deck: { ask: 'About how big is the deck?', choices: [{ id: 'under_200', label: 'Under 200 sq ft' }, { id: '200_400', label: '200 to 400 sq ft' }, { id: 'over_400', label: 'Over 400 sq ft' }, NOT_SURE] },
    concrete: { ask: 'What is coming out?', choices: [{ id: 'driveway', label: 'Driveway' }, { id: 'slab', label: 'Slab or patio' }, { id: 'foundation', label: 'Foundation' }, { id: 'parking_lot', label: 'Parking lot' }] },
    interior: { ask: 'How much is coming out?', choices: [{ id: 'one_room', label: 'One room' }, { id: 'several_rooms', label: 'Several rooms' }, { id: 'whole', label: 'A whole floor or building' }, NOT_SURE] },
  },
  after: {
    default: { ask: 'What do you want left when we are done?', choices: [{ id: 'graded', label: 'Backfilled and graded' }, { id: 'pad', label: 'A pad ready to build on' }, { id: 'haul_only', label: 'Just torn out and hauled off' }, { id: 'not_sure', label: 'Not sure yet' }] },
    concrete: { ask: 'Remove only, or remove and replace?', choices: [{ id: 'remove_only', label: 'Remove and haul off only' }, { id: 'replace_concrete', label: 'Remove and pour new concrete' }, { id: 'replace_asphalt', label: 'Remove and repave in asphalt' }, { id: 'not_sure', label: 'Not sure yet' }] },
    interior: { ask: 'How should we leave it?', choices: [{ id: 'studs', label: 'Stripped to the studs' }, { id: 'broom_clean', label: 'Broom clean for the next trade' }, { id: 'not_sure', label: 'Not sure yet' }] },
  },
});
