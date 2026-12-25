/**
 * ============================================================
 *  SARANSH & POONAM — 3D CINEMATIC WEDDING INVITATION CONFIG
 *  Edit ONLY this file to update names, parents, dates,
 *  events, venue, or Google Maps links.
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

  // Cover & Portal Copy
  coverBlessing: "शुभ विवाह",
  portalTopLine: "Together",
  portalSubLine: "With Their Families",
  pullPrompt: "Pull the pearl",
  skipLabel: "Skip opening",

  // Wedding Date & Location (Countdown + Calendar auto-update!)
  weddingDate: "2030-04-14",
  weddingTimeStart: "17:30",
  weddingTimeEnd: "23:00",
  weddingDateDisplay: "14 April 2030",
  weddingDayLabel: "Sunday 14 April",
  city: "Mussoorie",

  // Invitation Letter Copy
  invitationSalutation: "Dear family and friends,",
  invitationMessage:
    "Your love deserves more than just an invitation — come celebrate a royal weekend with us as we take our seven sacred steps together.",
  closingLine: "With love & blessings,",
  closingSignature: "Both our families",

  // Event Chapters (easily editable placeholders)
  events: {
    mehandi: {
      id: "mehandi",
      title: "Mehandi",
      subtitle: "Garden Welcome & Lunch",
      day: "13 April 2030",
      time: "12:00 PM Onwards",
      venue: "The Wisteria Lawn",
      description: "Sunlit emerald lawns, bridal henna, fresh jasmine garlands & live folk melodies.",
      startISO: "2030-04-13T12:00:00",
      endISO: "2030-04-13T16:30:00"
    },
    haldi: {
      id: "haldi",
      title: "Haldi",
      subtitle: "Marigold Morning Parade",
      day: "14 April 2030",
      time: "9:30 AM Onwards",
      venue: "The Courtyard Gardens",
      description: "Marigold showers, Vespa entry, laughter & sunlit blessings.",
      startISO: "2030-04-14T09:30:00",
      endISO: "2030-04-14T12:00:00"
    },
    carnival: {
      id: "carnival",
      title: "Carnival",
      subtitle: "Celebration",
      day: "14 April 2030",
      time: "2:00 PM Onwards",
      venue: "The Pastel Promenade",
      description: "Whimsical pastel walkway, carousel joy & sunlit afternoon celebrations.",
      startISO: "2030-04-14T14:00:00",
      endISO: "2030-04-14T16:30:00"
    },
    sangeet: {
      id: "sangeet",
      title: "Sangeet",
      subtitle: "Starlit Cocktail Night",
      day: "13 April 2030",
      time: "7:30 PM Onwards",
      venue: "The Glasshouse Terrace",
      description: "Glamorous performances, champagne toasts & dancing under golden spotlights.",
      startISO: "2030-04-13T19:30:00",
      endISO: "2030-04-14T00:00:00"
    },
    varmala: {
      id: "varmala",
      title: "Varmala",
      subtitle: "Under the Glowing Lotus",
      day: "14 April 2030",
      time: "5:30 PM Muhurat",
      venue: "The Mirror Pool Pavilion",
      description: "Two hearts meeting at twilight surrounded by floating candles & timeless vows.",
      startISO: "2030-04-14T17:30:00",
      endISO: "2030-04-14T18:45:00"
    },
    phera: {
      id: "phera",
      title: "Phera",
      subtitle: "Seven Sacred Vows",
      day: "14 April 2030",
      time: "7:30 PM Onwards",
      venue: "The Royal Garden Mandap",
      description: "Join us as we take the seven sacred vows of love, trust, and companionship.",
      closing: "Your presence and blessings will make our evening truly unforgettable.",
      startISO: "2030-04-14T19:30:00",
      endISO: "2030-04-14T22:30:00"
    }
  },

  // Venue & Travel
  venue: {
    name: "The Savoy Heritage Estate",
    address: "Library Bazaar, Gandhi Chowk, Mussoorie, Uttarakhand 248179",
    mapUrl: "https://maps.google.com/?q=The+Savoy+Mussoorie",
    airportNote: "Dehradun Airport (DED) — approx. 1 hr 45 min scenic drive",
    stationNote: "Dehradun Railway Station — approx. 1 hr 15 min drive",
    stayNote: "Guest suites have been reserved on-site for 13–15 April 2030."
  },

  // Optional Google Flow (Veo) 3D Video Clips (9:16 silent MP4s)
  // Drop your generated MP4s into assets/videos/ and fill the paths below.
  // Empty ("") uses the built-in artwork smoothly with zero 404 errors.
  videos: {
    doorsGanesha: "",                                      // e.g. "assets/videos/01_doors_ganesha.mp4"
    mehandi: "assets/videos/02_mehandi_butterfly.mp4?v=10",
    haldi: "assets/videos/03_haldi_vespa.mp4?v=10",
    carnival: "assets/videos/04_carnival_walk.mp4?v=10",
    sangeet: "",                                           // e.g. "assets/videos/05_sangeet_dance.mp4"
    lotusVarmala: "assets/videos/06_lotus_varmala.mp4?v=10",
    pheraAgni: "assets/videos/07_phera_agni.mp4?v=10",
    closingArch: ""                                        // e.g. "assets/videos/08_closing_lotus_arch.mp4"
  },

  hashtags: "#SaranshWedsPoonam",
  timezone: "Asia/Kolkata"
};
