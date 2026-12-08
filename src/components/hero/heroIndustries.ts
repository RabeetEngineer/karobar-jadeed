export type IndustryId = "all" | "healthcare" | "restaurants" | "retail" | "education";

export type IndustryOption = {
  id: IndustryId;
  label: string;
  whatsappText: string;
  website: {
    domain: string;
    brand: string;
    badge: string;
    headline: string;
    subtext: string;
    cardTitle: string;
    slots: string[];
    confirmedNote: string;
  };
  whatsappDemo: {
    customerName: string;
    customerPhone: string;
    customerMsg: string;
    aiReply: string;
    crmService: string;
    crmStage: string;
  };
  seoDemo: {
    searchQuery: string;
    businessName: string;
    category: string;
    location: string;
    ratingText: string;
  };
};

export const industryOptions: IndustryOption[] = [
  {
    id: "all",
    label: "All Businesses & Services",
    whatsappText:
      "Assalam-o-Alaikum, I want to grow my business with a website, WhatsApp AI, software, or Google Maps SEO from Karobar Jadeed.",
    website: {
      domain: "alhamd-services.pk",
      brand: "Al-Hamd Business Solutions",
      badge: "Verified Service Provider",
      headline: "Book Your Service Online in 30 Seconds",
      subtext: "Fast mobile-first website with instant WhatsApp confirmation & lead capture.",
      cardTitle: "Quick Consultation Slot",
      slots: ["Today 4:00 PM", "Today 6:30 PM", "Tomorrow 11:00 AM"],
      confirmedNote: "Slot confirmed! WhatsApp reminder sent to customer.",
    },
    whatsappDemo: {
      customerName: "Usman Tariq",
      customerPhone: "+92 300 4128901",
      customerMsg: "Assalam-o-Alaikum, what are your charges for a business website & automation?",
      aiReply:
        "Wa-Alaikum-Assalam Usman! Packages start from Rs. 35,000 with mobile-ready design & WhatsApp integration. Would you like a free 15-min audit today?",
      crmService: "Website + Automation",
      crmStage: "Qualified Lead",
    },
    seoDemo: {
      searchQuery: "best business software & website company near me",
      businessName: "Karobar Jadeed Client Partner",
      category: "Business Services • Open until 9:00 PM",
      location: "Gulberg III, Lahore",
      ratingText: "4.9 Rating (184 Google Reviews)",
    },
  },
  {
    id: "healthcare",
    label: "Healthcare & Dental Clinics",
    whatsappText:
      "Assalam-o-Alaikum, I run a Healthcare / Dental Clinic and want a patient booking website, WhatsApp AI, or Google Maps ranking.",
    website: {
      domain: "noor-dentalclinic.pk",
      brand: "Noor Dental & Implant Care",
      badge: "PMC Registered Clinic",
      headline: "Pain-Free Dental Care & Online Token Booking",
      subtext: "Patients book appointments online and receive instant WhatsApp reminders.",
      cardTitle: "Book Dentist Appointment",
      slots: ["Today 5:00 PM", "Today 7:15 PM", "Tomorrow 12:00 PM"],
      confirmedNote: "Token #14 booked! Patient added to clinic reminder list.",
    },
    whatsappDemo: {
      customerName: "Ayesha Kamran",
      customerPhone: "+92 321 8845120",
      customerMsg: "Hi, is Dr. Saad available today evening for dental scaling? What is the fee?",
      aiReply:
        "Hello Ayesha! Dr. Saad is available today from 5:00 PM to 9:00 PM. Scaling & polishing is Rs. 4,500. Shall I reserve the 6:00 PM slot for you?",
      crmService: "Dental Appointment",
      crmStage: "Slot Requested",
    },
    seoDemo: {
      searchQuery: "best dental clinic in lahore",
      businessName: "Noor Dental & Implant Care",
      category: "Dental Clinic • Open now",
      location: "DHA Phase 5, Lahore",
      ratingText: "4.9 Rating (310 Google Reviews)",
    },
  },
  {
    id: "restaurants",
    label: "Restaurants & Cafes",
    whatsappText:
      "Assalam-o-Alaikum, I run a Restaurant / Cafe and want an online menu website, WhatsApp order bot, or Google Maps ranking.",
    website: {
      domain: "zayqa-kitchen.pk",
      brand: "Zayqa Charcoal & Grill",
      badge: "Direct Table & Delivery",
      headline: "Order Fresh Grill & Reserve Family Tables",
      subtext: "Zero commission direct orders straight to your kitchen & WhatsApp.",
      cardTitle: "Reserve a Table / Order Slot",
      slots: ["Tonight 8:00 PM", "Tonight 9:30 PM", "Tomorrow 1:30 PM"],
      confirmedNote: "Table for 4 reserved! Kitchen & WhatsApp notified.",
    },
    whatsappDemo: {
      customerName: "Bilal Ahmed",
      customerPhone: "+92 333 9102345",
      customerMsg: "Salam! Can I see your family platter menu and book a table for 6 tonight?",
      aiReply:
        "Wa-Alaikum-Assalam Bilal! Our BBQ Family Platter is Rs. 4,800 (serves 5–6). Tables are open at 8:00 PM & 9:30 PM. Reply with your preferred time!",
      crmService: "Table Reservation",
      crmStage: "Hot Inquiry",
    },
    seoDemo: {
      searchQuery: "best family bbq restaurant near me",
      businessName: "Zayqa Charcoal & Grill",
      category: "Family Restaurant • Dine-in & Delivery",
      location: "Clifton Block 4, Karachi",
      ratingText: "4.8 Rating (520 Google Reviews)",
    },
  },
  {
    id: "retail",
    label: "Retail Shops, Pharmacies & Wholesale",
    whatsappText:
      "Assalam-o-Alaikum, I run a Retail Shop / Pharmacy / Wholesale business and need billing software, WhatsApp order replies, or a website.",
    website: {
      domain: "madina-mart.pk",
      brand: "Madina Super Mart & Pharmacy",
      badge: "Same-Day Local Delivery",
      headline: "Order Groceries & Medicines via Web or WhatsApp",
      subtext: "Live stock sync with your shop counter billing and fast neighborhood delivery.",
      cardTitle: "Schedule Express Delivery",
      slots: ["Within 1 Hour", "Today 5:00 PM", "Tomorrow Morning"],
      confirmedNote: "Delivery slot locked! Order synced to shop counter.",
    },
    whatsappDemo: {
      customerName: "Haji Rizwan",
      customerPhone: "+92 345 6712390",
      customerMsg: "Bhai, do you have 10 cartons of cooking oil in wholesale stock? Rate please.",
      aiReply:
        "Assalam-o-Alaikum Rizwan sb! Yes, 10+ cartons are in stock at wholesale rate. Our dispatch team can deliver today. Shall I send the invoice?",
      crmService: "Wholesale Order",
      crmStage: "Invoice Ready",
    },
    seoDemo: {
      searchQuery: "24 hour pharmacy and super mart near me",
      businessName: "Madina Super Mart & Pharmacy",
      category: "Pharmacy & Mart • Open 24 Hours",
      location: "F-10 Markaz, Islamabad",
      ratingText: "4.9 Rating (245 Google Reviews)",
    },
  },
  {
    id: "education",
    label: "Schools & Online Quran Academies",
    whatsappText:
      "Assalam-o-Alaikum, I run a School / Online Quran Academy and want an admission website, WhatsApp AI, or global student leads.",
    website: {
      domain: "alhuda-academy.com",
      brand: "Al-Huda Online Quran Academy",
      badge: "UK • USA • Canada • PK",
      headline: "One-on-One Tajweed & Hifz Classes Worldwide",
      subtext: "Parents in UK, USA & Pakistan book free trial classes in their local time zone.",
      cardTitle: "Book Free 3-Day Trial Class",
      slots: ["Today 6:00 PM GMT", "Tomorrow 4:00 PM EST", "Sat 10:00 AM PKT"],
      confirmedNote: "Trial class booked! Teacher & parent notified on WhatsApp.",
    },
    whatsappDemo: {
      customerName: "Sister Fatima (UK)",
      customerPhone: "+44 7700 900412",
      customerMsg: "Assalam-o-Alaikum, I want to enroll my 2 kids for weekend Tajweed classes.",
      aiReply:
        "Wa-Alaikum-Assalam Sister Fatima! We have certified female & male tutors for UK time zones. Would you like a free 3-day trial this Saturday?",
      crmService: "2 Kids Trial Class",
      crmStage: "Trial Scheduled",
    },
    seoDemo: {
      searchQuery: "best online quran academy with tajweed",
      businessName: "Al-Huda Online Quran Academy",
      category: "Online Academy • 1-on-1 Classes",
      location: "Serving UK, USA, Canada & Pakistan",
      ratingText: "5.0 Rating (198 Parent Reviews)",
    },
  },
];
