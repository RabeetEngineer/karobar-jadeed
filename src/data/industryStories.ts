// Plain-English storyline content for Industry detail pages.
// Image paths verified against public/images/industries/ (optimized .webp copies of the original .jpeg files).
import type { Industry } from "@/data/industries";

export type IndustryDemo = {
  actionLabel: string;
  confirmationText: (option1: string, option2: string) => string;
  group1Label: string;
  group1Options: string[];
  group2Label: string;
  group2Options: string[];
};

export type IndustryStory = {
  after: string[];
  before: string[];
  demo?: IndustryDemo;
  headline: string;
  image?: string;
  label: string;
  stepPreviews: string[];
  subheadline: string;
};

const stories: Record<string, IndustryStory> = {
  "clinics-healthcare": {
    label: "Healthcare",
    image: "/images/industries/clinics-healthcare.webp",
    headline: "A Complete Booking & Patient Inquiry System for Your Clinic",
    subheadline:
      "Patients book online, get reminders on WhatsApp, and your staff sees every inquiry in one place—so no call or message is forgotten.",
    before: [
      "Phones ring nonstop and patients hang up when no one answers.",
      "Appointments are written in notebooks and get double-booked.",
      "WhatsApp messages pile up and patients are left waiting for replies.",
      "Patients forget their visits and slots go empty.",
    ],
    after: [
      "Patients book their own appointment online in under a minute.",
      "WhatsApp confirms the booking instantly and reminds them before the visit.",
      "Every patient inquiry is saved in one simple dashboard.",
      "Fewer no-shows and a calmer front desk every day.",
    ],
    stepPreviews: [
      "A patient finds your clinic on Google and opens your website on their phone.",
      "They pick a doctor and time—no phone call needed.",
      "They instantly receive a WhatsApp message with the date, time, and location.",
      "Your staff sees the new patient and booking details in the dashboard.",
      "A reminder goes out the day before, and staff can follow up with one tap.",
    ],
    demo: {
      group1Label: "Pick service",
      group1Options: ["Dental Checkup", "Skin Consultation"],
      group2Label: "Pick time",
      group2Options: ["4:00 PM", "5:30 PM"],
      actionLabel: "Confirm Appointment",
      confirmationText: (s, t) =>
        `Assalam-o-Alaikum! Your ${s} is confirmed for ${t} today. Clinic location pin is attached.`,
    },
  },
  "online-quran-academies": {
    label: "Quran Education",
    image: "/images/industries/online-quran-academies.webp",
    headline: "Bring In More International Students for Your Quran Academy",
    subheadline:
      "Parents in the UK, US, and Canada book a free trial in their own time zone, get instant WhatsApp replies, and you track every student easily.",
    before: [
      "Parent messages arrive at night due to time zones and go unanswered.",
      "Trial classes are booked manually and some are forgotten.",
      "Fee reminders are sent one by one on WhatsApp.",
      "Parents don't fully trust a basic website or a social page alone.",
    ],
    after: [
      "Parents book a free trial class anytime, in their own time zone.",
      "An instant WhatsApp reply confirms the class time automatically.",
      "Each student is assigned a tutor and tracked in one CRM.",
      "Monthly fee and attendance reminders go out automatically.",
    ],
    stepPreviews: [
      "A parent in London searches for an online Quran teacher and finds your academy.",
      "They fill a short free-trial form and choose a time that suits them.",
      "WhatsApp instantly sends the class time converted to their local time zone.",
      "The student is added to your CRM and assigned to an available tutor.",
      "Monthly fee and attendance reminders are sent automatically every month.",
    ],
    demo: {
      group1Label: "Pick timezone",
      group1Options: ["UK 5:00 PM", "USA 6:00 PM"],
      group2Label: "Pick level",
      group2Options: ["Nazra", "Hifz"],
      actionLabel: "Book Free Trial",
      confirmationText: (tz, lvl) =>
        `Assalam-o-Alaikum! Your free ${lvl} trial class is booked for ${tz}. Teacher link is ready.`,
    },
  },
  "schools-institutes": {
    label: "Schools & Institutes",
    image: "/images/industries/schools-institutes.webp",
    headline: "Never Lose an Admission Inquiry Again",
    subheadline:
      "Parents apply online, your counselors follow up on time, and every admission is tracked from first call to confirmed seat.",
    before: [
      "Inquiries come from calls, walk-ins, WhatsApp, and Facebook—all in different places.",
      "Counselors forget to call parents back during busy admission season.",
      "Nobody knows how many inquiries actually became admissions.",
      "Parents keep calling to ask the same questions about fees and programs.",
    ],
    after: [
      "Parents see programs and fees online and apply in minutes.",
      "Every inquiry lands in one list with its status clearly marked.",
      "Counselors get reminders so no parent is left without a call.",
      "Simple reports show how many inquiries became admissions.",
    ],
    stepPreviews: [
      "A parent browses your programs and fee details on your website.",
      "They submit an admission inquiry form from their phone.",
      "The inquiry appears in your admissions list with the parent's details.",
      "A counselor gets a reminder and calls or messages the parent.",
      "The admission status is updated, so the whole team knows what's next.",
    ],
    demo: {
      group1Label: "Pick class",
      group1Options: ["Primary", "Matric / O-Level"],
      group2Label: "Pick action",
      group2Options: ["Admission Info", "Campus Visit"],
      actionLabel: "Submit Inquiry",
      confirmationText: (cls, act) =>
        `Thank you! Your ${act} request for ${cls} is received. Our admissions counselor will call shortly.`,
    },
  },
  "restaurants-cafes": {
    label: "Restaurants & Cafes",
    image: "/images/industries/restaurants-cafes.webp",
    headline: "Take More Orders and Bring Customers Back Again",
    subheadline:
      "Customers browse your menu, order straight on WhatsApp, and get your latest offers—while your staff handles every order without confusion.",
    before: [
      "Phone lines are busy at peak hours and orders are missed.",
      "Customers ask for the menu again and again on WhatsApp.",
      "Order details get mixed up between staff members.",
      "There is no easy way to send offers to past customers.",
    ],
    after: [
      "Customers open a clean digital menu and order in a few taps.",
      "Every order arrives on WhatsApp with clear item details.",
      "Staff confirm orders quickly without back-and-forth.",
      "Past customers receive offers that bring them back.",
    ],
    stepPreviews: [
      "A customer scans your QR code or opens your menu link.",
      "They choose items and the order is sent to your WhatsApp.",
      "Staff confirm the order, address, and delivery time in one reply.",
      "The customer's number is saved so you can reach them again.",
      "A weekend deal is sent to past customers and orders come back in.",
    ],
    demo: {
      group1Label: "Tap item",
      group1Options: ["Chicken Karahi", "Zinger Meal"],
      group2Label: "Pick table",
      group2Options: ["Table #4", "Takeaway"],
      actionLabel: "Send QR Order",
      confirmationText: (item, tbl) =>
        `Order received! ${item} for ${tbl} is sent to the kitchen and will be ready shortly.`,
    },
  },
  "real-estate": {
    label: "Real Estate",
    image: "/images/industries/real-estate.webp",
    headline: "Find Serious Property Buyers Faster",
    subheadline:
      "Buyers share their budget and needs upfront, get an instant WhatsApp reply, and your agents always know which lead to call first.",
    before: [
      "Dozens of \"Price?\" messages with no idea who is serious.",
      "Leads from ads and portals are forgotten after the first call.",
      "Agents keep buyer details in personal phones and notebooks.",
      "Good buyers go to competitors who replied faster.",
    ],
    after: [
      "Lead forms collect budget, location, and property type upfront.",
      "Buyers receive an instant WhatsApp reply with project details.",
      "Every lead is tracked in one pipeline with a clear status.",
      "Agents follow up with the most serious buyers first.",
    ],
    stepPreviews: [
      "A buyer sees your property ad and opens the project page.",
      "A short form asks for their budget, city, and property type.",
      "WhatsApp sends them the project brochure and pricing instantly.",
      "The lead is added to your pipeline and marked by priority.",
      "Your agent gets a reminder and calls the buyer at the right time.",
    ],
    demo: {
      group1Label: "Pick property",
      group1Options: ["5 Marla House", "10 Marla Plot"],
      group2Label: "Pick visit",
      group2Options: ["Tomorrow 3 PM", "Saturday 11 AM"],
      actionLabel: "Book Site Visit",
      confirmationText: (prop, vis) =>
        `Site visit confirmed for ${prop} on ${vis}. Project brochure & location pin sent!`,
    },
  },
  "ecommerce-stores": {
    label: "Ecommerce Stores",
    image: "/images/industries/ecommerce-stores.webp",
    headline: "Sell Online From Your Own Professional Store",
    subheadline:
      "Customers browse your products, order easily, and receive automatic updates—so you build trust beyond social media and track every sale.",
    before: [
      "Selling only through Instagram and Facebook DMs.",
      "Customers keep asking \"Price?\" and \"Available?\" for every product.",
      "Orders are tracked in chats and notebooks, and some get missed.",
      "No way to bring past customers back for another purchase.",
    ],
    after: [
      "A fast, branded store shows all products, prices, and stock.",
      "Customers order through checkout or WhatsApp in a few taps.",
      "Automatic order updates keep customers informed and confident.",
      "Follow-up messages bring repeat orders and reviews.",
    ],
    stepPreviews: [
      "A customer finds your product on Google or Instagram and opens your store.",
      "They place an order through checkout or a WhatsApp order button.",
      "They instantly receive an order confirmation message.",
      "The order and customer details are saved for tracking and delivery.",
      "After delivery, a thank-you and review request goes out automatically.",
    ],
    demo: {
      group1Label: "Pick item",
      group1Options: ["Kurti Set • Rs. 3,400", "Leather Bag • Rs. 4,200"],
      group2Label: "Payment",
      group2Options: ["Cash on Delivery"],
      actionLabel: "Place Order",
      confirmationText: (item, pay) =>
        `Order confirmed! ${item} (${pay}) is booked and will dispatch within 24 hours.`,
    },
  },
};

export function getIndustryStory(industry: Industry): IndustryStory {
  const story = stories[industry.slug];
  if (story) return story;

  // Fallback for industries without custom storyline content yet.
  return {
    label: industry.title,
    headline: industry.seoTitle.replace(" | Karobar Jadeed", ""),
    subheadline: industry.detail,
    before: [industry.problem],
    after: [industry.solution],
    stepPreviews: industry.exampleWorkflow.map(
      () => "This step runs automatically through your connected website, WhatsApp, and dashboard.",
    ),
    demo: {
      group1Label: "Pick inquiry",
      group1Options: ["Request Pricing", "Book Consultation"],
      group2Label: "Pick timing",
      group2Options: ["Today", "Tomorrow"],
      actionLabel: "Confirm Request",
      confirmationText: (opt1, opt2) =>
        `Assalam-o-Alaikum! Your ${opt1} request for ${opt2} is received. Our team will message you shortly.`,
    },
  };
}
