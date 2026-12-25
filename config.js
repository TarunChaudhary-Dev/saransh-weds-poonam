/**
 * ============================================================
 *  WEDDING INVITATION CONFIGURATION
 *  Vintage Royal Dark Green & Antique Gold Edition
 *  Edit ONLY this file to customize names, date, parents,
 *  events, and venue for the client.
 * ============================================================
 */
window.INVITATION_CONFIG = {
  // Couple Details — Groom: Saransh, Bride: Poonam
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
  weddingTimeStart: "16:30",
  weddingTimeEnd: "22:30",

  // Invitation Letter Copy
  invitationSalutation: "Dear family and friends,",
  invitationMessage:
    "Come spend a royal weekend in the hills with us. We'd love your blessings as we take our seven steps together.",
  closingLine: "With love,",
  closingSignature: "Both our families",

  // Celebrations / Events Timeline (placeholders — edit once client shares real schedule)
  celebrationsIntro: "Two days of heritage, blessings & timeless celebration in the misty hills.",
  events: [
    {
      id: "mehendi",
      title: "Mehendi & Lunch",
      day: "Saturday, 13 April 2030",
      time: "12:00 PM onwards",
      venue: "The Wisteria Lawn",
      attire: "Emerald Silks & Floral Sets",
      description: "Sunlit heritage garden lunch, folk melodies, jasmine garlands, and bridal henna.",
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
      attire: "Vintage Gold & Velvet Eveningwear",
      description: "An evening of royal dance performances, warm toasts, and lanterns under the stars.",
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
      attire: "Marigold, Ivory & Antique Gold",
      description: "Turmeric blessings, marigold showers, and morning chai overlooking the valley.",
      startISO: "2030-04-14T09:30:00",
      endISO: "2030-04-14T12:00:00",
      icon: "sun"
    },
    {
      id: "wedding",
      title: "Baraat & Pheras",
      day: "Sunday, 14 April 2030",
      time: "4:30 PM · Muhurat 5:30 PM",
      venue: "The Royal Garden Mandap",
      attire: "Traditional Heritage Attire",
      description: "Grand royal procession at dusk followed by the seven sacred vows beneath candlelit arches.",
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
      attire: "Regal Formal & Heirlooms",
      description: "Celebrate our first evening together over a curated royal feast and live strings.",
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

  // Footer
  hashtags: "#SaranshWedsPoonam",
  timezone: "Asia/Kolkata"
};
