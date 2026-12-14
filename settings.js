/* My Moto Log - THIS FAMILY'S SETTINGS.
   Everything that changes from one family's copy to the next is in this file (the icon label is in manifest.webmanifest).
   The other files are the same for every family, so a fix lands for all of them.
   The only person's name in the app's files is the title's first name below. */
(function (root) {
  root.MML_SETTINGS = {
    family: 'kpm',

    /* the landing page: the letters, drawn as flat black shapes (lettering B, drawn to match this family's own picture) */
    /* the title on the home page: "<name>'s Moto Log", shown from the first open with nothing to type.
       A name typed on a phone (tap the title) is kept on that phone and wins over this one. */
    name: 'Kaiden',
    letters: 'KPM',
    mark: '<svg class="mark" viewBox="0 0 300 100" role="img" aria-label="KPM"><path fill="#0b0b0b" fill-rule="evenodd" d="M8.8 0L33.2 0L33.2 37.5L65.1 0L92.7 0L53.9 49.1L94.7 100L70.3 100C68.68 100 65.03 99.21 64 98L33.4 62.2L33.2 62.2L33.2 100L8.8 100ZM101.6 0L147.8 0C166.81 0 179.8 14.38 179.8 33.1C179.8 51.55 166.64 66.3 147.8 66.3L124.8 66.3L124.8 100L101.6 100ZM124.8 20.8L146.8 20.8C153.65 20.8 158.5 26.65 158.5 33.5C158.5 40.44 152.27 45.9 145.8 45.9L124.8 45.9ZM186.6 0L210.1 0L238.8 47.8L266.2 0L291.2 0L247.9 79L231.1 79L210.1 45.6L210.1 100L186.6 100ZM291.2 22.1L291.2 100L267.1 100L267.1 63.7Z"/></svg>',

    /* the bike line a new log starts with (each phone can edit its own) */
    bike: '2022 KTM 85 SX, big wheel',

    /* the bike maker's name, as used in "{maker}'s manual" and "{maker}'s checklist" */
    maker: 'KTM',

    /* where this copy keeps things on the phone. Every family's copy has its own names,
       so two copies on the same web address never see, change or clear each other's log or files.
       Once a copy is in use, its names must never change, or its log would be left behind. */
    storageKey: 'kpmMotoLog.v1',
    cachePrefix: 'kpm-moto-log-',
    /* backup files: the file name starts with backupName. A copy loads only its own backups.
       This copy takes only backups marked as its own. */
    backupName: 'kpm-moto-log-backup',
    takesUnmarkedBackups: false,

    /* the service schedule.
       Source: KTM Owner's Manual 2022, 85 SX, Art. no. 3214408en (02/2022),
       chapter 9 "Service schedule", printed pages 31-32. One schedule for both wheel sizes.
       This copy's bike: 85 SX 19/16, big wheel, model code F6001V9.
       every: the smallest hour column with a periodic mark for that item.
       race:  the item also carries the manual's "after every race" mark.
       shop:  the manual's wrench symbol = have an authorized workshop do it.
       page:  printed page in the manual.
       Left out on purpose: one-time first checks, the dealer-only "KTM Dealer.net" entry. */
    schedule: {
    source: "KTM owner's manual 2022 85 SX, Art. no. 3214408en (02/2022), pages 31-32",
    services: [
      { id: "10", hours: 10, name: "10-hour service", covers: ["10", "20", "40"] },
      { id: "20", hours: 20, name: "20-hour service", covers: ["20", "40"] },
      { id: "40", hours: 40, name: "40-hour service", covers: ["40"] }
    ],
    groups: ["Engine", "Brakes", "Wheels and tires", "Frame and suspension", "Chain and controls", "Finish"],
    items: [
      /* every 10 h */
      { t: "Change the spark plug and spark plug connector", every: 10, g: 0, shop: 1, page: 31 },
      { t: "Minor engine service: check the inlet membrane and the clutch. In difficult conditions: change the piston, check the cylinder and Z dimension", every: 10, race: 1, g: 0, shop: 1, page: 32 },

      /* every 20 h */
      { t: "Change the gear oil", every: 20, g: 0, shop: 1, page: 31 },
      { t: "Clean the air filter and air filter box", every: 20, race: 1, g: 0, shop: 1, page: 31 },
      { t: "Check all hoses (fuel, cooling, bleeder, drainage) and sleeves for cracks, leaks and routing", every: 20, race: 1, g: 0, shop: 1, page: 31 },
      { t: "Check the antifreeze and coolant level", every: 20, race: 1, g: 0, page: 31 },
      { t: "Check the idle speed", every: 20, race: 1, g: 0, shop: 1, page: 32 },
      { t: "Intermediate engine service: change the piston, check the cylinder and Z dimension, check the exhaust control", every: 20, g: 0, shop: 1, page: 32 },

      { t: "Check the front brake linings", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the rear brake linings", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the brake discs", every: 20, g: 1, page: 31 },
      { t: "Check the brake lines for damage and leakage", every: 20, race: 1, g: 1, page: 31 },
      { t: "Change the foot brake cylinder sealing cup", every: 20, race: 1, g: 1, shop: 1, page: 31 },
      { t: "Check the rear brake fluid level", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the free travel of the foot brake lever", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the front brake fluid level", every: 20, race: 1, g: 1, page: 31 },
      { t: "Check the free travel of the hand brake lever", every: 20, race: 1, g: 1, page: 31 },
      { t: "Change the rear brake fluid", every: 20, g: 1, shop: 1, page: 32 },

      { t: "Check the tire condition", every: 20, race: 1, g: 2, page: 31 },
      { t: "Check tire pressure", every: 20, race: 1, g: 2, page: 31 },
      { t: "Check the wheel bearing for play", every: 20, race: 1, g: 2, shop: 1, page: 31 },
      { t: "Check the wheel hubs", every: 20, race: 1, g: 2, shop: 1, page: 31 },
      { t: "Check the rim run-out", every: 20, g: 2, shop: 1, page: 31 },
      { t: "Check the spoke tension", every: 20, race: 1, g: 2, page: 31 },

      { t: "Check the frame", every: 20, race: 1, g: 3, shop: 1, page: 31 },
      { t: "Check the link fork", every: 20, race: 1, g: 3, shop: 1, page: 31 },
      { t: "Check the fork bearing for play", every: 20, g: 3, shop: 1, page: 31 },
      { t: "Check the shock absorber heim joint for play", every: 20, g: 3, shop: 1, page: 31 },
      { t: "Check the steering head bearing play", every: 20, g: 3, page: 31 },

      { t: "Check the chain, rear sprocket, engine sprocket and chain guide", every: 20, race: 1, g: 4, page: 31 },
      { t: "Check the chain tension", every: 20, race: 1, g: 4, page: 31 },
      { t: "Grease all moving parts (hand lever, chain, ...) and check for smooth operation", every: 20, race: 1, g: 4, shop: 1, page: 31 },
      { t: "Check the cables for damage and for routing without kinks", every: 20, race: 1, g: 4, shop: 1, page: 31 },
      { t: "Check that the throttle cables are undamaged, routed without sharp bends, and set correctly", every: 20, race: 1, g: 4, page: 31 },
      { t: "Check the fluid level of the hydraulic clutch", every: 20, race: 1, g: 4, page: 31 },

      { t: "Check the tightness of the easily accessible, safety-relevant screws and nuts", every: 20, race: 1, g: 5, shop: 1, page: 32 },
      { t: "Final check: check the vehicle for operating safety and take a test ride", every: 20, race: 1, g: 5, shop: 1, page: 32 },

      /* every 40 h */
      { t: "Major engine service, engine out: change the connecting rod, conrod bearing and crank pin; check the transmission and shift mechanism; change all engine bearings", every: 40, g: 0, shop: 1, page: 32 },
      { t: "Check/set the carburetor components", every: 40, g: 0, shop: 1, page: 32 },
      { t: "Change the glass fiber yarn filling of the main silencer", every: 40, g: 0, shop: 1, page: 31 },
      { t: "Service the fork", every: 40, g: 3, shop: 1, page: 32 },
      { t: "Perform the shock absorber service", every: 40, g: 3, shop: 1, page: 32 }
    ],
    /* calendar only, no hour interval (page 32) */
    yearly: [
      "Change the front brake fluid",
      "Change the rear brake fluid",
      "Change the hydraulic clutch fluid",
      "Lubricate the steering head bearing",
      "Check/set the carburetor components"
    ],
    fourYearly: ["Change the coolant"],
    sand: "Riding in sand: change the piston every 10 operating hours."
  }
  };
})(typeof self !== 'undefined' ? self : this);
