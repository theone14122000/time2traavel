import { Backpack, Car, LocateFixed, Plane, Train, type LucideIcon } from "lucide-react";

/**
 * Core travel services shown in the navbar "Services" dropdown.
 *
 * These are code-defined so the dropdown and pages always work. If the admin creates a
 * service in the CMS with the same slug, the CMS version wins on /services/[slug].
 * Copy describes what we help with — no prices, timings or availability are promised.
 */
export type Offering = {
  slug: string;
  title: string;
  /** One line used in the dropdown and on cards. */
  tagline: string;
  description: string;
  Icon: LucideIcon;
  highlights: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
};

export const OFFERINGS: Offering[] = [
  {
    slug: "railway-tickets",
    title: "Book railway tickets",
    tagline: "Trains planned around your trip, not the other way round.",
    description:
      "Share your route and travel dates and we help you pick suitable trains and handle the booking, so your journey into the hills or across India starts smoothly.",
    Icon: Train,
    highlights: [
      { title: "Route advice", text: "Which train and which class suit your route, group size and luggage." },
      { title: "Booking help", text: "We guide you through availability, quotas and waiting-list options." },
      { title: "Fits your itinerary", text: "Arrival times matched with your stay and onward transfers." },
      { title: "Changes handled", text: "Help with rescheduling or cancellation within railway rules." },
    ],
    steps: [
      { title: "Tell us the route", text: "Origin, destination, dates and number of travellers." },
      { title: "We shortlist options", text: "Suitable trains with timings and class choices." },
      { title: "You confirm", text: "We book once you approve the choice and passenger details." },
      { title: "Tickets shared", text: "You receive the booking details before you travel." },
    ],
    faqs: [
      {
        question: "Can you book trains for any route in India?",
        answer:
          "We can help with routes on the Indian Railways network. Availability depends on the railway system and the date you choose.",
      },
      {
        question: "What if my train is waitlisted?",
        answer:
          "We will explain the options — alternative trains, dates or other modes — so you can decide before committing.",
      },
      {
        question: "Do I pay extra for this service?",
        answer:
          "Send us an enquiry and we will tell you exactly what applies to your booking before anything is confirmed.",
      },
    ],
  },
  {
    slug: "cabs",
    title: "Cabs",
    tagline: "Pick-ups, transfers and full-trip cabs with local drivers.",
    description:
      "From airport and station pick-ups to a car and driver for your whole Himachal circuit, we arrange cabs that suit your group, luggage and mountain roads.",
    Icon: Car,
    highlights: [
      { title: "Station & airport transfers", text: "Meet-and-greet style pick-ups timed to your arrival." },
      { title: "Full-trip cabs", text: "One car and driver for the whole itinerary, from Shimla to Spiti." },
      { title: "Right vehicle", text: "Sedan, SUV or larger vehicles depending on group size and terrain." },
      { title: "Hill-road drivers", text: "Drivers who know the mountain routes and the season's conditions." },
    ],
    steps: [
      { title: "Share your plan", text: "Pick-up point, places you want to cover and group size." },
      { title: "Get a recommendation", text: "Vehicle type and routing that fits roads and timings." },
      { title: "Confirm the cab", text: "We lock in the vehicle and share driver details." },
      { title: "Travel with support", text: "Reach us if plans change on the road." },
    ],
    faqs: [
      {
        question: "Can I hire a cab for the entire trip?",
        answer:
          "Yes — a single car and driver for a multi-day itinerary is one of the most common requests.",
      },
      {
        question: "Do you cover remote routes like Spiti or Kinnaur?",
        answer:
          "We plan these with vehicles and drivers suited to the roads. Road and weather conditions can change, and we will advise you honestly.",
      },
      {
        question: "Is there a luggage limit?",
        answer:
          "It depends on the vehicle. Tell us your group size and bags and we will suggest the right one.",
      },
    ],
  },
  {
    slug: "flight-tickets",
    title: "Flight tickets",
    tagline: "Domestic and international flights, sensibly routed.",
    description:
      "We help you find sensible flight options for your dates, from direct hops to Kullu, Shimla or Dharamshala region airports to onward connections across India and abroad.",
    Icon: Plane,
    highlights: [
      { title: "Route options", text: "Direct and connecting choices compared for time and comfort." },
      { title: "Hill-airport know-how", text: "What to expect at smaller airports and in changeable weather." },
      { title: "Baggage clarity", text: "Allowances explained up front, especially for trekking gear." },
      { title: "Linked to your plan", text: "Flights timed with your stays, cabs and activities." },
    ],
    steps: [
      { title: "Share dates & cities", text: "Where from, where to, and how flexible you are." },
      { title: "Compare options", text: "A short list with timings, stops and baggage." },
      { title: "Approve & book", text: "We book after you confirm names exactly as on ID." },
      { title: "Tickets delivered", text: "Booking details shared ahead of departure." },
    ],
    faqs: [
      {
        question: "Can you book international flights too?",
        answer: "Yes. Share your destination and dates and we will look at suitable routes.",
      },
      {
        question: "What if my flight is cancelled or rescheduled?",
        answer:
          "Contact us as soon as you know — we will help you with the airline's change or refund process.",
      },
      {
        question: "Can you combine flights with the rest of my trip?",
        answer:
          "That is the idea. We line up flights with stays, transfers and activities so nothing clashes.",
      },
    ],
  },
  {
    slug: "equipment",
    title: "Equipment",
    tagline: "Trekking, camping and snow gear for your trip.",
    description:
      "Don't buy gear for a one-off trip. Tell us what you are planning and we help you get the right trekking, camping or snow equipment for the season and the route.",
    Icon: Backpack,
    highlights: [
      { title: "Trekking gear", text: "Backpacks, poles, trekking shoes and layers suited to the trail." },
      { title: "Camping kit", text: "Tents, sleeping bags and mats rated for the altitude and season." },
      { title: "Snow & winter", text: "Jackets, gloves and boots for skiing, snow treks and cold nights." },
      { title: "Packing advice", text: "A practical checklist so you carry what you need and nothing more." },
    ],
    steps: [
      { title: "Tell us the trip", text: "Route, month, altitude and how many nights outdoors." },
      { title: "Get a gear list", text: "What to carry, what to rent and what to leave behind." },
      { title: "Reserve your kit", text: "We arrange the items you choose, sized for you." },
      { title: "Pick up and go", text: "Gear is ready before you head to the mountains." },
    ],
    faqs: [
      {
        question: "Can I rent gear instead of buying?",
        answer: "Yes — tell us what you need and we will explain what can be arranged for your dates.",
      },
      {
        question: "Do I need special gear for high-altitude treks?",
        answer:
          "Usually yes: warm layers, sleeping bags and proper boots matter. We will give you a list for your specific route and month.",
      },
      {
        question: "Can you help with sizing?",
        answer: "Share your sizes in the enquiry and we will match items to them.",
      },
    ],
  },
  {
    slug: "tracking-equipment",
    title: "Tracking equipment",
    tagline: "GPS trackers and safety devices for treks and road trips.",
    description:
      "Stay reachable and findable in the mountains. We help you arrange GPS trackers and safety devices so family back home can follow your progress on remote treks and road trips.",
    Icon: LocateFixed,
    highlights: [
      { title: "GPS trackers", text: "Devices that share your location where mobile networks are weak." },
      { title: "Family can follow", text: "Share a live link with people back home for peace of mind." },
      { title: "Emergency-ready", text: "Advice on SOS options and what to do if plans change." },
      { title: "Set up for you", text: "Charged, tested and explained before you set off." },
    ],
    steps: [
      { title: "Share your route", text: "Where you are going, for how long, and who should follow." },
      { title: "Choose a device", text: "We suggest a tracker suited to the terrain and trip length." },
      { title: "Quick walkthrough", text: "How to switch on, charge and share your location." },
      { title: "Travel with confidence", text: "Check in as planned; we are a message away." },
    ],
    faqs: [
      {
        question: "Does a tracker work without mobile network?",
        answer:
          "Satellite and GPS-based devices are designed for that, but performance varies by device and terrain. We will explain the limits of what we suggest.",
      },
      {
        question: "Is this a replacement for a guide or insurance?",
        answer:
          "No. A tracker is an extra layer of safety, not a substitute for experienced guides, good planning or travel insurance.",
      },
      {
        question: "Who can see my location?",
        answer:
          "Only the people you choose to share the tracking link with.",
      },
    ],
  },
];

export function getOffering(slug: string): Offering | undefined {
  return OFFERINGS.find((offering) => offering.slug === slug);
}
