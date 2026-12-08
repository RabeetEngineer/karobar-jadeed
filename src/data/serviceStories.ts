import type { Service } from "@/data/services";

export type ServiceDemo = {
  actionLabel: string;
  dashboardSummary: (opt1: string, opt2: string) => string;
  group1Label: string;
  group1Options: string[];
  group2Label: string;
  group2Options: string[];
  previewBody: (opt1: string, opt2: string) => string;
  previewHeader: string;
  statusBadge: string;
};

export type ServiceStory = {
  after: string[];
  before: string[];
  category: string;
  demo: ServiceDemo;
  headline: string;
  image: string;
  imageFit: "cover" | "contain";
  stepPreviews: string[];
  subheadline: string;
};

export const standardBuildSteps = [
  "Understand Your Work",
  "Simple Design",
  "Build & Connect",
  "Team Testing",
  "Launch & Support",
];

const stories: Record<string, ServiceStory> = {
  "website-development": {
    category: "Websites & Web Apps",
    image: "/images/services/websites-web-apps-3d.webp",
    imageFit: "cover",
    headline: "A Fast Website That Turns Visitors Into Customers",
    subheadline:
      "Show what you offer clearly, load fast on every phone, and send inquiries straight to your WhatsApp or booking calendar.",
    before: [
      "Customers search your business on Google and find nothing or an outdated page.",
      "People keep asking the same basic questions about prices, timings, and location.",
      "Slow pages make mobile visitors leave before they even contact you.",
      "Leads from forms or social pages are scattered and hard to track.",
    ],
    after: [
      "A clean, mobile-fast website that explains your services in seconds.",
      "One-tap WhatsApp and booking buttons right where customers look.",
      "Structured pages built to show up when local customers search on Google.",
      "Every inquiry saved cleanly so your team never misses a lead.",
    ],
    demo: {
      group1Label: "Pick page goal",
      group1Options: ["Get WhatsApp Leads", "Online Bookings"],
      group2Label: "Pick business type",
      group2Options: ["Local Service", "Clinic / Office"],
      actionLabel: "Preview Live Flow",
      previewHeader: "Customer Website Action",
      statusBadge: "0.8s Load • Mobile Ready ✓",
      previewBody: (goal, biz) =>
        `A ${biz} visitor opens your site, taps "${goal}", and their inquiry arrives in seconds—no confusion.`,
      dashboardSummary: (goal, biz) => `${biz} • ${goal} Connected ✓ • Ready for Google`,
    },
    stepPreviews: [
      "We learn what your customers ask most and what action you want them to take.",
      "We map clean pages and clear buttons so visitors never feel lost.",
      "We build your fast website and connect WhatsApp, forms, and Google tracking.",
      "We test every button and form on mobile and desktop before launch.",
      "Your website goes live with ongoing support whenever you want updates.",
    ],
  },
  "custom-software-development": {
    category: "Custom Software",
    image: "/images/services/custom-software-crm-3d.webp",
    imageFit: "cover",
    headline: "Your Entire Business Organized on One Simple Screen",
    subheadline:
      "Replace messy registers, scattered spreadsheets, and manual follow-ups with software built around how your team actually works.",
    before: [
      "Customer records, bills, and tasks are split across notebooks, Excel, and WhatsApp.",
      "Staff waste hours searching for old files or re-entering the same data.",
      "You cannot see daily cash, pending work, or team progress at a glance.",
      "Generic tools force you to change how your business operates.",
    ],
    after: [
      "One clean dashboard holding customers, bills, approvals, and daily reports.",
      "Staff enter details once and the whole team sees live updates.",
      "Clear daily summaries so you always know what is done and what is pending.",
      "Software shaped around your exact workflow—easy for any staff member to use.",
    ],
    demo: {
      group1Label: "Pick what to organize",
      group1Options: ["Customer Files", "Bills & Accounts"],
      group2Label: "Pick team view",
      group2Options: ["Owner Summary", "Staff Desk"],
      actionLabel: "See It Organized",
      previewHeader: "Organized System View",
      statusBadge: "Zero Paperwork ✓ • Full Control",
      previewBody: (item, view) =>
        `All ${item.toLowerCase()} are sorted automatically and visible in your ${view}—no registers or digging through chats.`,
      dashboardSummary: (item, view) => `${item} • ${view} Active ✓ • Daily Report Ready`,
    },
    stepPreviews: [
      "We sit with your team to see how registers, sheets, and approvals work today.",
      "We design simple screens your staff can understand on day one.",
      "We build your custom modules, roles, and automated daily reports.",
      "Your team tests real daily entries with us to catch any rough edges.",
      "We launch smoothly, train your staff, and stay available as you grow.",
    ],
  },
  "ai-chatbot-development": {
    category: "Instant Customer Replies",
    image: "/images/services/whatsapp-ai-automation-3d.webp",
    imageFit: "cover",
    headline: "Answer Customer Questions Automatically—Day or Night",
    subheadline:
      "Reply to common questions in seconds, collect the customer's name and requirement, and hand hot leads straight to your team.",
    before: [
      "Customers message at night or during rush hours and wait hours for a reply.",
      "Staff type the exact same price, timing, and location answers 50 times a day.",
      "Inquiries stop after one message because nobody asked for their details.",
      "Good leads slip away to competitors who replied first.",
    ],
    after: [
      "Friendly, instant replies 24/7 trained on your actual business details.",
      "Collects name, phone, and what the customer needs automatically.",
      "Escalates important or ready-to-buy conversations straight to your staff.",
      "Every chat summary is saved neatly so your team follows up with context.",
    ],
    demo: {
      group1Label: "Pick customer question",
      group1Options: ["Ask Pricing", "Book Visit / Call"],
      group2Label: "Pick channel",
      group2Options: ["WhatsApp", "Website Chat"],
      actionLabel: "Test Instant Reply",
      previewHeader: "Auto-Reply Sent in 3s",
      statusBadge: "24/7 Active ✓ • Lead Captured",
      previewBody: (q, ch) =>
        `Customer taps "${q}" on ${ch}, gets an instant clear answer, and leaves their name & number automatically.`,
      dashboardSummary: (q, ch) => `${ch} • ${q} Handled ✓ • Sent to Team`,
    },
    stepPreviews: [
      "We collect the top 20 questions your customers ask every day.",
      "We write clear, polite reply flows that sound like your business.",
      "We connect the assistant to your website or WhatsApp and lead list.",
      "We test real customer questions to make sure answers are accurate.",
      "We launch it live and refine replies based on real conversations.",
    ],
  },
  "ai-automation": {
    category: "Workflow Automation",
    image: "/images/services/whatsapp-ai-automation-3d.webp",
    imageFit: "cover",
    headline: "Save Hours Every Day by Automating Repetitive Work",
    subheadline:
      "Connect your forms, WhatsApp messages, reminders, and daily reports so routine follow-ups happen automatically.",
    before: [
      "Staff copy-paste leads from website forms into sheets and WhatsApp by hand.",
      "Follow-up reminders are forgotten when the day gets busy.",
      "Managers spend evenings building manual daily status updates.",
      "Small human errors cause missed callbacks and unhappy customers.",
    ],
    after: [
      "New leads automatically trigger instant WhatsApp replies and team alerts.",
      "Follow-up reminders and appointment nudges go out on schedule.",
      "Daily and weekly summaries arrive cleanly without manual effort.",
      "Your team focuses on serving customers instead of copying data.",
    ],
    demo: {
      group1Label: "Pick task to automate",
      group1Options: ["Lead Follow-Ups", "Daily Reports"],
      group2Label: "Pick trigger",
      group2Options: ["New Form Lead", "Every Evening 8 PM"],
      actionLabel: "Run Automation",
      previewHeader: "Automated Action Complete",
      statusBadge: "Zero Manual Copy-Paste ✓",
      previewBody: (task, trig) =>
        `When "${trig}" happens, ${task.toLowerCase()} run automatically and notify your team on WhatsApp.`,
      dashboardSummary: (task, trig) => `${task} • Trigger: ${trig} ✓ • Running`,
    },
    stepPreviews: [
      "We spot the repetitive copy-paste and follow-up tasks slowing your team down.",
      "We map a simple step-by-step flow from trigger to final action.",
      "We connect your forms, WhatsApp, CRM, and reporting tools cleanly.",
      "We run test leads through the flow to verify timing and accuracy.",
      "We launch the automation and monitor it so everything keeps running smoothly.",
    ],
  },
  "whatsapp-automation": {
    category: "WhatsApp Automation",
    image: "/images/services/whatsapp-ai-automation-3d.webp",
    imageFit: "cover",
    headline: "Never Miss a WhatsApp Customer Inquiry—Day or Night",
    subheadline:
      "Reply in 3 seconds, confirm bookings or orders automatically, send reminders, and keep every customer contact organized.",
    before: [
      "Unread WhatsApp chats pile up while your staff are busy with customers.",
      "Customers message after closing time and move on before morning.",
      "No-shows happen because nobody had time to send reminder messages.",
      "Important customer numbers stay buried in personal phones.",
    ],
    after: [
      "Every customer receives a clear, instant response in under 3 seconds.",
      "Appointments, trial classes, and orders confirm automatically.",
      "Scheduled reminders reduce no-shows and bring repeat business.",
      "Every inquiry is saved cleanly in your business system.",
    ],
    demo: {
      group1Label: "Pick customer message",
      group1Options: ["Book Appointment", "Check Order / Price"],
      group2Label: "Pick reply speed",
      group2Options: ["Instant (3s)", "With Reminder"],
      actionLabel: "Send Auto-Reply",
      previewHeader: "Customer's WhatsApp Message",
      statusBadge: "Auto-Reply in 3s ✓ • Saved",
      previewBody: (msg, spd) =>
        `Customer asks to "${msg}" and gets a formatted confirmation (${spd}) while details save to your dashboard.`,
      dashboardSummary: (msg, spd) => `${msg} • ${spd} ✓ • No Missed Chat`,
    },
    stepPreviews: [
      "We review how customers message you on WhatsApp today.",
      "We design short, natural WhatsApp menus and confirmation messages.",
      "We connect your website buttons, forms, and CRM to WhatsApp.",
      "We test every reply, reminder, and staff handoff end-to-end.",
      "We go live and help your team manage conversations effortlessly.",
    ],
  },
  "crm-lead-management": {
    category: "CRM & Lead Management",
    image: "/images/services/custom-software-crm-3d.webp",
    imageFit: "cover",
    headline: "Track Every Lead & Follow-Up From First Message to Sale",
    subheadline:
      "Keep all customer inquiries, call notes, follow-up dates, and deal stages in one clean screen so no sale slips away.",
    before: [
      "Leads arrive from calls, WhatsApp, and ads with no central list.",
      "Sales staff forget who was called yesterday and who needs a follow-up.",
      "Owners have no clear view of how many inquiries actually closed.",
      "When a staff member leaves, customer history leaves with them.",
    ],
    after: [
      "Every inquiry lands automatically in one organized pipeline.",
      "Clear stages (New, Contacted, Quoted, Won) show what needs attention.",
      "Automatic follow-up reminders keep your team calling on time.",
      "Full customer history stays safely inside your business system.",
    ],
    demo: {
      group1Label: "Pick pipeline stage",
      group1Options: ["New Inquiry", "Follow-Up Due"],
      group2Label: "Pick action",
      group2Options: ["Assign to Staff", "Send Quote"],
      actionLabel: "Update Lead Status",
      previewHeader: "CRM Pipeline Updated",
      statusBadge: "Zero Lost Leads ✓ • Tracked",
      previewBody: (stage, act) =>
        `Lead moves smoothly from "${stage}" with "${act}" logged—complete with timestamp and reminder.`,
      dashboardSummary: (stage, act) => `${stage} -> ${act} ✓ • Pipeline Synced`,
    },
    stepPreviews: [
      "We list all the places your leads come from (website, WhatsApp, calls, ads).",
      "We set up simple pipeline stages that match how you sell.",
      "We connect lead capture forms and WhatsApp directly into your CRM.",
      "Your sales team tests adding notes, reminders, and updating statuses.",
      "We launch with a quick training session so everyone uses it daily.",
    ],
  },
  "saas-development": {
    category: "SaaS & Product Platforms",
    image: "/images/services/custom-software-crm-3d.webp",
    imageFit: "cover",
    headline: "Turn Your Software Idea Into a Ready-to-Launch Product",
    subheadline:
      "We plan, design, and build clean multi-user web platforms with logins, dashboards, subscriptions, and room to grow.",
    before: [
      "A strong product idea stuck in notes with no clear first version.",
      "Overcomplicated tech plans that delay launch for months.",
      "Spreadsheets or manual workarounds that cannot scale to paying users.",
      "No clear admin panel to manage customers, plans, and usage.",
    ],
    after: [
      "A focused, fast MVP ready for real users and early revenue.",
      "Clean user accounts, role permissions, and intuitive dashboards.",
      "Admin tools to manage subscribers, activity, and support easily.",
      "A solid codebase built to add new features smoothly over time.",
    ],
    demo: {
      group1Label: "Pick platform module",
      group1Options: ["User Dashboard", "Subscription Plans"],
      group2Label: "Pick user role",
      group2Options: ["Customer View", "Admin Panel"],
      actionLabel: "Preview Platform",
      previewHeader: "SaaS Workspace Ready",
      statusBadge: "MVP Ready ✓ • Role-Based Access",
      previewBody: (mod, role) =>
        `${mod} loads cleanly inside the ${role} with fast navigation and clear account controls.`,
      dashboardSummary: (mod, role) => `${mod} • ${role} Verified ✓ • Scalable`,
    },
    stepPreviews: [
      "We narrow your idea down to the essential features needed for launch.",
      "We design clean user flows, dashboards, and account screens.",
      "We build the frontend, backend, user roles, and billing structure.",
      "We test signups, permissions, and edge cases thoroughly.",
      "We launch your v1 product and support your next feature updates.",
    ],
  },
  "seo-google-business-profile": {
    category: "Local SEO & Google Maps",
    image: "/images/services/local-seo-maps-3d.webp",
    imageFit: "contain",
    headline: "Show Up #1 on Google Maps When Nearby Customers Search",
    subheadline:
      "Optimize your Google Business Profile, website pages, and trust signals so local customers find you, trust your reviews, and call.",
    before: [
      "Nearby customers search for your service and see competitors above you.",
      "Your Google Maps profile is incomplete, outdated, or missing services.",
      "Your website lacks clear local pages and Google-friendly structure.",
      "Great service offline, but low visibility and few calls from Google.",
    ],
    after: [
      "A complete, trustworthy Google Business Profile built for local searches.",
      "Clear service pages, headings, and schema that Google understands easily.",
      "Consistent business name, address, phone, and review-ready touchpoints.",
      "More calls, direction taps, and website visits from nearby buyers.",
    ],
    demo: {
      group1Label: "Pick customer search",
      group1Options: ["Clinic Near Me", "Best Shop Nearby"],
      group2Label: "Pick trust signal",
      group2Options: ["5.0★ Reviews", "Call / Map Pin"],
      actionLabel: "Check Map Visibility",
      previewHeader: "Google Map Pack Preview",
      statusBadge: "#1 Map Pack ✓ • Local Trust",
      previewBody: (search, sig) =>
        `When someone searches "${search}", your profile stands out with ${sig} and one-tap directions.`,
      dashboardSummary: (search, sig) => `"${search}" • ${sig} Active ✓ • Profile Synced`,
    },
    stepPreviews: [
      "We audit your current Google Business Profile, website, and local competitors.",
      "We map the exact search terms local customers use to find you.",
      "We optimize categories, service descriptions, metadata, and schema.",
      "We verify mobile speed, map links, and contact consistency.",
      "We hand over a clear review and posting checklist to keep growing.",
    ],
  },
  "ecommerce-development": {
    category: "Ecommerce Stores",
    image: "/images/services/websites-web-apps-3d.webp",
    imageFit: "cover",
    headline: "Sell Products Online With a Store Customers Trust",
    subheadline:
      "Present your catalog clearly, accept checkout or WhatsApp orders in seconds, and send automatic order updates.",
    before: [
      "Customers have to scroll social feeds and DM you just to ask prices.",
      "Orders get lost or mixed up inside busy Instagram and WhatsApp inboxes.",
      "No searchable product catalog on Google.",
      "Hard to track repeat buyers or send new-arrival offers.",
    ],
    after: [
      "A clean, branded online store with clear categories, prices, and photos.",
      "Easy checkout or one-tap WhatsApp ordering built for mobile shoppers.",
      "Automatic order confirmations and status updates for buyers.",
      "Organized customer and order records ready for repeat campaigns.",
    ],
    demo: {
      group1Label: "Pick sample product",
      group1Options: ["Kurti Set • Rs. 3,400", "Leather Bag • Rs. 4,200"],
      group2Label: "Pick checkout",
      group2Options: ["Cash on Delivery", "WhatsApp Order"],
      actionLabel: "Simulate Order",
      previewHeader: "Order Confirmed",
      statusBadge: "Instant Alert ✓ • Stock Updated",
      previewBody: (item, pay) =>
        `Customer orders ${item} via ${pay}, gets an instant confirmation, and your order list updates live.`,
      dashboardSummary: (item, pay) => `${item} • ${pay} ✓ • Ready to Ship`,
    },
    stepPreviews: [
      "We organize your product categories, pricing, and delivery rules.",
      "We design a fast, mobile-first store layout that builds buyer trust.",
      "We build the catalog, cart, checkout/WhatsApp flow, and SEO tags.",
      "We place test orders to check notifications, mobile UX, and speed.",
      "Your store launches ready for ads, Google search, and daily orders.",
    ],
  },
  "mobile-app-development": {
    category: "Mobile Apps",
    image: "/images/services/websites-web-apps-3d.webp",
    imageFit: "cover",
    headline: "Put Bookings, Orders & Team Tools Right in Their Pocket",
    subheadline:
      "Fast, mobile-first apps for your customers or field staff—connected directly to your dashboard and CRM.",
    before: [
      "Staff in the field cannot update records until they get back to a desk.",
      "Repeat customers have to search for your link every time they book.",
      "Mobile workflows feel slow or clunky in a standard browser.",
      "Updates and notifications fail to reach users in real time.",
    ],
    after: [
      "A clean mobile experience tailored for one-handed daily use.",
      "Customers book, reorder, or check status in just a couple of taps.",
      "Staff update jobs, visits, or deliveries live from anywhere.",
      "Synced directly with your central web dashboard and database.",
    ],
    demo: {
      group1Label: "Pick app type",
      group1Options: ["Customer Booking App", "Staff Field App"],
      group2Label: "Pick key action",
      group2Options: ["Instant Alert", "Live Status Sync"],
      actionLabel: "Preview App Action",
      previewHeader: "Mobile App Synced",
      statusBadge: "Live Sync ✓ • Mobile-First",
      previewBody: (app, act) =>
        `Inside the ${app}, tapping "${act}" updates your central dashboard in real time—even on the go.`,
      dashboardSummary: (app, act) => `${app} • ${act} ✓ • Connected`,
    },
    stepPreviews: [
      "We define the core screens your customers or staff actually need on mobile.",
      "We design clean, thumb-friendly screens with zero clutter.",
      "We build the mobile app and connect it to your backend API and CRM.",
      "We test performance, logins, and notifications on real phones.",
      "We support release and ongoing updates as your users grow.",
    ],
  },
};

export function getServiceStory(service: Service): ServiceStory {
  return stories[service.slug] ?? stories["custom-software-development"];
}
