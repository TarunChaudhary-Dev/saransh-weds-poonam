/**
 * ============================================================
 *  WEDDING INVITATION CONFIGURATION
 *  Edit ONLY this file to customize the entire invitation for
 *  any client wedding (names, date, parents, events, venue,
 *  WhatsApp RSVP number, and music file).
 * ============================================================
 */
window.INVITATION_CONFIG = {
  // Couple Details — Groom: Saransh, Bride: Poonam
  // (Displayed as "Saransh & Poonam" on cover & hero)
  bride: {
    firstName: "Saransh",
    lastName: "",
    relation: "With blessings from",
    parentsLine1: "The Groom's",
    parentsLine2: "Family"
  },
  groom: {
    firstName: "Poonam",
    lastName: "",
    relation: "With blessings from",
    parentsLine1: "The Bride's",
    parentsLine2: "Family"
  },
  monogram: "S & P",

  // Blessings & Cover Copy
  coverBlessing: "शुभ विवाह",
  heroBlessing: "॥ श्री गणेशाय नमः ॥",
  pullPrompt: "Pull the pearl",
  skipLabel: "Skip opening",

  // Wedding Date & Location (Calendar grid auto-updates from weddingDate!)
  weddingDate: "2030-04-14",        // Format: YYYY-MM-DD
  weddingDateDisplay: "14 April 2030",
  weddingDayLabel: "Sunday 14 April",
  city: "Mussoorie",
  weddingTimeStart: "16:30",        // 24h local time for .ics export
  weddingTimeEnd: "22:30",

  // Invitation Letter Copy
  invitationSalutation: "Dear family and friends,",
  invitationMessage:
    "Come spend a weekend in the hills with us. We'd love your blessings as we take our seven steps together.",
  closingLine: "With love,",
  closingSignature: "Both our families",

  // Celebrations / Events Timeline
  // (Reel cuts off at the top crest of "The celebrations"; customize freely below)
  celebrationsIntro: "Two days of colour, music & blessings in the misty hills of Mussoorie.",
  events: [
    {
      id: "mehendi",
      title: "Mehendi & Lunch",
      day: "Saturday, 13 April 2030",
      time: "12:00 PM onwards",
      venue: "The Wisteria Lawn",
      attire: "Pastel Florals & Kurta Sets",
      description: "Sunlit garden lunch, folk melodies, fresh jasmine garlands, and bridal henna.",
      startISO: "2030-04-13T12:00:00",
      endISO: "2030-04-13T16:30:00",
      icon: "leaf"
    },
    {
      id: "sangeet",
      title: "Sangeet & Cocktail",
      day: "Saturday, 13 April 2030",
      time: "7:30 PM onwards",
      venue: "The Glasshouse Terrace",
      attire: "Indo-Western Shimmer & Jewel Tones",
      description: "An evening of dance performances, champagne toasts, and dancing under fairy lights.",
      startISO: "2030-04-13T19:30:00",
      endISO: "2030-04-14T00:00:00",
      icon: "sparkle"
    },
    {
      id: "haldi",
      title: "Haldi Morning",
      day: "Sunday, 14 April 2030",
      time: "9:30 AM onwards",
      venue: "The Courtyard Gardens",
      attire: "Marigold Yellow, Peach & Ivory",
      description: "Turmeric blessings, marigold showers, and morning chai with the hills in view.",
      startISO: "2030-04-14T09:30:00",
      endISO: "2030-04-14T12:00:00",
      icon: "sun"
    },
    {
      id: "wedding",
      title: "Baraat & Pheras",
      day: "Sunday, 14 April 2030",
      time: "4:30 PM · Muhurat 5:30 PM",
      venue: "The Floral Mandap",
      attire: "Traditional Silks in Lavender, Blush & Gold",
      description: "Procession at dusk followed by the seven sacred vows beneath the hanging wisteria dome.",
      startISO: "2030-04-14T16:30:00",
      endISO: "2030-04-14T19:30:00",
      icon: "mandap"
    },
    {
      id: "reception",
      title: "Reception Dinner",
      day: "Sunday, 14 April 2030",
      time: "8:00 PM onwards",
      venue: "The Grand Ballroom",
      attire: "Evening Formal & Regal Pastels",
      description: "Celebrate our first evening together over a curated feast, live strings, and warm toasts.",
      startISO: "2030-04-14T20:00:00",
      endISO: "2030-04-14T23:30:00",
      icon: "goblet"
    }
  ],

  // Venue & Travel
  venue: {
    name: "The Savoy Heritage Estate",
    address: "Library Bazaar, Gandhi Chowk, Mussoorie, Uttarakhand 248179",
    mapUrl: "https://maps.google.com/?q=The+Savoy+Mussoorie",
    airportNote: "Dehradun Airport (DED) — approx. 1 hr 45 min scenic drive",
    stationNote: "Dehradun Railway Station — approx. 1 hr 15 min drive",
    stayNote: "Guest suites have been reserved on-site for 13–15 April 2030."
  },

  // Suggested Color Palette / Dress Code Swatches
  dressPalette: [
    { name: "Dusty Lilac", hex: "#C8A6D4" },
    { name: "Blush Rose", hex: "#E6B8C6" },
    { name: "Champagne", hex: "#DCC3A1" },
    { name: "Soft Ivory", hex: "#F5ECE6" },
    { name: "Royal Plum", hex: "#6F3A60" }
  ],

  // RSVP Configuration
  rsvpDeadline: "15 March 2030",
  // Replace with client's WhatsApp number with country code, digits only (e.g. "919876543210")
  whatsappNumber: "919876543210",
  hostContactLabel: "Both Families",

  // Music Configuration
  // Drop your client's licensed MP3 file at assets/music.mp3 and set musicSrc: "assets/music.mp3"
  // Leave empty ("") to use the built-in soft ambient santoor-harp melody (zero missing-file errors).
  musicSrc: "",
  musicTitle: "Wedding Instrumental",

  // Footer
  hashtags: "#SaranshWedsPoonam",
  timezone: "Asia/Kolkata"
};
