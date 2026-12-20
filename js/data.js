/* =========================================================================
   ĀTHA ICON — Verified Brochure Data (source: 13 uploaded brochure plates)
   No invented pricing, addresses, or phone numbers.
   ========================================================================= */

window.ATHA_DATA = {
  project: {
    name: "ĀTHA ICON",
    subtitle: "3 & 4 BHK Luxurious Apartments & Shops",
    tagline: "Indulge in urban serenity",
    elevationTagline: "A grand beginning to a grand lifestyle",
    stats: [
      { value: "3", label: "Signature Wings (A · B · C)" },
      { value: "14", label: "Residential Floors" },
      { value: "28", label: "Ground Retail Shops" },
      { value: "1,174–1,455", label: "Sq. Ft. Built-Up Range" }
    ]
  },

  /* Scroll-driven narrative chapters mapped cleanly along scroll progress [0..1] */
  chapters: [
    {
      id: "hero",
      eyebrow: "Urban Serenity · Wings A, B & C",
      title: "ĀTHA ICON",
      subtitle: "3 & 4 BHK Luxurious Apartments & Shops",
      body: "Scroll to glide around the corner-boulevard landmark, inspect all 14 storeys above the 28-shop retail promenade, and fly straight inside furnished 3D floor plans.",
      mode: "complex",
      scrollAt: 0.0,
      camPos: [-56, 26, 86],
      target: [-6, 18, -2],
      align: "left"
    },
    {
      id: "elevation",
      eyebrow: "01 · Facade Architecture",
      title: "Sculpted Rhythm Along the 18m Avenue",
      subtitle: "Double-coat mala plaster, chamfered slabs & teak soffits",
      body: "Wings A and B rise 14 residential floors above an illuminated corner retail arcade. Projecting angled balcony bays soften the facade while warm wood soffits and vertical railings frame every living room.",
      mode: "complex",
      scrollAt: 0.14,
      camPos: [-6, 16, 84],
      target: [0, 19, 2],
      align: "right"
    },
    {
      id: "masterplan",
      eyebrow: "02 · Master Site Layout",
      title: "Dual-Road Corner Connectivity",
      subtitle: "18.00 m Wide Road · TP Wide Road",
      body: "Three towers frame a quiet, car-organized rear courtyard. Wings A and B buffer the boulevard with ground-level retail, while Wing C sits tucked beside the landscaped garden and multipurpose hall.",
      mode: "complex",
      scrollAt: 0.28,
      camPos: [4, 118, 22],
      target: [2, 0, -6],
      align: "left"
    },
    {
      id: "amenities",
      eyebrow: "03 · Podium & Courtyard",
      title: "Garden, Pavilion & Everyday Ease",
      subtitle: "11 curated lifestyle amenities",
      body: "Behind the commercial frontage lies a calm residents-only realm: common landscape plot, multipurpose hall with gym and indoor games, children's play area, outdoor seating, and allotted car parking.",
      mode: "complex",
      scrollAt: 0.42,
      camPos: [-40, 26, -68],
      target: [4, 6, -16],
      align: "right"
    },
    {
      id: "plan-4bhk",
      eyebrow: "04 · Wing A & B · 4 BHK Residence",
      title: "1,455 Sq. Ft. Corner Sanctuary",
      subtitle: "RERA C.A. 1,282 sq.ft. · Wash/Balcony 152 sq.ft.",
      body: "Private two-lift lobby access opens into a 19'-0\" × 14'-0\" living/dining spine anchored by a sweeping 20'-6\" × 5'-0\" boulevard balcony and four generously proportioned bedrooms.",
      mode: "unit",
      unitId: "ab-4bhk-1455",
      scrollAt: 0.56,
      camPos: [10, 24, 24],
      target: [0, 0, 0],
      align: "left"
    },
    {
      id: "plan-ab-3bhk",
      eyebrow: "05 · Wing A & B · 3 BHK Residence",
      title: "1,236 Sq. Ft. Balanced Living",
      subtitle: "RERA C.A. 1,085 sq.ft. · Wash/Balcony 132 sq.ft.",
      body: "Designed around natural cross-ventilation with a dedicated puja niche, 14'-6\" × 5'-0\" landscaped balcony, store room, utility wash yard, and a calm 1.3 m private bedroom passage.",
      mode: "unit",
      unitId: "ab-3bhk-1236",
      scrollAt: 0.70,
      camPos: [-8, 22, 21],
      target: [0, 0, 0],
      align: "right"
    },
    {
      id: "plan-c-3bhk",
      eyebrow: "06 · Wing C · 3 BHK Residence",
      title: "1,222 Sq. Ft. Quiet Courtyard Wing",
      subtitle: "RERA C.A. 1,093 sq.ft. · Wash/Balcony 105 sq.ft.",
      body: "Three attached-bath suites wrap an airy 20'-5\" × 13'-0\" living/dining hall and 15'-6\" × 5'-6\" balcony overlooking the landscaped common plot — ideal for serene family living.",
      mode: "unit",
      unitId: "c-3bhk-1222",
      scrollAt: 0.84,
      camPos: [8, 21, 20],
      target: [0, 0, 0],
      align: "left"
    },
    {
      id: "closing",
      eyebrow: "07 · Specifications & Private Viewing",
      title: "Crafted to Endure",
      subtitle: "RCC code structure · GVT tiles · Jaquar fittings",
      body: "From double-waterproofed china-mosaic terraces and concealed copper wiring to decorative stone-frame main doors, every detail honors quiet luxury. Explore all 5 floor plans or arrange a viewing.",
      mode: "complex",
      scrollAt: 1.0,
      camPos: [58, 30, 68],
      target: [0, 18, -4],
      align: "center"
    }
  ],

  /* 11 verified brochure amenities */
  amenities: [
    { icon: "hall", title: "Multipurpose Hall", desc: "Dedicated community hall overlooking the common plot" },
    { icon: "parking", title: "Allotted Car Parking", desc: "Dedicated ground-level bays for all flats" },
    { icon: "cctv", title: "CCTV Surveillance", desc: "24×7 campus perimeter & foyer monitoring" },
    { icon: "seating", title: "Outdoor Seating", desc: "Shaded garden benches along landscaped walkways" },
    { icon: "play", title: "Children's Play Area", desc: "Dedicated turf play zone beside the common plot" },
    { icon: "open", title: "Multipurpose Open Space", desc: "Flexible lawn court for gatherings & wellness" },
    { icon: "lift", title: "2 Auto-Door Elevators", desc: "Branded dual elevators in each wing (A, B & C)" },
    { icon: "garden", title: "Landscape Garden", desc: "Curated perimeter planting & avenue trees" },
    { icon: "gym", title: "GYM", desc: "In-house fitness room inside the amenity block" },
    { icon: "games", title: "Indoor Games", desc: "Recreational games lounge for all ages" },
    { icon: "power", title: "24×7 Power Backup", desc: "Dedicated generator backup for essentials" }
  ],

  /* 8 verified brochure specification blocks */
  specifications: [
    {
      title: "Structure",
      points: [
        "RCC finish structure designed as per Indian Standard Code for safety aspects."
      ]
    },
    {
      title: "Wall Finish & Paints",
      points: [
        "Smooth finish internal plaster.",
        "External surface finished in double coat mala plaster with textured paint.",
        "Internal putty finish and outside premium Ace paint of superior quality."
      ]
    },
    {
      title: "Doors & Windows",
      points: [
        "Decorative main door with stone frame.",
        "All internal flush doors.",
        "Aluminum sliding windows."
      ]
    },
    {
      title: "Bathrooms & Toilets",
      points: [
        "Designer bathroom with concealed piping and premium fittings of Jaquar or equivalent.",
        "Geyser point in each bathroom."
      ]
    },
    {
      title: "Kitchen / Store",
      points: [
        "Artificial / natural stone slab for platform top with S.S. sink and designer glazed tiles dado."
      ]
    },
    {
      title: "Flooring",
      points: [
        "GVT or Vitrified tiles flooring with skirting and epoxy grout as per detail.",
        "Branded anti-skid ceramic tiles in bathrooms for flooring and dado as per detail."
      ]
    },
    {
      title: "Terrace",
      points: [
        "Double waterproofing with china mosaic flooring on top to ensure reduction in heat transfer."
      ]
    },
    {
      title: "Electrification",
      points: [
        "Concealed copper wiring & decorative modular switches.",
        "TV/data points in living room as per detail.",
        "Sufficient electric points as per architect's details."
      ]
    }
  ],

  /* -----------------------------------------------------------------------
     5 PIXEL-GRID-CALIBRATED CAD UNIT PLANS (measured from 10% red CAD grids
     over 07..11 upright brochure plates; coordinates in FEET, x=W->E, z=N->S).
     ----------------------------------------------------------------------- */
  units: [
    /* 1. WING A & B — 4 BHK (1,455 SQ.FT.) — calibrated from 07-wing-ab-4bhk-1455.jpg */
    {
      id: "ab-4bhk-1455",
      shortLabel: "4 BHK · 1,455",
      wing: "Wing A & B",
      floors: "2nd to 13th Floor",
      type: "4 BHK Unit Plan",
      bupArea: "1,455 SQ.FT.",
      reraArea: "1,282 SQ.FT.",
      washBalcony: "152 SQ.FT.",
      brochureImage: "assets/brochure/07-wing-ab-4bhk-1455.jpg",
      sizeFt: { w: 65.2, d: 30.2 },
      entry: { x: 49.5, z: 1.0, dir: "S" },
      rooms: [
        /* Left wet/balcony column */
        { id: "bal-rear", name: "Rear Balcony", dim: "5'-0\" × 5'-6\"", x: 0.4, z: 0.5, w: 6.0, d: 5.7, kind: "planter-balcony", railSides: ["N", "W"] },
        { id: "att-t4", name: "Att. Toilet 4", dim: "5'-0\" × 8'-0\"", x: 0.4, z: 6.2, w: 6.0, d: 7.4, kind: "toilet",
          doors: [{ side: "E", at: 1.6, w: 2.5 }], wins: [{ side: "W", at: 2.2, w: 2.8 }], wcWall: "W" },
        { id: "att-t3", name: "Att. Toilet 3", dim: "5'-0\" × 8'-0\"", x: 0.4, z: 13.6, w: 6.0, d: 8.6, kind: "toilet",
          doors: [{ side: "E", at: 5.2, w: 2.5 }], wins: [{ side: "W", at: 2.8, w: 2.8 }], wcWall: "W" },
        { id: "shaft-sw", name: "Service Duct", dim: "Plumbing Shaft", x: 0.4, z: 22.2, w: 6.0, d: 3.6, kind: "shaft", hideLabel: true },

        /* Bed 04 & Bed 03 column (14'-0" wide) */
        { id: "bed4", name: "Bedroom 04", dim: "14'-0\" × 11'-0\"", x: 6.4, z: 0.5, w: 14.3, d: 11.0, kind: "bedroom",
          bedWall: "N", wardWall: "E",
          wins: [{ side: "N", at: 3.5, w: 6.8 }],
          slides: [{ side: "W", at: 1.2, w: 3.8 }],
          doors: [{ side: "W", at: 7.3, w: 2.5 }, { side: "E", at: 7.8, w: 2.8 }] },
        { id: "bed3", name: "Bedroom 03", dim: "14'-0\" × 11'-0\"", x: 6.4, z: 11.5, w: 14.3, d: 11.4, kind: "bedroom",
          bedWall: "W", wardWall: "E", hasChair: true, chairCorner: "SW",
          wins: [{ side: "S", at: 2.5, w: 8.0 }],
          doors: [{ side: "W", at: 7.3, w: 2.5 }, { side: "E", at: 0.6, w: 2.8 }] },
        { id: "planter-sw", name: "Facade Planter", dim: "Landscape Strip", x: 6.4, z: 22.9, w: 14.3, d: 2.8, kind: "planter", hideLabel: true },

        /* Middle Toilets, Wash, Handwash Vanity, Passage & Bed 02 */
        { id: "co-toilet", name: "Common Toilet", dim: "5'-0\" × 6'-0\"", x: 20.7, z: 0.5, w: 5.5, d: 7.5, kind: "toilet",
          doors: [{ side: "S", at: 1.8, w: 2.4 }], wins: [{ side: "N", at: 1.2, w: 2.4 }], wcWall: "N" },
        { id: "wash", name: "Wash Area", dim: "5'-0\" × 8'-0\"", x: 26.2, z: 0.5, w: 5.5, d: 7.2, kind: "wash",
          wins: [{ side: "N", at: 1.0, w: 3.2 }], doors: [{ side: "E", at: 3.8, w: 2.5 }] },
        { id: "vanity-mid", name: "Handwash", dim: "Basin Niche", x: 26.2, z: 7.7, w: 5.5, d: 2.8, kind: "vanity",
          open: ["S"], hideLabel: true },
        { id: "passage", name: "1.3 m Passage", dim: "1.3 M Wide", x: 20.7, z: 10.5, w: 11.0, d: 4.9, kind: "passage",
          open: ["N", "E"], doors: [{ side: "S", at: 0.6, w: 2.9 }] },
        { id: "bed2", name: "Bedroom 02", dim: "10'-5\" × 11'-0\"", x: 20.7, z: 15.4, w: 11.0, d: 11.4, kind: "bedroom",
          bedWall: "E", wardWall: "N",
          wins: [{ side: "S", at: 2.0, w: 6.6 }],
          doors: [{ side: "N", at: 0.6, w: 2.9 }] },

        /* Kitchen + Store + Recessed Entry Foyer + Living/Dining + Puja + Balcony */
        { id: "kitchen", name: "Kitchen", dim: "10'-6\" × 10'-0\"", x: 31.7, z: 0.6, w: 10.2, d: 9.9, kind: "kitchen",
          kitchenWall: "N", sideWall: "W",
          wins: [{ side: "N", at: 2.8, w: 4.8 }],
          open: ["S"], doors: [{ side: "W", at: 3.7, w: 2.5 }] },
        { id: "store-niche", name: "Store", dim: "4'-0\" × 7'-0\"", x: 41.9, z: 1.0, w: 5.2, d: 9.5, kind: "store",
          doors: [{ side: "S", at: 0.9, w: 2.6 }] },
        { id: "foyer", name: "Entry Foyer", dim: "Main Door", x: 47.1, z: 2.4, w: 4.6, d: 8.1, kind: "foyer",
          doors: [{ side: "N", at: 0.6, w: 3.4 }], open: ["S"] },
        { id: "living", name: "Living / Dining", dim: "19'-0\" × 14'-0\"", x: 31.7, z: 10.5, w: 20.0, d: 12.8, kind: "living",
          sofaWall: "E", diningSide: "W",
          open: ["N", "W"],
          slides: [{ side: "S", at: 5.4, w: 12.2 }],
          doors: [{ side: "E", at: 0.8, w: 3.2 }] },
        { id: "puja", name: "Puja", dim: "Altar", x: 31.7, z: 23.3, w: 4.2, d: 3.5, kind: "puja",
          open: ["N"] },
        { id: "bal-main", name: "Main Balcony", dim: "20'-6\" × 5'-0\"", x: 35.9, z: 23.3, w: 20.8, d: 4.4, kind: "balcony",
          railSides: ["S"], slides: [{ side: "N", at: 1.2, w: 12.2 }] },
        { id: "planter-front", name: "Facade Planter", dim: "Landscape Strip", x: 20.7, z: 27.7, w: 36.0, d: 2.3, kind: "planter", hideLabel: true },

        /* Right Lift Core + Master Bedroom 01 + Att. Toilet 1 */
        { id: "lift1", name: "Lift 1", dim: "Auto Door", x: 51.7, z: 3.0, w: 6.6, d: 7.5, kind: "lift",
          doors: [{ side: "W", at: 2.0, w: 3.2 }] },
        { id: "lift2", name: "Lift 2", dim: "Auto Door", x: 58.3, z: 3.0, w: 6.6, d: 7.5, kind: "lift" },
        { id: "bed1", name: "Bedroom 01", dim: "13'-3\" × 13'-6\"", x: 51.7, z: 10.5, w: 13.2, d: 12.8, kind: "bedroom",
          bedWall: "E", wardWall: "N",
          wins: [{ side: "E", at: 3.5, w: 6.2 }],
          doors: [{ side: "W", at: 0.8, w: 3.2 }, { side: "S", at: 6.4, w: 2.5 }] },
        { id: "att-t1", name: "Att. Toilet 1", dim: "7'-3\" × 4'-0\"", x: 56.7, z: 23.3, w: 8.2, d: 4.6, kind: "toilet",
          doors: [{ side: "N", at: 1.4, w: 2.5 }], wins: [{ side: "S", at: 2.4, w: 2.8 }], wcWall: "S" }
      ]
    },

    /* 2. WING A & B — 3 BHK (1,236 SQ.FT.) — calibrated from 08-wing-ab-3bhk-1236.jpg */
    {
      id: "ab-3bhk-1236",
      shortLabel: "3 BHK · 1,236",
      wing: "Wing A & B",
      floors: "2nd to 14th Floor",
      type: "3 BHK Unit Plan",
      bupArea: "1,236 SQ.FT.",
      reraArea: "1,085 SQ.FT.",
      washBalcony: "132 SQ.FT.",
      brochureImage: "assets/brochure/08-wing-ab-3bhk-1236.jpg",
      sizeFt: { w: 51.8, d: 28.4 },
      entry: { x: 48.2, z: 28.8, dir: "N" },
      rooms: [
        /* Left wet/balcony column */
        { id: "shaft-nw", name: "Service Duct", dim: "Plumbing Shaft", x: 0.5, z: 1.8, w: 5.5, d: 3.4, kind: "shaft", hideLabel: true },
        { id: "att-t3", name: "Att. Toilet 3", dim: "5'-0\" × 8'-0\"", x: 0.5, z: 5.2, w: 5.5, d: 8.1, kind: "toilet",
          doors: [{ side: "E", at: 4.6, w: 2.4 }], wins: [{ side: "W", at: 2.6, w: 2.6 }], wcWall: "W" },
        { id: "att-t2", name: "Att. Toilet 2", dim: "5'-0\" × 8'-0\"", x: 0.5, z: 13.3, w: 5.5, d: 8.2, kind: "toilet",
          doors: [{ side: "E", at: 1.6, w: 2.4 }], wins: [{ side: "W", at: 2.6, w: 2.6 }], wcWall: "W" },
        { id: "bal-rear", name: "Rear Balcony", dim: "5'-0\" × 5'-6\"", x: 0.5, z: 21.5, w: 5.5, d: 5.7, kind: "planter-balcony", railSides: ["S", "W"] },

        /* Bed 03 & Bed 02 column */
        { id: "planter-nw", name: "Facade Planter", dim: "Landscape Strip", x: 6.0, z: 1.8, w: 14.3, d: 2.8, kind: "planter", hideLabel: true },
        { id: "bed3", name: "Bedroom 03", dim: "14'-0\" × 11'-0\"", x: 6.0, z: 4.6, w: 14.3, d: 11.2, kind: "bedroom",
          bedWall: "S", wardWall: "E",
          wins: [{ side: "N", at: 2.5, w: 8.2 }],
          doors: [{ side: "W", at: 5.2, w: 2.4 }, { side: "E", at: 7.6, w: 2.9 }] },
        { id: "bed2", name: "Bedroom 02", dim: "14'-0\" × 11'-0\"", x: 6.0, z: 15.8, w: 14.3, d: 11.4, kind: "bedroom",
          bedWall: "S", wardWall: "E",
          wins: [{ side: "S", at: 2.5, w: 8.0 }],
          slides: [{ side: "W", at: 6.2, w: 3.8 }],
          doors: [{ side: "W", at: 1.2, w: 2.4 }, { side: "E", at: 0.6, w: 2.9 }] },

        /* Middle Bed 01 + 1.3m Passage + Common Toilet + Handwash Vanity + Wash Area */
        { id: "planter-top", name: "Facade Planter", dim: "Landscape Strip", x: 20.3, z: 0.0, w: 29.8, d: 2.4, kind: "planter", hideLabel: true },
        { id: "bed1", name: "Bedroom 01", dim: "10'-5\" × 11'-0\"", x: 20.3, z: 2.4, w: 10.6, d: 10.6, kind: "bedroom",
          bedWall: "E", wardWall: "S",
          wins: [{ side: "N", at: 2.0, w: 6.2 }],
          doors: [{ side: "S", at: 0.6, w: 2.9 }] },
        { id: "passage", name: "1.3 m Passage", dim: "1.3 M Wide", x: 20.3, z: 13.0, w: 10.6, d: 4.5, kind: "passage",
          open: ["E"], doors: [{ side: "N", at: 0.6, w: 2.9 }] },
        { id: "co-toilet", name: "Common Toilet", dim: "5'-0\" × 6'-0\"", x: 20.3, z: 17.5, w: 5.2, d: 9.7, kind: "toilet",
          doors: [{ side: "N", at: 1.6, w: 2.4 }], wins: [{ side: "S", at: 1.2, w: 2.4 }], wcWall: "S" },
        { id: "vanity-mid", name: "Handwash", dim: "Basin Niche", x: 25.5, z: 17.5, w: 5.4, d: 2.6, kind: "vanity",
          open: ["N"], hideLabel: true },
        { id: "wash", name: "Wash Area", dim: "5'-0\" × 8'-0\"", x: 25.5, z: 20.1, w: 5.4, d: 7.1, kind: "wash",
          doors: [{ side: "E", at: 2.2, w: 2.5 }], wins: [{ side: "S", at: 1.0, w: 3.2 }] },

        /* Right Puja + Main Balcony + Living/Dining + Kitchen + Store + Entry Foyer */
        { id: "puja", name: "Puja", dim: "Altar", x: 30.9, z: 2.4, w: 3.9, d: 4.5, kind: "puja",
          open: ["S"] },
        { id: "bal-main", name: "Main Balcony", dim: "14'-6\" × 5'-0\"", x: 34.8, z: 2.4, w: 15.8, d: 4.5, kind: "balcony",
          railSides: ["N", "E"], slides: [{ side: "S", at: 1.2, w: 12.2 }] },
        { id: "living", name: "Living / Dining", dim: "19'-0\" × 14'-0\"", x: 30.9, z: 6.9, w: 19.7, d: 12.2, kind: "living",
          sofaWall: "E", diningSide: "W",
          open: ["W", "S"],
          slides: [{ side: "N", at: 5.1, w: 12.2 }] },
        { id: "kitchen", name: "Kitchen", dim: "10'-6\" × 9'-0\"", x: 30.9, z: 19.1, w: 10.6, d: 8.1, kind: "kitchen",
          kitchenWall: "S", sideWall: "E",
          open: ["N"], wins: [{ side: "S", at: 2.8, w: 4.6 }],
          doors: [{ side: "W", at: 3.2, w: 2.5 }] },
        { id: "store", name: "Store", dim: "4'-0\" × 6'-3\"", x: 41.5, z: 19.1, w: 4.4, d: 6.5, kind: "store",
          doors: [{ side: "N", at: 0.8, w: 2.4 }] },
        { id: "foyer", name: "Entry Foyer", dim: "Main Door", x: 45.9, z: 19.1, w: 4.7, d: 8.1, kind: "foyer",
          open: ["N"], doors: [{ side: "S", at: 0.7, w: 3.4 }] }
      ]
    },

    /* 3. WING A & B — 3 BHK (1,213 SQ.FT.) — calibrated from 09-wing-ab-3bhk-1213.jpg */
    {
      id: "ab-3bhk-1213",
      shortLabel: "3 BHK · 1,213",
      wing: "Wing A & B",
      floors: "2nd to 14th Floor",
      type: "3 BHK Unit Plan",
      bupArea: "1,213 SQ.FT.",
      reraArea: "1,052 SQ.FT.",
      washBalcony: "97 SQ.FT.",
      brochureImage: "assets/brochure/09-wing-ab-3bhk-1213.jpg",
      sizeFt: { w: 54.0, d: 28.8 },
      entry: { x: 14.5, z: 29.0, dir: "N" },
      rooms: [
        /* Left Bedroom 01 + Att. Toilet 1 */
        { id: "shaft-nw", name: "Service Duct", dim: "Plumbing Shaft", x: 6.2, z: 2.6, w: 5.4, d: 3.0, kind: "shaft", hideLabel: true },
        { id: "att-t1", name: "Att. Toilet 1", dim: "5'-0\" × 8'-0\"", x: 6.2, z: 5.6, w: 5.4, d: 7.4, kind: "toilet",
          doors: [{ side: "S", at: 1.4, w: 2.5 }], wins: [{ side: "W", at: 2.4, w: 2.6 }], wcWall: "W" },
        { id: "planter-l", name: "Planter Strip", dim: "Landscape", x: 0.5, z: 10.6, w: 5.7, d: 2.4, kind: "planter", hideLabel: true },
        { id: "bed1", name: "Bedroom 01", dim: "11'-0\" × 13'-0\"", x: 0.5, z: 13.0, w: 11.1, d: 13.2, kind: "bedroom",
          bedWall: "W", wardWall: "S",
          wins: [{ side: "W", at: 3.2, w: 6.2 }],
          doors: [{ side: "N", at: 7.1, w: 2.5 }, { side: "E", at: 1.8, w: 2.9 }] },

        /* Top continuous chamfered planter strip */
        { id: "planter-n", name: "Facade Planter", dim: "Landscape Strip", x: 11.6, z: 0.0, w: 40.0, d: 2.6, kind: "planter", hideLabel: true },

        /* Main Balcony + Puja + Living/Dining spine */
        { id: "bal-main", name: "Main Balcony", dim: "14'-6\" × 5'-0\"", x: 11.6, z: 2.6, w: 15.0, d: 4.5, kind: "balcony",
          railSides: ["N", "W"], slides: [{ side: "S", at: 2.0, w: 11.6 }] },
        { id: "puja", name: "Puja", dim: "Altar", x: 26.6, z: 2.6, w: 4.4, d: 4.5, kind: "puja",
          open: ["S"] },
        { id: "living", name: "Living / Dining", dim: "19'-0\" × 14'-4\"", x: 11.6, z: 7.1, w: 19.4, d: 12.6, kind: "living",
          sofaWall: "W", diningSide: "E",
          open: ["E", "S"],
          slides: [{ side: "N", at: 2.0, w: 11.6 }],
          doors: [{ side: "W", at: 7.7, w: 2.9 }, { side: "E", at: 3.2, w: 2.9 }] },

        /* Entry + Store + Kitchen + Wash + Handwash Vanity */
        { id: "foyer", name: "Entry Foyer", dim: "Main Door", x: 11.6, z: 19.7, w: 4.5, d: 8.2, kind: "foyer",
          open: ["N"], doors: [{ side: "S", at: 0.6, w: 3.4 }] },
        { id: "store", name: "Store", dim: "4'-0\" × 7'-7\"", x: 16.1, z: 19.7, w: 4.5, d: 8.2, kind: "store",
          doors: [{ side: "N", at: 0.9, w: 2.5 }] },
        { id: "kitchen", name: "Kitchen", dim: "10'-6\" × 10'-0\"", x: 20.6, z: 19.7, w: 10.6, d: 8.2, kind: "kitchen",
          kitchenWall: "S", sideWall: "W",
          open: ["N"], wins: [{ side: "S", at: 3.0, w: 4.6 }],
          doors: [{ side: "E", at: 2.2, w: 2.5 }] },
        { id: "vanity-r", name: "Handwash", dim: "Basin Niche", x: 31.2, z: 17.5, w: 5.5, d: 2.4, kind: "vanity",
          open: ["N"], hideLabel: true },
        { id: "wash", name: "Wash Area", dim: "5'-0\" × 8'-0\"", x: 31.2, z: 19.9, w: 5.5, d: 8.0, kind: "wash",
          doors: [{ side: "W", at: 2.0, w: 2.5 }], wins: [{ side: "S", at: 1.1, w: 3.1 }] },

        /* Right Bedroom 02, Bedroom 03, Passage & Toilets */
        { id: "bed2", name: "Bedroom 02", dim: "10'-5\" × 12'-0\"", x: 31.0, z: 2.6, w: 10.8, d: 11.4, kind: "bedroom",
          bedWall: "E", wardWall: "S",
          wins: [{ side: "N", at: 2.0, w: 6.4 }],
          doors: [{ side: "W", at: 7.7, w: 2.9 }] },
        { id: "bed3", name: "Bedroom 03", dim: "11'-0\" × 15'-10\"", x: 41.8, z: 2.6, w: 11.5, d: 15.0, kind: "bedroom",
          bedWall: "E", wardWall: "S", hasChair: true, chairCorner: "NW",
          wins: [{ side: "N", at: 2.2, w: 6.6 }, { side: "E", at: 4.0, w: 5.0 }],
          doors: [{ side: "W", at: 11.8, w: 2.9 }, { side: "S", at: 1.8, w: 2.5 }] },
        { id: "passage", name: "Passage", dim: "1.3 M Wide", x: 31.0, z: 14.0, w: 10.8, d: 3.6, kind: "passage",
          open: ["W"], doors: [{ side: "E", at: 0.4, w: 2.9 }, { side: "S", at: 6.8, w: 2.4 }], hideLabel: true },
        { id: "co-toilet", name: "Common Toilet", dim: "7'-0\" × 5'-0\"", x: 36.7, z: 17.6, w: 7.3, d: 5.2, kind: "toilet",
          doors: [{ side: "N", at: 1.1, w: 2.4 }], wins: [{ side: "S", at: 2.2, w: 2.8 }], wcWall: "S" },
        { id: "att-t3", name: "Att. Toilet 3", dim: "8'-8\" × 5'-0\"", x: 44.0, z: 17.6, w: 9.3, d: 5.2, kind: "toilet",
          doors: [{ side: "N", at: 0.6, w: 2.5 }], wins: [{ side: "S", at: 3.0, w: 2.8 }], wcWall: "S" }
      ]
    },

    /* 4. WING C — 3 BHK (1,222 SQ.FT.) — calibrated from 10-wing-c-3bhk-1222.jpg */
    {
      id: "c-3bhk-1222",
      shortLabel: "Wing C · 1,222",
      wing: "Wing C",
      floors: "1st to 14th Floor",
      type: "3 BHK Unit Plan",
      bupArea: "1,222 SQ.FT.",
      reraArea: "1,093 SQ.FT.",
      washBalcony: "105 SQ.FT.",
      brochureImage: "assets/brochure/10-wing-c-3bhk-1222.jpg",
      sizeFt: { w: 45.2, d: 38.6 },
      entry: { x: 41.2, z: 19.6, dir: "N" },
      rooms: [
        /* Left wet stack */
        { id: "att-t3", name: "Att. Toilet 3", dim: "5'-4\" × 8'-0\"", x: 2.2, z: 4.5, w: 5.6, d: 9.4, kind: "toilet",
          doors: [{ side: "S", at: 1.6, w: 2.5 }], wins: [{ side: "N", at: 1.4, w: 2.5 }], wcWall: "N" },
        { id: "att-t2", name: "Att. Toilet 2", dim: "5'-4\" × 8'-0\"", x: 7.8, z: 4.5, w: 5.6, d: 9.4, kind: "toilet",
          doors: [{ side: "E", at: 2.8, w: 2.4 }], wins: [{ side: "N", at: 1.4, w: 2.5 }], wcWall: "N" },

        /* Left bottom Bedroom 03 + side planter */
        { id: "planter-w", name: "Side Planter", dim: "Landscape Strip", x: 0.0, z: 13.9, w: 2.2, d: 13.5, kind: "planter", hideLabel: true },
        { id: "bed3", name: "Bedroom 03", dim: "11'-0\" × 14'-0\"", x: 2.2, z: 13.9, w: 11.2, d: 13.5, kind: "bedroom",
          bedWall: "S", wardWall: "E",
          wins: [{ side: "W", at: 3.5, w: 6.2 }],
          doors: [{ side: "N", at: 1.6, w: 2.5 }, { side: "N", at: 7.6, w: 2.9 }] },

        /* Top-center Bedroom 02 */
        { id: "planter-n", name: "Facade Planter", dim: "Landscape Strip", x: 13.4, z: 0.0, w: 30.2, d: 2.6, kind: "planter", hideLabel: true },
        { id: "bed2", name: "Bedroom 02", dim: "10'-0\" × 12'-0\"", x: 13.4, z: 2.6, w: 10.2, d: 11.3, kind: "bedroom",
          bedWall: "E", wardWall: "S",
          wins: [{ side: "N", at: 2.0, w: 6.0 }],
          doors: [{ side: "W", at: 4.7, w: 2.4 }, { side: "S", at: 0.7, w: 2.9 }] },

        /* Top-right Puja + Main Balcony */
        { id: "puja", name: "Puja", dim: "Altar", x: 23.6, z: 2.6, w: 3.9, d: 4.5, kind: "puja",
          open: ["S"] },
        { id: "bal-main", name: "Main Balcony", dim: "15'-6\" × 5'-6\"", x: 27.5, z: 2.6, w: 16.4, d: 4.5, kind: "balcony",
          railSides: ["N", "E"], slides: [{ side: "S", at: 1.5, w: 12.6 }] },

        /* Living / Dining (20'-5" × 13'-0") + Recessed South Entry Vestibule */
        { id: "living", name: "Living / Dining", dim: "20'-5\" × 13'-0\"", x: 23.6, z: 7.1, w: 20.4, d: 11.0, kind: "living",
          sofaWall: "E", diningSide: "W",
          open: ["W", "S"],
          slides: [{ side: "N", at: 5.4, w: 12.6 }],
          doors: [{ side: "S", at: 15.6, w: 3.6 }] },

        /* Middle utility: Handwash Vanity + Store + Wash + Kitchen */
        { id: "vanity-c", name: "Handwash", dim: "Basin Niche", x: 13.4, z: 16.9, w: 8.2, d: 2.3, kind: "vanity",
          open: ["E"], hideLabel: true },
        { id: "store", name: "Store", dim: "8'-0\" × 3'-6\"", x: 13.4, z: 19.2, w: 8.2, d: 3.4, kind: "store",
          doors: [{ side: "E", at: 0.5, w: 2.4 }] },
        { id: "wash", name: "Wash Area", dim: "8'-0\" × 4'-9\"", x: 13.4, z: 22.6, w: 8.2, d: 4.8, kind: "wash",
          wins: [{ side: "S", at: 1.6, w: 4.6 }], doors: [{ side: "E", at: 1.0, w: 2.5 }] },
        { id: "kitchen", name: "Kitchen", dim: "12'-0\" × 9'-5\"", x: 21.6, z: 18.1, w: 12.4, d: 9.3, kind: "kitchen",
          kitchenWall: "S", sideWall: "E",
          open: ["N"], wins: [{ side: "S", at: 3.8, w: 4.8 }],
          doors: [{ side: "W", at: 1.6, w: 2.4 }, { side: "W", at: 5.5, w: 2.5 }] },

        /* Bottom-right L-wing: Recessed Entry Lobby + East Entry Porch + Bedroom 01 + Att. Toilet 1 */
        { id: "planter-lwing", name: "Side Planter", dim: "Landscape Strip", x: 31.8, z: 27.4, w: 2.2, d: 10.6, kind: "planter", hideLabel: true },
        { id: "entry-vest", name: "Entry Vestibule", dim: "Main Entry", x: 34.0, z: 18.1, w: 4.6, d: 2.6, kind: "foyer",
          open: ["N", "E"], doors: [{ side: "S", at: 0.9, w: 2.9 }], hideLabel: true },
        { id: "entry-porch", name: "Entry Porch", dim: "Corridor", x: 38.6, z: 18.1, w: 5.4, d: 2.6, kind: "foyer",
          open: ["E", "W"], doors: [{ side: "N", at: 0.6, w: 3.4 }], hideLabel: true },
        { id: "bed1", name: "Bedroom 01", dim: "10'-0\" × 12'-0\"", x: 34.0, z: 20.7, w: 10.2, d: 11.6, kind: "bedroom",
          bedWall: "E", wardWall: "W",
          wins: [{ side: "E", at: 2.8, w: 5.6 }],
          doors: [{ side: "N", at: 0.9, w: 2.9 }, { side: "S", at: 6.2, w: 2.4 }] },
        { id: "shaft-se", name: "Duct", dim: "Plumbing Shaft", x: 34.0, z: 32.3, w: 2.2, d: 5.7, kind: "shaft", hideLabel: true },
        { id: "att-t1", name: "Att. Toilet 1", dim: "8'-0\" × 4'-9\"", x: 36.2, z: 32.3, w: 8.0, d: 5.7, kind: "toilet",
          doors: [{ side: "N", at: 4.0, w: 2.4 }], wins: [{ side: "S", at: 2.4, w: 2.8 }], wcWall: "S" }
      ]
    },

    /* 5. WING C — 3 BHK (1,174 SQ.FT.) — calibrated from 11-wing-c-3bhk-1174.jpg */
    {
      id: "c-3bhk-1174",
      shortLabel: "Wing C · 1,174",
      wing: "Wing C",
      floors: "1st to 14th Floor",
      type: "3 BHK Unit Plan",
      bupArea: "1,174 SQ.FT.",
      reraArea: "1,009 SQ.FT.",
      washBalcony: "91 SQ.FT.",
      brochureImage: "assets/brochure/11-wing-c-3bhk-1174.jpg",
      sizeFt: { w: 29.0, d: 49.5 },
      entry: { x: 4.5, z: 16.4, dir: "N" },
      rooms: [
        /* Top row: Att. Toilet 1 + Bedroom 01 + planter */
        { id: "att-t1", name: "Att. Toilet 1", dim: "5'-0\" × 8'-3\"", x: 0.4, z: 0.6, w: 5.4, d: 9.0, kind: "toilet",
          doors: [{ side: "E", at: 5.2, w: 2.4 }], wins: [{ side: "W", at: 2.8, w: 2.6 }], wcWall: "W" },
        { id: "bed1", name: "Bedroom 01", dim: "14'-1\" × 10'-0\"", x: 5.8, z: 0.6, w: 14.3, d: 9.4, kind: "bedroom",
          bedWall: "N", wardWall: "W",
          wins: [{ side: "E", at: 2.2, w: 5.4 }],
          doors: [{ side: "W", at: 5.2, w: 2.4 }, { side: "S", at: 0.8, w: 2.9 }] },
        { id: "planter-ne", name: "Side Planter", dim: "Landscape Strip", x: 20.1, z: 0.6, w: 2.3, d: 9.4, kind: "planter", hideLabel: true },

        /* Recessed Entry Foyer (BLACK ARROW points NORTH from south cutout!) + Living/Dining + Balcony + Puja */
        { id: "foyer", name: "Entry Foyer", dim: "Main Door", x: 0.4, z: 10.0, w: 7.1, d: 5.6, kind: "foyer",
          doors: [{ side: "S", at: 2.4, w: 3.4 }], open: ["E"] },
        { id: "living-west", name: "Entry Hall", dim: "Open Foyer", x: 7.5, z: 10.0, w: 2.3, d: 12.0, kind: "passage",
          open: ["E", "W", "S"], hideLabel: true },
        { id: "living", name: "Living / Dining", dim: "13'-0\" × 19'-0\"", x: 9.8, z: 10.0, w: 11.1, d: 16.5, kind: "living",
          sofaWall: "N", diningSide: "S",
          open: ["W", "S"],
          slides: [{ side: "E", at: 1.6, w: 11.4 }] },
        { id: "bal-main", name: "Main Balcony", dim: "14'-0\" × 5'-6\"", x: 20.9, z: 10.0, w: 5.3, d: 13.8, kind: "balcony",
          railSides: ["E", "N", "S"], slides: [{ side: "W", at: 1.6, w: 11.4 }] },
        { id: "puja", name: "Puja", dim: "Altar", x: 20.9, z: 23.8, w: 4.0, d: 2.7, kind: "puja",
          open: ["W"] },
        { id: "planter-e", name: "Deck Planter", dim: "Landscape Strip", x: 26.2, z: 10.0, w: 2.3, d: 38.6, kind: "planter", hideLabel: true },

        /* Left service column: Store + Kitchen + Wash */
        { id: "store", name: "Store", dim: "6'-6\" × 4'-0\"", x: 0.6, z: 18.0, w: 6.9, d: 4.0, kind: "store",
          doors: [{ side: "E", at: 0.8, w: 2.4 }] },
        { id: "kitchen", name: "Kitchen", dim: "8'-9\" × 10'-0\"", x: 0.6, z: 22.0, w: 9.2, d: 9.8, kind: "kitchen",
          kitchenWall: "W", sideWall: "S",
          open: ["E"], wins: [{ side: "W", at: 2.5, w: 4.4 }],
          doors: [{ side: "S", at: 3.4, w: 2.5 }] },
        { id: "wash", name: "Wash Area", dim: "7'-0\" × 5'-0\"", x: 0.6, z: 31.8, w: 7.4, d: 5.2, kind: "wash",
          wins: [{ side: "W", at: 1.0, w: 3.0 }], doors: [{ side: "N", at: 3.4, w: 2.5 }] },

        /* Lower corridor & toilets */
        { id: "passage", name: "Passage", dim: "Hallway", x: 9.8, z: 26.5, w: 3.4, d: 11.4, kind: "passage",
          open: ["N"], hideLabel: true },
        { id: "co-toilet", name: "Common Toilet", dim: "4'-6\" × 5'-6\"", x: 5.0, z: 37.0, w: 4.8, d: 5.4, kind: "toilet",
          doors: [{ side: "E", at: 1.4, w: 2.3 }], wins: [{ side: "W", at: 1.4, w: 2.4 }], wcWall: "W" },
        { id: "att-t3", name: "Att. Toilet 3", dim: "4'-6\" × 8'-0\"", x: 5.0, z: 42.4, w: 4.8, d: 6.4, kind: "toilet",
          doors: [{ side: "E", at: 1.9, w: 2.4 }], wins: [{ side: "W", at: 1.9, w: 2.6 }], wcWall: "W" },

        /* Lower bedrooms: Bed 02 & Bed 03 */
        { id: "bed2", name: "Bedroom 02", dim: "11'-0\" × 12'-0\"", x: 13.2, z: 26.5, w: 11.4, d: 11.4, kind: "bedroom",
          bedWall: "E", wardWall: "W",
          wins: [{ side: "E", at: 2.6, w: 5.6 }],
          doors: [{ side: "W", at: 7.6, w: 2.9 }] },
        { id: "bed3", name: "Bedroom 03", dim: "14'-5\" × 11'-0\"", x: 9.8, z: 37.9, w: 14.8, d: 10.9, kind: "bedroom",
          bedWall: "E", wardWall: "S",
          wins: [{ side: "E", at: 2.5, w: 5.6 }],
          doors: [{ side: "N", at: 0.6, w: 2.9 }, { side: "W", at: 6.2, w: 2.4 }] }
      ]
    }
  ],

  /* Full upright brochure plate gallery */
  gallery: [
    { src: "assets/brochure/01-cover.jpg", title: "Brochure Cover", caption: "ĀTHA ICON — 3 & 4 BHK Luxurious Apartments & Shops" },
    { src: "assets/brochure/02-hero-perspective.jpg", title: "Twilight Exterior Perspective", caption: "Corner boulevard view showcasing Wings A, B, C & illuminated ground retail" },
    { src: "assets/brochure/03-front-elevation.jpg", title: "Front Architectural Elevation", caption: "18.00 m Wide Road frontage with chamfered balconies & 28 shops" },
    { src: "assets/brochure/04-ground-floor-plan.jpg", title: "Ground Floor Plan", caption: "28 shops, allotted car parking, common plot, multipurpose hall & Wing A/B/C foyers" },
    { src: "assets/brochure/05-first-floor-plan.jpg", title: "First Floor Plan", caption: "Open terraces, gym & amenity block alongside residential units" },
    { src: "assets/brochure/06-typical-floor-plan.jpg", title: "2nd to 14th Floor Plan", caption: "Typical residential floor plate across Wings A, B & C" },
    { src: "assets/brochure/07-wing-ab-4bhk-1455.jpg", title: "Wing A & B — 4 BHK (1,455 sq.ft.)", caption: "RERA C.A. 1,282 sq.ft. · Wash/Balcony 152 sq.ft." },
    { src: "assets/brochure/08-wing-ab-3bhk-1236.jpg", title: "Wing A & B — 3 BHK (1,236 sq.ft.)", caption: "RERA C.A. 1,085 sq.ft. · Wash/Balcony 132 sq.ft." },
    { src: "assets/brochure/09-wing-ab-3bhk-1213.jpg", title: "Wing A & B — 3 BHK (1,213 sq.ft.)", caption: "RERA C.A. 1,052 sq.ft. · Wash/Balcony 97 sq.ft." },
    { src: "assets/brochure/10-wing-c-3bhk-1222.jpg", title: "Wing C — 3 BHK (1,222 sq.ft.)", caption: "RERA C.A. 1,093 sq.ft. · Wash/Balcony 105 sq.ft." },
    { src: "assets/brochure/11-wing-c-3bhk-1174.jpg", title: "Wing C — 3 BHK (1,174 sq.ft.)", caption: "RERA C.A. 1,009 sq.ft. · Wash/Balcony 91 sq.ft." },
    { src: "assets/brochure/12-amenities-specs.jpg", title: "Amenities & Specifications", caption: "11 lifestyle amenities & 8 construction specifications" }
  ]
};
