export const ROOMS = [
  { id: "living", name: "Living Room", color: "#10B981", accent: "#D1FAE5" },
  { id: "kitchen", name: "Kitchen", color: "#F59E0B", accent: "#FEF3C7" },
  { id: "kaceyOffice", name: "Kacey's Office", color: "#EC4899", accent: "#FCE7F3" },
  { id: "chrisOffice", name: "Chris's Office", color: "#3B82F6", accent: "#DBEAFE" },
  { id: "masterBed", name: "Main Bedroom", color: "#8B5CF6", accent: "#EDE9FE" },
  { id: "guestBath", name: "Guest Bathroom", color: "#14B8A6", accent: "#CCFBF1" },
  { id: "mainBath", name: "Main Bathroom", color: "#06B6D4", accent: "#CFFAFE" },
  { id: "wd", name: "W/D (Laundry)", color: "#64748B", accent: "#F1F5F9" },
  { id: "kaceyCloset", name: "Kacey's Office Closet", color: "#F472B6", accent: "#FCE7F3" },
  { id: "chrisCloset", name: "Chris's Office Closet", color: "#60A5FA", accent: "#DBEAFE" },
  { id: "mainCloset", name: "Main Closet", color: "#A78BFA", accent: "#EDE9FE" },
  { id: "addlCloset", name: "Add'l Closet", color: "#94A3B8", accent: "#F1F5F9" },
  { id: "balcony", name: "Balcony", color: "#34D399", accent: "#D1FAE5" },
];

export const OWNERS = ["Chris", "Kacey", "Both"];

export const FURNITURE_CATEGORIES = [
  { id: "seating", name: "Seating", icon: "🪑", items: [
    { id: "couch", name: "Couch", w: 90, h: 40, color: "#6B7280" },
    { id: "loveseat", name: "Loveseat", w: 65, h: 35, color: "#6B7280" },
    { id: "sectional", name: "Sectional Sofa", w: 100, h: 70, color: "#6B7280" },
    { id: "deskChair", name: "Desk Chair", w: 28, h: 28, color: "#4B5563" },
    { id: "loungeChair", name: "Lounge Chair", w: 38, h: 36, color: "#6B7280" },
    { id: "recliner", name: "Recliner", w: 40, h: 40, color: "#6B7280" },
    { id: "beanBag", name: "Bean Bag", w: 34, h: 34, color: "#9CA3AF", radius: "50%" },
    { id: "accentChair", name: "Accent Chair", w: 32, h: 32, color: "#6B7280" },
    { id: "highChair", name: "High Chair", w: 22, h: 22, color: "#9CA3AF" },
    { id: "gamingChair", name: "Gaming Chair", w: 30, h: 30, color: "#4B5563" },
  ]},
  { id: "tables", name: "Tables", icon: "🪵", items: [
    { id: "officeDesk", name: "Office Desk", w: 72, h: 36, color: "#92400E" },
    { id: "lDesk", name: "L-Shaped Desk", w: 72, h: 60, color: "#92400E" },
    { id: "standingDesk", name: "Standing Desk", w: 60, h: 30, color: "#78350F" },
    { id: "coffeeTable", name: "Coffee Table", w: 54, h: 28, color: "#A16207" },
    { id: "diningTable", name: "Dining Table", w: 60, h: 40, color: "#92400E" },
    { id: "nightstand", name: "Nightstand", w: 22, h: 20, color: "#A16207" },
    { id: "sideTable", name: "Side Table", w: 22, h: 22, color: "#A16207" },
    { id: "consoleTable", name: "Console Table", w: 54, h: 18, color: "#92400E" },
    { id: "tvConsole", name: "TV Console", w: 60, h: 18, color: "#78350F" },
  ]},
  { id: "displayCases", name: "Display Cases", icon: "🏆", items: [
    { id: "smallDisplay", name: "Small Display", w: 30, h: 18, color: "#7C3AED" },
    { id: "glassDisplay", name: "Glass Display", w: 36, h: 20, color: "#7C3AED" },
    { id: "tallDisplay", name: "Tall Display", w: 32, h: 16, color: "#6D28D9" },
    { id: "shelfDisplay", name: "Shelf Display", w: 48, h: 14, color: "#7C3AED" },
    { id: "cornerDisplay", name: "Corner Display", w: 28, h: 28, color: "#6D28D9" },
    { id: "wallDisplay", name: "Wall-Mount Display", w: 40, h: 10, color: "#7C3AED" },
    { id: "curio", name: "Curio Cabinet", w: 34, h: 18, color: "#6D28D9" },
    { id: "detolf", name: "Detolf / IKEA Case", w: 20, h: 20, color: "#7C3AED" },
  ]},
  { id: "beds", name: "Beds", icon: "🛏️", items: [
    { id: "kingBed", name: "King Bed", w: 80, h: 84, color: "#1E40AF" },
    { id: "queenBed", name: "Queen Bed", w: 68, h: 84, color: "#1E40AF" },
    { id: "fullBed", name: "Full Bed", w: 58, h: 80, color: "#2563EB" },
    { id: "twinBed", name: "Twin Bed", w: 44, h: 80, color: "#2563EB" },
    { id: "daybed", name: "Daybed", w: 44, h: 80, color: "#3B82F6" },
  ]},
  { id: "storage", name: "Storage", icon: "📦", items: [
    { id: "dresser", name: "Dresser", w: 54, h: 22, color: "#78350F" },
    { id: "tallDresser", name: "Tall Dresser", w: 36, h: 20, color: "#78350F" },
    { id: "bookshelf", name: "Bookshelf", w: 40, h: 14, color: "#92400E" },
    { id: "filingCabinet", name: "Filing Cabinet", w: 20, h: 24, color: "#6B7280" },
    { id: "wardrobe", name: "Wardrobe", w: 48, h: 26, color: "#78350F" },
    { id: "storageBin", name: "Storage Bin", w: 24, h: 18, color: "#9CA3AF" },
    { id: "closetOrg", name: "Closet Organizer", w: 44, h: 20, color: "#78350F" },
  ]},
  { id: "electronics", name: "Electronics", icon: "🖥️", items: [
    { id: "tvStand", name: "TV / Monitor Stand", w: 54, h: 18, color: "#1F2937" },
    { id: "tv65", name: '65" TV (wall)', w: 58, h: 6, color: "#111827" },
    { id: "computerSetup", name: "Computer Setup", w: 30, h: 24, color: "#374151" },
    { id: "monitor", name: "Monitor", w: 24, h: 8, color: "#1F2937" },
    { id: "printer", name: "Printer", w: 22, h: 18, color: "#4B5563" },
    { id: "speakers", name: "Speakers", w: 16, h: 12, color: "#1F2937" },
    { id: "console", name: "Game Console", w: 18, h: 14, color: "#374151" },
  ]},
  { id: "kitchenItems", name: "Kitchen Items", icon: "🍳", items: [
    { id: "diningSet", name: "Dining Set (4)", w: 50, h: 50, color: "#92400E" },
    { id: "barCart", name: "Bar Cart", w: 28, h: 18, color: "#A16207" },
    { id: "kitchenIsland", name: "Kitchen Island", w: 48, h: 28, color: "#78350F" },
    { id: "microwave", name: "Microwave Cart", w: 26, h: 18, color: "#6B7280" },
  ]},
  { id: "misc", name: "Miscellaneous", icon: "🏠", items: [
    { id: "rug", name: "Area Rug", w: 70, h: 50, color: "#D97706", opacity: 0.35 },
    { id: "smallRug", name: "Small Rug", w: 40, h: 30, color: "#D97706", opacity: 0.35 },
    { id: "plant", name: "Plant / Planter", w: 18, h: 18, color: "#059669", radius: "50%" },
    { id: "lamp", name: "Floor Lamp", w: 14, h: 14, color: "#FBBF24", radius: "50%" },
    { id: "mirror", name: "Mirror", w: 30, h: 8, color: "#93C5FD" },
    { id: "shoeRack", name: "Shoe Rack", w: 36, h: 14, color: "#78350F" },
    { id: "catTree", name: "Cat Tree", w: 24, h: 24, color: "#A16207" },
    { id: "trashCan", name: "Trash Can", w: 14, h: 14, color: "#6B7280", radius: "50%" },
  ]},
];

export const DEFAULT_MOVE_TASKS = [
  { phase: "before", phaseLabel: "2-4 Weeks Before", phaseColor: "#3B82F6", phaseIcon: "📅", tasks: [
    { name: "Forward mail — submit USPS change of address", owner: "Both" },
    { name: "Schedule movers or reserve moving truck", owner: "Chris" },
    { name: "Get renter's insurance for new apartment", owner: "Both" },
    { name: "Notify current landlord of move-out date", owner: "Both" },
    { name: "Transfer electric service to new address", owner: "Chris" },
    { name: "Transfer gas service to new address", owner: "Chris" },
    { name: "Transfer water/trash service to new address", owner: "Chris" },
    { name: "Schedule internet setup at new apartment", owner: "Chris" },
    { name: "Order packing supplies (boxes, tape, bubble wrap)", owner: "Kacey" },
    { name: "Start packing non-essential items", owner: "Both" },
    { name: "Donate or sell items you won't be taking", owner: "Both" },
    { name: "Measure doorways & halls at new apartment", owner: "Chris" },
    { name: "Request time off work for move day", owner: "Both" },
  ]},
  { phase: "week", phaseLabel: "Move Week", phaseColor: "#F59E0B", phaseIcon: "⚡", tasks: [
    { name: "Confirm movers / truck reservation", owner: "Chris" },
    { name: "Pack essentials overnight bag (toiletries, chargers, clothes)", owner: "Both" },
    { name: "Clean out refrigerator & defrost freezer", owner: "Kacey" },
    { name: "Disassemble large furniture", owner: "Chris" },
    { name: "Verify all boxes are labeled with room & contents", owner: "Both" },
    { name: "Backup important computer files", owner: "Both" },
    { name: "Take photos of electronics wiring before unplugging", owner: "Chris" },
    { name: "Pack a toolbox for move day (screwdrivers, wrench, etc.)", owner: "Chris" },
    { name: "Confirm new apartment key pickup time", owner: "Both" },
    { name: "Notify friends/family of new address", owner: "Kacey" },
  ]},
  { phase: "day", phaseLabel: "Move Day", phaseColor: "#DC2626", phaseIcon: "🚚", tasks: [
    { name: "Do final walkthrough of old apartment", owner: "Both" },
    { name: "Take dated photos of old apartment (for deposit)", owner: "Kacey" },
    { name: "Check every closet, cabinet & drawer is empty", owner: "Both" },
    { name: "Turn in old apartment keys", owner: "Both" },
    { name: "Pick up new apartment keys", owner: "Both" },
    { name: "Supervise movers loading the truck", owner: "Chris" },
    { name: "Do walkthrough of new apartment before unloading", owner: "Kacey" },
    { name: "Take dated photos of new apartment condition", owner: "Kacey" },
    { name: "Verify all utilities are working at new place", owner: "Chris" },
    { name: "Direct movers — boxes to correct rooms", owner: "Both" },
    { name: "Set up beds first so you can sleep tonight", owner: "Both" },
    { name: "Unpack essentials bag", owner: "Both" },
  ]},
  { phase: "after", phaseLabel: "First Week After", phaseColor: "#10B981", phaseIcon: "🏡", tasks: [
    { name: "Set up internet / wifi", owner: "Chris" },
    { name: "Unpack kitchen essentials", owner: "Kacey" },
    { name: "Unpack bathroom essentials", owner: "Both" },
    { name: "Update address on driver's license / ID", owner: "Both" },
    { name: "Update address with bank & credit cards", owner: "Both" },
    { name: "Update address on Amazon & other delivery services", owner: "Both" },
    { name: "Update voter registration", owner: "Both" },
    { name: "Update address with employer / HR", owner: "Both" },
    { name: "Find trash & recycling schedule for new area", owner: "Kacey" },
    { name: "Locate nearest grocery store, pharmacy, urgent care", owner: "Kacey" },
    { name: "Test all smoke detectors & CO detectors", owner: "Chris" },
    { name: "Change air filters", owner: "Chris" },
    { name: "Meet the neighbors", owner: "Both" },
    { name: "Explore the area — find your new spots!", owner: "Both" },
  ]},
];

/*
  ══════════════════════════════════════════════════════
  FLOOR PLAN — Based on Kacey's hand-drawn layout
  ══════════════════════════════════════════════════════

  Top-down view (matching Kacey's labeled drawing):

            [Balcony]  [Kacey Off.
                        Closet]
  ┌──────────┬── · ──┬──── · ────┬──────────────┐
  │          │       │           │              │
  │  Living  │ Pntry │  Kacey    │   Chris      │
  │  Room    │  [X]  │  Office   │   Office     │
  │          │       │           │              │
  │          ├───────┤─── · ─────┤       ┌──────┬──────┐
  │          │       │           │       │Chris │ Main │
  │          │ Guest │  hallway  │       │Off.  │Closet│
  │          │ Bath  │           │       │Closet│      │
  │          │       │     · · · ├───────┤── · ─┴──────┤
  ├──────────┤───────┼─────┬─────┤                     │
  │          │       │ W/D │Add'l│   Main Bedroom      │
  │          │       │     │Clst │                     │
  │ Kitchen  │       ├─────┴─────┤── · ────────────────┤
  │          │  Main Bathroom    │                     │
  │          │                   │                     │
  └──────────┼── · ──┴───────────┴─────────────────────┘
             ↑ Entrance

  · = door/opening (red marks in Kacey's drawing)
*/

export const FPW = 845;
export const FPH = 730;

export const PLAN_ROOMS = [
  // ── Top section ──
  { id: "living", x: 5, y: 60, w: 280, h: 345 },
  { id: "balcony", x: 235, y: 5, w: 108, h: 57 },
  { id: "kaceyCloset", x: 396, y: 5, w: 90, h: 58 },
  { id: "kaceyOffice", x: 290, y: 60, w: 196, h: 200 },
  { id: "chrisOffice", x: 490, y: 60, w: 243, h: 265 },

  // ── Pantry (decorative X area) ──
  { id: "pantry", x: 282, y: 148, w: 36, h: 115, label: "Pantry", noInteract: true },

  // ── Middle section ──
  { id: "guestBath", x: 322, y: 265, w: 164, h: 130 },
  { id: "chrisCloset", x: 624, y: 328, w: 106, h: 100 },
  { id: "mainCloset", x: 734, y: 328, w: 107, h: 100 },

  // ── Hallway (open area, decorative) ──
  { id: "hallway", x: 490, y: 265, w: 130, h: 160, label: "Hallway", noInteract: true },

  // ── Lower middle ──
  { id: "wd", x: 322, y: 430, w: 110, h: 82 },
  { id: "addlCloset", x: 436, y: 430, w: 92, h: 82 },

  // ── Bottom section ──
  { id: "kitchen", x: 5, y: 510, w: 210, h: 214 },
  { id: "mainBath", x: 322, y: 520, w: 206, h: 168 },
  { id: "masterBed", x: 532, y: 430, w: 309, h: 264 },

  // ── Entrance ──
  { id: "entrance", x: 218, y: 690, w: 100, h: 34, label: "Entrance ↑", noInteract: true },
];

export const WALLS = [
  // ═══ OUTER WALLS ═══

  // Top wall — left section (left edge to balcony)
  { x1: 0, y1: 60, x2: 235, y2: 60 },
  // Balcony box
  { x1: 235, y1: 60, x2: 235, y2: 5 },
  { x1: 235, y1: 5, x2: 343, y2: 5 },
  { x1: 343, y1: 5, x2: 343, y2: 60 },
  // Top wall — between balcony and Kacey closet
  { x1: 343, y1: 60, x2: 396, y2: 60 },
  // Kacey closet box
  { x1: 396, y1: 60, x2: 396, y2: 5 },
  { x1: 396, y1: 5, x2: 486, y2: 5 },
  { x1: 486, y1: 5, x2: 486, y2: 60 },
  // Top wall — right section (Kacey closet to right edge)
  { x1: 486, y1: 60, x2: 737, y2: 60 },

  // Right wall — Chris office top section
  { x1: 737, y1: 60, x2: 737, y2: 325 },
  // Step out to closets
  { x1: 737, y1: 325, x2: 845, y2: 325 },
  // Closet protrusion right wall
  { x1: 845, y1: 325, x2: 845, y2: 430 },
  // Step back in at main bedroom level
  // Actually main bedroom extends to same right edge
  { x1: 845, y1: 430, x2: 845, y2: 698 },

  // Bottom wall — right section
  { x1: 845, y1: 698, x2: 322, y2: 698 },
  // Bottom wall — gap for entrance
  { x1: 218, y1: 728, x2: 0, y2: 728 },
  // Actually the kitchen protrudes down. Let me adjust.
  // Bottom of main bath / main bed
  // Bottom of kitchen
  { x1: 218, y1: 698, x2: 218, y2: 728 },
  { x1: 318, y1: 698, x2: 318, y2: 728 },
  { x1: 318, y1: 728, x2: 218, y2: 728 },

  // Left wall — kitchen section
  { x1: 0, y1: 728, x2: 0, y2: 60 },

  // ═══ INTERIOR WALLS ═══

  // Living room right wall (with pantry area)
  { x1: 288, y1: 60, x2: 288, y2: 145 },
  // Pantry area
  { x1: 288, y1: 145, x2: 318, y2: 145 },
  { x1: 318, y1: 145, x2: 318, y2: 262 },
  { x1: 288, y1: 262, x2: 288, y2: 405 },

  // Living room bottom wall (gap for doorway to hallway/kitchen)
  { x1: 0, y1: 405, x2: 100, y2: 405 },
  { x1: 145, y1: 405, x2: 288, y2: 405 },

  // Kacey office / Chris office divider
  { x1: 488, y1: 60, x2: 488, y2: 155 },
  // Gap for door between Kacey office and Chris office area
  { x1: 488, y1: 195, x2: 488, y2: 262 },

  // Kacey office bottom wall (gap for door to hallway)
  { x1: 318, y1: 262, x2: 380, y2: 262 },
  { x1: 420, y1: 262, x2: 488, y2: 262 },

  // Balcony door (gap in balcony bottom wall)
  // already covered by main top wall gap — balcony opens from top of living/Kacey area

  // Kacey closet door (gap in closet bottom wall)
  // Gap between x=420 and x=460 in the top wall at y=60
  // Actually the closet bottom wall IS the top wall — the gap is at y=60

  // Guest bathroom walls
  { x1: 318, y1: 262, x2: 318, y2: 398 },
  { x1: 318, y1: 398, x2: 488, y2: 398 },
  // Guest bath right wall (gap for door)
  { x1: 488, y1: 262, x2: 488, y2: 310 },
  { x1: 488, y1: 350, x2: 488, y2: 398 },

  // Chris office bottom wall (gap for door)
  { x1: 488, y1: 328, x2: 560, y2: 328 },
  { x1: 600, y1: 328, x2: 624, y2: 328 },

  // Chris office closet / main closet divider
  { x1: 734, y1: 325, x2: 734, y2: 430 },

  // Main closet bottom wall (gap for door into main bedroom)
  { x1: 624, y1: 430, x2: 690, y2: 430 },
  { x1: 734, y1: 430, x2: 745, y2: 430 },
  // Chris closet bottom
  { x1: 624, y1: 430, x2: 624, y2: 328 },

  // Main closet right is outer wall (already drawn)
  // Door gap in main closet bottom wall
  { x1: 790, y1: 430, x2: 845, y2: 430 },

  // W/D walls
  { x1: 318, y1: 428, x2: 318, y2: 515 },
  { x1: 318, y1: 515, x2: 530, y2: 515 },
  // W/D top wall (gap for door)
  { x1: 318, y1: 428, x2: 370, y2: 428 },
  { x1: 410, y1: 428, x2: 530, y2: 428 },
  // W/D / Add'l closet divider
  { x1: 434, y1: 428, x2: 434, y2: 515 },

  // Hallway to main bedroom (gap for door)
  { x1: 530, y1: 398, x2: 530, y2: 440 },
  { x1: 530, y1: 484, x2: 530, y2: 515 },

  // Kitchen walls
  { x1: 0, y1: 510, x2: 218, y2: 510 },
  { x1: 218, y1: 510, x2: 218, y2: 698 },

  // Main bathroom walls
  { x1: 318, y1: 515, x2: 318, y2: 698 },
  // Main bath right wall (gap for door)
  { x1: 530, y1: 515, x2: 530, y2: 600 },
  { x1: 530, y1: 644, x2: 530, y2: 698 },

  // Entrance walls
  { x1: 218, y1: 698, x2: 218, y2: 728 },
  { x1: 318, y1: 698, x2: 318, y2: 728 },
];

export const DOORS = [
  // Balcony door (top of living room area)
  { x: 270, y: 56, w: 40, h: 7, label: "Balcony Door" },
  // Kacey closet door
  { x: 420, y: 56, w: 36, h: 7, label: "Kacey Closet Door" },
  // Kacey office to hallway
  { x: 382, y: 258, w: 36, h: 7, label: "Kacey Office Door" },
  // Kacey/Chris office passage
  { x: 484, y: 157, w: 7, h: 36, label: "Office Passage" },
  // Guest bathroom door
  { x: 484, y: 312, w: 7, h: 36, label: "Guest Bath Door" },
  // Chris office door
  { x: 562, y: 324, w: 36, h: 7, label: "Chris Office Door" },
  // W/D door
  { x: 372, y: 424, w: 36, h: 7, label: "W/D Door" },
  // Add'l closet door
  { x: 450, y: 424, w: 36, h: 7, label: "Add'l Closet Door" },
  // Main closet door
  { x: 747, y: 426, w: 40, h: 7, label: "Main Closet Door" },
  // Main bedroom door
  { x: 526, y: 442, w: 7, h: 40, label: "Master Bed Door" },
  // Main bathroom door
  { x: 526, y: 602, w: 7, h: 40, label: "Main Bath Door" },
  // Living room to kitchen/hall
  { x: 102, y: 401, w: 40, h: 7, label: "Living Room Door" },
  // Entrance door
  { x: 248, y: 724, w: 46, h: 7, label: "Front Entrance" },
];

export const GRID_SIZE = 10;

export const genId = () => Math.random().toString(36).slice(2, 9);
export const roomById = (id) => ROOMS.find((r) => r.id === id);
