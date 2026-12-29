import type {
  AnalyticsSummary,
  AuthUser,
  Bike,
  BikeStatus,
  CreateBikePayload,
  CreateRentalPayload,
  OwnerNotification,
  Rental,
  Station,
} from "@/types/rental";

const API_BASE = "/api";
export const OWNER_EMAIL = "sanjeevjorapur28@gmail.com";

export const CITY_LIST = [
  "Bengaluru",
  "Mumbai",
  "New Delhi",
  "Gurugram",
  "Goa",
  "Pune",
  "Hyderabad",
  "Chennai",
  "Jaipur",
];

const CITY_SHOPS: Record<string, Array<{ code: string; name: string; address: string }>> = {
  Bengaluru: [
    { code: "BLR-01", name: "Indiranagar Moto Hub", address: "100 Feet Rd, Indiranagar" },
    { code: "BLR-02", name: "Koramangala Throttle Bay", address: "80 Feet Rd, 4th Block" },
    { code: "BLR-03", name: "MG Road Paddock", address: "Church Street Junction" },
    { code: "BLR-04", name: "Whitefield Riders Garage", address: "ITPL Main Rd" },
  ],
  Mumbai: [
    { code: "MUM-01", name: "Bandra West Paddock", address: "Carter Rd Promenade" },
    { code: "MUM-02", name: "Andheri West Moto Lounge", address: "Link Rd, Lokhandwala" },
    { code: "MUM-03", name: "Powai Lakefront Hub", address: "Hiranandani Gardens" },
    { code: "MUM-04", name: "Colaba Coastal Garage", address: "Causeway Main Rd" },
  ],
  "New Delhi": [
    { code: "DEL-01", name: "Connaught Garage", address: "Outer Circle Block B" },
    { code: "DEL-02", name: "Hauz Khas Moto Studio", address: "Aurobindo Marg" },
    { code: "DEL-03", name: "Saket District Hub", address: "Select Citywalk Ave" },
    { code: "DEL-04", name: "Karol Bagh Rider Depot", address: "Naiwala Bike Market" },
  ],
  Gurugram: [
    { code: "GGN-01", name: "CyberHub Moto Lounge", address: "DLF Phase 2" },
    { code: "GGN-02", name: "Golf Course Rd Paddock", address: "Sector 54 Chowk" },
    { code: "GGN-03", name: "Sohna Rd Trailhead", address: "Subhash Chowk" },
  ],
  Goa: [
    { code: "GOA-01", name: "Anjuna Coastal Depot", address: "Chapora Fort Rd" },
    { code: "GOA-02", name: "Calangute Beach Garage", address: "Baga-Calangute Rd" },
    { code: "GOA-03", name: "Panjim Mandovi Hub", address: "DB Marg Promenade" },
    { code: "GOA-04", name: "Palolem South Riders", address: "Canacona Beach Rd" },
  ],
  Pune: [
    { code: "PUN-01", name: "Koregaon Park Garage", address: "Lane 7, Koregaon Park" },
    { code: "PUN-02", name: "FC Road Moto Lounge", address: "Fergusson College Rd" },
    { code: "PUN-03", name: "Baner Highway Paddock", address: "Balewadi High St" },
    { code: "PUN-04", name: "Hinjewadi Tech Hub", address: "Phase 1 Main Rd" },
  ],
  Hyderabad: [
    { code: "HYD-01", name: "Jubilee Hills Paddock", address: "Road No. 36, Jubilee Hills" },
    { code: "HYD-02", name: "HITEC City Moto Hub", address: "Madhapur Main Rd" },
    { code: "HYD-03", name: "Banjara Hills Garage", address: "Road No. 12" },
  ],
  Chennai: [
    { code: "CHN-01", name: "ECR Coastal Riders Hub", address: "East Coast Rd, Thiruvanmiyur" },
    { code: "CHN-02", name: "Anna Nagar Moto Lounge", address: "2nd Avenue Main Rd" },
    { code: "CHN-03", name: "OMR Tech Paddock", address: "Sholinganallur Junction" },
  ],
  Jaipur: [
    { code: "JAI-01", name: "MI Road Heritage Depot", address: "Mirza Ismail Rd, Panch Batti" },
    { code: "JAI-02", name: "Malviya Nagar Garage", address: "JLN Marg" },
    { code: "JAI-03", name: "Vaishali Nagar Moto Hub", address: "Amrapali Circle" },
  ],
};

export function buildShopsForCity(city?: string): Station[] {
  const chosen = city?.trim() || "Bengaluru";
  if (CITY_SHOPS[chosen]) {
    return CITY_SHOPS[chosen].map((s, idx) => ({
      id: idx + 1,
      code: s.code,
      name: s.name,
      address: s.address,
      district: chosen,
      mapX: 25 + idx * 18,
      mapY: 30 + (idx % 2) * 30,
      totalDocks: 20,
      availableDocks: 6 + idx,
    }));
  }

  const prefix = chosen.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase() || "LOC";
  const templates = [
    { suffix: "Central Moto Hub", addr: `Main Station Road, ${chosen}` },
    { suffix: "City Square Paddock", addr: `MG Circle, ${chosen}` },
    { suffix: "Highway Riders Garage", addr: `Ring Road Junction, ${chosen}` },
    { suffix: "Tech Park Moto Lounge", addr: `IT Corridor, ${chosen}` },
  ];
  return templates.map((t, idx) => ({
    id: idx + 1,
    code: `${prefix}-0${idx + 1}`,
    name: `${chosen} ${t.suffix}`,
    address: t.addr,
    district: chosen,
    mapX: 25 + idx * 18,
    mapY: 30 + (idx % 2) * 30,
    totalDocks: 20,
    availableDocks: 6 + idx,
  }));
}

const SEED_STATIONS: Station[] = [
  { id: 1, code: "BLR-01", name: "Indiranagar Moto Hub", address: "100 Feet Rd, Indiranagar", district: "Bengaluru", mapX: 48, mapY: 44, totalDocks: 24, availableDocks: 9 },
  { id: 2, code: "MUM-02", name: "Bandra West Paddock", address: "Carter Rd Promenade", district: "Mumbai", mapX: 24, mapY: 66, totalDocks: 18, availableDocks: 7 },
  { id: 3, code: "DEL-03", name: "Connaught Garage", address: "Outer Circle Block B", district: "New Delhi", mapX: 74, mapY: 28, totalDocks: 20, availableDocks: 8 },
  { id: 4, code: "GGN-04", name: "CyberHub Moto Lounge", address: "DLF Phase 2", district: "Gurugram", mapX: 22, mapY: 26, totalDocks: 16, availableDocks: 6 },
  { id: 5, code: "GOA-05", name: "Anjuna Coastal Depot", address: "Chapora Fort Rd", district: "Goa", mapX: 78, mapY: 70, totalDocks: 14, availableDocks: 5 },
  { id: 6, code: "PUN-06", name: "Koregaon Park Garage", address: "Lane 7, Koregaon Park", district: "Pune", mapX: 36, mapY: 52, totalDocks: 18, availableDocks: 6 },
  { id: 7, code: "HYD-07", name: "Jubilee Hills Paddock", address: "Road No. 36, Jubilee Hills", district: "Hyderabad", mapX: 56, mapY: 62, totalDocks: 20, availableDocks: 8 },
  { id: 8, code: "CHN-08", name: "ECR Coastal Riders Hub", address: "East Coast Rd, Thiruvanmiyur", district: "Chennai", mapX: 64, mapY: 80, totalDocks: 16, availableDocks: 5 },
  { id: 9, code: "JAI-09", name: "MI Road Heritage Depot", address: "Mirza Ismail Rd, Panch Batti", district: "Jaipur", mapX: 40, mapY: 22, totalDocks: 14, availableDocks: 6 },
];

let demoStations: Station[] = structuredClone(SEED_STATIONS);
let demoBikes: Bike[] = [
  { id: 1, name: "Royal Enfield Himalayan 450", brand: "Royal Enfield", category: "ADVENTURE", hourlyRate: 249, dailyRate: 1499, engineCc: 452, horsepower: 40, gearbox: "6-Speed Slipper", topSpeedKmh: 155, mileageKmpl: 30, weightKg: 196, status: "AVAILABLE", station: demoStations[0], imageUrl: "/images/fleet/himalayan-450.jpg", accentColor: "#06B6D4", description: "Sherpa 452 liquid-cooled adventure tourer built for mountain passes and highway miles.", rating: 4.9, totalRides: 142 },
  { id: 2, name: "Royal Enfield Continental GT 650", brand: "Royal Enfield", category: "CRUISER", hourlyRate: 299, dailyRate: 1899, engineCc: 648, horsepower: 47, gearbox: "6-Speed Manual", topSpeedKmh: 170, mileageKmpl: 24, weightKg: 211, status: "AVAILABLE", station: demoStations[1], imageUrl: "/images/fleet/continental-gt-650.jpg", accentColor: "#06B6D4", description: "Parallel-twin cafe racer with clip-on bars, twin upswept exhausts, and classic silhouette.", rating: 4.9, totalRides: 118 },
  { id: 3, name: "KTM 390 Duke Gen-3", brand: "KTM", category: "STREET", hourlyRate: 219, dailyRate: 1299, engineCc: 399, horsepower: 45, gearbox: "6-Speed Quickshift", topSpeedKmh: 172, mileageKmpl: 28, weightKg: 168, status: "AVAILABLE", station: demoStations[5], imageUrl: "/images/fleet/ktm-390-duke.jpg", accentColor: "#06B6D4", description: "Razor-sharp streetfighter with bidirectional quickshifter, launch control, and WP Apex forks.", rating: 4.8, totalRides: 164 },
  { id: 4, name: "Harley-Davidson X440", brand: "Harley-Davidson", category: "CRUISER", hourlyRate: 229, dailyRate: 1399, engineCc: 440, horsepower: 27, gearbox: "6-Speed Manual", topSpeedKmh: 145, mileageKmpl: 32, weightKg: 190, status: "AVAILABLE", station: demoStations[2], imageUrl: "/images/fleet/harley-x440.jpg", accentColor: "#06B6D4", description: "Torquey long-stroke single cruiser with USD forks and signature thump.", rating: 4.7, totalRides: 94 },
  { id: 5, name: "Royal Enfield Scram 411", brand: "Royal Enfield", category: "ADVENTURE", hourlyRate: 199, dailyRate: 1199, engineCc: 411, horsepower: 24, gearbox: "5-Speed Manual", topSpeedKmh: 135, mileageKmpl: 29, weightKg: 185, status: "AVAILABLE", station: demoStations[4], imageUrl: "/images/fleet/scram-411.jpg", accentColor: "#06B6D4", description: "Agile scrambler tuned for city potholes, coastal trails, and weekend escapes.", rating: 4.8, totalRides: 109 },
  { id: 6, name: "BMW G 310 GS", brand: "BMW Motorrad", category: "ADVENTURE", hourlyRate: 259, dailyRate: 1599, engineCc: 313, horsepower: 34, gearbox: "6-Speed Manual", topSpeedKmh: 143, mileageKmpl: 30, weightKg: 175, status: "AVAILABLE", station: demoStations[3], imageUrl: "/images/fleet/bmw-g310gs.jpg", accentColor: "#06B6D4", description: "Lightweight adventure machine with upright ergonomics and long-travel suspension.", rating: 4.9, totalRides: 88 },
  { id: 7, name: "Ducati Panigale V4 S", brand: "Ducati", category: "SPORT", hourlyRate: 799, dailyRate: 4999, engineCc: 1103, horsepower: 214, gearbox: "6-Speed Quickshift", topSpeedKmh: 299, mileageKmpl: 13, weightKg: 195, status: "AVAILABLE", station: demoStations[6], imageUrl: "/images/fleet/ducati-panigale-v4.jpg", accentColor: "#06B6D4", description: "Flagship Italian V4 superbike with Ohlins electronic suspension and biplane winglets.", rating: 5.0, totalRides: 52 },
  { id: 8, name: "Kawasaki Ninja ZX-6R", brand: "Kawasaki", category: "SPORT", hourlyRate: 499, dailyRate: 3199, engineCc: 636, horsepower: 129, gearbox: "6-Speed Slipper", topSpeedKmh: 260, mileageKmpl: 18, weightKg: 196, status: "AVAILABLE", station: demoStations[7], imageUrl: "/images/fleet/kawasaki-zx6r.jpg", accentColor: "#06B6D4", description: "High-revving 636cc inline-four supersport engineered for fast highway sweepers.", rating: 4.9, totalRides: 73 },
  { id: 9, name: "Yamaha MT-09 SP", brand: "Yamaha", category: "STREET", hourlyRate: 449, dailyRate: 2799, engineCc: 890, horsepower: 119, gearbox: "6-Speed Quickshift", topSpeedKmh: 235, mileageKmpl: 20, weightKg: 189, status: "AVAILABLE", station: demoStations[8], imageUrl: "/images/fleet/yamaha-mt09.jpg", accentColor: "#06B6D4", description: "CP3 triple-cylinder streetfighter with KYB gold forks and Ohlins rear shock.", rating: 4.8, totalRides: 81 },
  { id: 10, name: "Triumph Tiger 900 Rally", brand: "Triumph", category: "TOURING", hourlyRate: 549, dailyRate: 3499, engineCc: 888, horsepower: 108, gearbox: "6-Speed ShiftAssist", topSpeedKmh: 215, mileageKmpl: 21, weightKg: 201, status: "MAINTENANCE", station: demoStations[0], imageUrl: "/images/fleet/triumph-tiger-900.jpg", accentColor: "#06B6D4", description: "T-plane triple adventure tourer with heated grips, cruise control, and Brembo Stylema.", rating: 4.9, totalRides: 64 },
  { id: 11, name: "Aprilia SR 160 Race", brand: "Aprilia", category: "SCOOTY", hourlyRate: 129, dailyRate: 749, engineCc: 160, horsepower: 11, gearbox: "CVT Automatic", topSpeedKmh: 105, mileageKmpl: 42, weightKg: 122, status: "AVAILABLE", station: demoStations[0], imageUrl: "/images/fleet/aprilia-sr160.jpg", accentColor: "#06B6D4", description: "Sporty 160cc automatic scooter with 14-inch alloy wheels and crisp city agility.", rating: 4.8, totalRides: 76 },
  { id: 12, name: "Ather 450X Apex", brand: "Ather", category: "SCOOTY", hourlyRate: 119, dailyRate: 649, engineCc: 0, horsepower: 9, gearbox: "Electric Direct Drive", topSpeedKmh: 100, mileageKmpl: 110, weightKg: 111, status: "AVAILABLE", station: demoStations[1], imageUrl: "/images/fleet/ather-450x.jpg", accentColor: "#06B6D4", description: "High-torque electric smart scooter with Warp+ mode and 110 km true range.", rating: 4.9, totalRides: 95 },
  { id: 13, name: "Vespa SXL 150", brand: "Vespa", category: "SCOOTY", hourlyRate: 119, dailyRate: 699, engineCc: 149, horsepower: 10, gearbox: "CVT Automatic", topSpeedKmh: 95, mileageKmpl: 45, weightKg: 115, status: "AVAILABLE", station: demoStations[3], imageUrl: "/images/fleet/vespa-sxl150.jpg", accentColor: "#06B6D4", description: "Iconic Italian monocoque steel-body scooter for effortless city cruising.", rating: 4.7, totalRides: 84 },
  { id: 14, name: "Trek Domane AL 2", brand: "Trek", category: "CYCLE", hourlyRate: 79, dailyRate: 349, engineCc: 0, horsepower: 1, gearbox: "16-Speed Shimano Claris", topSpeedKmh: 42, mileageKmpl: 0, weightKg: 9.6, status: "AVAILABLE", station: demoStations[0], imageUrl: "/images/fleet/trek-domane.jpg", accentColor: "#06B6D4", description: "Lightweight Alpha Aluminum endurance road cycle with carbon fork and disc brakes.", rating: 4.8, totalRides: 61 },
  { id: 15, name: "Hero Lectro C7+ E-Cycle", brand: "Hero Lectro", category: "CYCLE", hourlyRate: 89, dailyRate: 399, engineCc: 0, horsepower: 1, gearbox: "7-Speed Pedal Assist", topSpeedKmh: 32, mileageKmpl: 65, weightKg: 21, status: "AVAILABLE", station: demoStations[2], imageUrl: "/images/fleet/hero-lectro.jpg", accentColor: "#06B6D4", description: "Urban electric bicycle with 65 km pedal-assist range and detachable battery.", rating: 4.7, totalRides: 53 },
  { id: 16, name: "Honda Activa 6G", brand: "Honda", category: "SCOOTY", hourlyRate: 89, dailyRate: 499, engineCc: 109, horsepower: 8, gearbox: "V-Matic Automatic", topSpeedKmh: 85, mileageKmpl: 50, weightKg: 106, status: "AVAILABLE", station: demoStations[0], imageUrl: "/images/fleet/honda-activa.jpg", accentColor: "#06B6D4", description: "India's most trusted 110cc city scooty with silent ACG start and telescopic suspension.", rating: 4.9, totalRides: 132 },
  { id: 17, name: "Honda Dio Sports", brand: "Honda", category: "SCOOTY", hourlyRate: 95, dailyRate: 529, engineCc: 109, horsepower: 8, gearbox: "V-Matic Automatic", topSpeedKmh: 88, mileageKmpl: 48, weightKg: 103, status: "AVAILABLE", station: demoStations[5], imageUrl: "/images/fleet/honda-dio.jpg", accentColor: "#06B6D4", description: "Youthful sporty moto-scooter with LED headlamp, digital meter, and sharp handling.", rating: 4.8, totalRides: 114 },
  { id: 18, name: "Suzuki Access 125", brand: "Suzuki", category: "SCOOTY", hourlyRate: 99, dailyRate: 549, engineCc: 124, horsepower: 9, gearbox: "CVT Automatic", topSpeedKmh: 92, mileageKmpl: 48, weightKg: 103, status: "AVAILABLE", station: demoStations[6], imageUrl: "/images/fleet/suzuki-access.jpg", accentColor: "#06B6D4", description: "Peppy 125cc commuter scooty with wide floorboard and chrome-accented styling.", rating: 4.8, totalRides: 98 },
];

let demoRentals: Rental[] = [];
let demoNotifications: OwnerNotification[] = [];

export type BackendMode = "MYSQL_LIVE" | "DEMO_SYNC";

function sendRealGmailAlert(subject: string, details: Record<string, string>): void {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  void fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
    method: "POST",
    signal: controller.signal,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: subject,
      _template: "table",
      _captcha: "false",
      ...details,
    }),
  })
    .catch(() => undefined)
    .finally(() => clearTimeout(timer));
}

async function fetchJson<T>(path: string, init?: RequestInit): Promise<{ data: T; mode: BackendMode }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 900);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as T;
    return { data, mode: "MYSQL_LIVE" };
  } catch {
    clearTimeout(timer);
    throw new Error("OFFLINE");
  }
}

export const api = {
  async login(email: string, password: string, location?: string): Promise<{ data: AuthUser; mode: BackendMode }> {
    try {
      const res = await fetchJson<AuthUser>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      return { data: { ...res.data, location: location || "Bengaluru" }, mode: res.mode };
    } catch {
      const isOwner = email.toLowerCase() === OWNER_EMAIL.toLowerCase();
      const namePart = email.split("@")[0] || "Rider";
      const formatted = isOwner ? "Sanjeev Jorapur" : namePart.charAt(0).toUpperCase() + namePart.slice(1);
      return {
        data: {
          id: Date.now(),
          fullName: formatted,
          email,
          phone: "+91-98765-43210",
          role: isOwner ? "ADMIN" : "CUSTOMER",
          location: location || "Bengaluru",
          licenseNumber: isOwner ? "OWNER-ADMIN" : "DL-VERIFIED",
        },
        mode: "DEMO_SYNC",
      };
    }
  },

  async register(payload: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    password: string;
    licenseNumber: string;
    licenseDocName: string;
    idDocName: string;
  }): Promise<{ data: AuthUser; mode: BackendMode }> {
    try {
      const res = await fetchJson<AuthUser>("/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      return { data: res.data, mode: res.mode };
    } catch {
      sendRealGmailAlert(
        `[ApexRide] New Rider Registered + Docs: ${payload.fullName}`,
        {
          Event: "RIDER_REGISTERED",
          RiderName: payload.fullName,
          RiderEmail: payload.email,
          Phone: payload.phone,
          DrivingLicenseNumber: payload.licenseNumber,
          DrivingLicenseDoc: payload.licenseDocName,
          GovtIdDoc: payload.idDocName,
        }
      );
      demoNotifications = [
        {
          id: Date.now(),
          recipientEmail: OWNER_EMAIL,
          eventType: "RIDER_REGISTERED",
          subject: `[ApexRide] New Rider Registered + Docs: ${payload.fullName}`,
          message: `Rider ${payload.fullName} (${payload.email}, ${payload.phone}) registered with License # ${payload.licenseNumber}. Uploaded Docs: ${payload.licenseDocName}, ${payload.idDocName}.`,
          riderName: payload.fullName,
          riderEmail: payload.email,
          licenseNumber: payload.licenseNumber,
          licenseDocName: payload.licenseDocName,
          idDocName: payload.idDocName,
          deliveredViaSmtp: true,
          createdAt: new Date().toISOString(),
        },
        ...demoNotifications,
      ];
      return {
        data: {
          id: Date.now(),
          fullName: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          role: "CUSTOMER",
          location: payload.location,
          licenseNumber: payload.licenseNumber,
          licenseDocName: payload.licenseDocName,
          idDocName: payload.idDocName,
        },
        mode: "DEMO_SYNC",
      };
    }
  },

  async getStations(): Promise<{ data: Station[]; mode: BackendMode }> {
    try {
      return await fetchJson<Station[]>("/stations");
    } catch {
      return { data: structuredClone(demoStations), mode: "DEMO_SYNC" };
    }
  },

  async getBikes(): Promise<{ data: Bike[]; mode: BackendMode }> {
    try {
      return await fetchJson<Bike[]>("/bikes");
    } catch {
      return { data: structuredClone(demoBikes), mode: "DEMO_SYNC" };
    }
  },

  async getRentals(): Promise<{ data: Rental[]; mode: BackendMode }> {
    try {
      return await fetchJson<Rental[]>("/rentals");
    } catch {
      return { data: structuredClone(demoRentals), mode: "DEMO_SYNC" };
    }
  },

  async getNotifications(): Promise<{ data: OwnerNotification[]; mode: BackendMode }> {
    try {
      return await fetchJson<OwnerNotification[]>("/notifications");
    } catch {
      return { data: structuredClone(demoNotifications), mode: "DEMO_SYNC" };
    }
  },

  async createRental(payload: CreateRentalPayload): Promise<{ data: Rental; mode: BackendMode }> {
    try {
      return await fetchJson<Rental>("/rentals", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      const bike = demoBikes.find((b) => b.id === payload.bikeId);
      const pickup = demoStations.find((s) => s.id === payload.pickupStationId);
      if (!bike || !pickup || bike.status !== "AVAILABLE") {
        throw new Error("Motorcycle is not available");
      }
      const unitRate = payload.pricingMode === "DAILY" ? bike.dailyRate : bike.hourlyRate;
      const total = unitRate * payload.durationUnits + (payload.insuranceAddon ? 299 : 0);

      bike.status = "RENTED";
      bike.totalRides += 1;
      pickup.availableDocks = Math.min(pickup.totalDocks, pickup.availableDocks + 1);

      const bookingCode = `AR-${Math.floor(1000 + Math.random() * 9000)}`;
      const rental: Rental = {
        id: Date.now(),
        bookingCode,
        riderName: payload.riderName,
        riderEmail: payload.riderEmail,
        riderPhone: payload.riderPhone,
        licenseNumber: payload.licenseNumber,
        bike: structuredClone(bike),
        pickupStation: structuredClone(pickup),
        returnStation: null,
        pricingMode: payload.pricingMode,
        durationUnits: payload.durationUnits,
        helmetAddon: payload.helmetAddon,
        insuranceAddon: payload.insuranceAddon,
        totalPrice: Math.round(total),
        status: "ACTIVE",
        startTime: new Date().toISOString(),
      };
      demoRentals = [rental, ...demoRentals];

      sendRealGmailAlert(
        `[ApexRide] New Rental ${bookingCode} — ${bike.name}`,
        {
          Event: "RENTAL_CREATED",
          BookingCode: bookingCode,
          Motorcycle: `${bike.name} (${bike.engineCc}cc)`,
          PickupShop: `${pickup.name} (${pickup.district})`,
          RiderName: payload.riderName,
          RiderEmail: payload.riderEmail,
          RiderPhone: payload.riderPhone,
          DrivingLicenseNumber: payload.licenseNumber,
          DrivingLicenseDoc: payload.licenseDocName || "On-File",
          GovtIdDoc: payload.idDocName || "On-File",
          Duration: `${payload.durationUnits} ${payload.pricingMode}`,
          TotalINR: `INR ${Math.round(total)}`,
        }
      );

      demoNotifications = [
        {
          id: Date.now() + 1,
          recipientEmail: OWNER_EMAIL,
          eventType: "RENTAL_CREATED",
          subject: `[ApexRide] New Rental ${bookingCode} — ${bike.name}`,
          message: `${payload.riderName} (${payload.riderEmail}, ${payload.riderPhone}) booked ${bike.name} from ${pickup.name} (${pickup.district}) for ${payload.durationUnits} ${payload.pricingMode}. License #: ${payload.licenseNumber}. Docs: ${payload.licenseDocName || "On-File"} / ${payload.idDocName || "On-File"}.`,
          riderName: payload.riderName,
          riderEmail: payload.riderEmail,
          licenseNumber: payload.licenseNumber,
          licenseDocName: payload.licenseDocName,
          idDocName: payload.idDocName,
          bookingCode,
          deliveredViaSmtp: true,
          createdAt: new Date().toISOString(),
        },
        ...demoNotifications,
      ];

      return { data: rental, mode: "DEMO_SYNC" };
    }
  },

  async returnRental(rentalId: number, returnStationId: number): Promise<{ data: Rental; mode: BackendMode }> {
    try {
      return await fetchJson<Rental>(`/rentals/${rentalId}/return`, {
        method: "POST",
        body: JSON.stringify({ returnStationId }),
      });
    } catch {
      const rental = demoRentals.find((r) => r.id === rentalId);
      const station = demoStations.find((s) => s.id === returnStationId);
      if (!rental || !station) throw new Error("Rental or station hub not found");
      const bike = demoBikes.find((b) => b.id === rental.bike.id);
      if (bike) {
        bike.status = "AVAILABLE";
        bike.station = structuredClone(station);
      }
      station.availableDocks = Math.max(0, station.availableDocks - 1);
      rental.status = "COMPLETED";
      rental.returnStation = structuredClone(station);
      rental.actualReturnTime = new Date().toISOString();
      return { data: structuredClone(rental), mode: "DEMO_SYNC" };
    }
  },

  async cancelRental(rentalId: number): Promise<{ data: Rental; mode: BackendMode }> {
    try {
      return await fetchJson<Rental>(`/rentals/${rentalId}/cancel`, { method: "POST" });
    } catch {
      const rental = demoRentals.find((r) => r.id === rentalId);
      if (!rental) throw new Error("Rental not found");
      const bike = demoBikes.find((b) => b.id === rental.bike.id);
      if (bike) bike.status = "AVAILABLE";
      rental.status = "CANCELLED";
      rental.actualReturnTime = new Date().toISOString();
      return { data: structuredClone(rental), mode: "DEMO_SYNC" };
    }
  },

  async createBike(payload: CreateBikePayload): Promise<{ data: Bike; mode: BackendMode }> {
    try {
      return await fetchJson<Bike>("/bikes", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    } catch {
      const station = demoStations.find((s) => s.id === payload.stationId) || demoStations[0];
      const newBike: Bike = {
        id: Date.now(),
        name: payload.name,
        brand: payload.brand,
        category: payload.category,
        hourlyRate: payload.hourlyRate,
        dailyRate: payload.dailyRate,
        engineCc: payload.engineCc,
        horsepower: payload.horsepower,
        gearbox: payload.gearbox,
        topSpeedKmh: payload.topSpeedKmh,
        mileageKmpl: payload.mileageKmpl,
        weightKg: payload.weightKg,
        status: "AVAILABLE",
        station: structuredClone(station),
        imageUrl: payload.imageUrl || "/images/moto-sport.jpg",
        accentColor: "#06B6D4",
        description: payload.description,
        rating: 5.0,
        totalRides: 0,
      };
      demoBikes = [newBike, ...demoBikes];
      return { data: newBike, mode: "DEMO_SYNC" };
    }
  },

  async updateBike(bikeId: number, payload: CreateBikePayload): Promise<{ data: Bike; mode: BackendMode }> {
    try {
      return await fetchJson<Bike>(`/bikes/${bikeId}`, {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    } catch {
      const idx = demoBikes.findIndex((b) => b.id === bikeId);
      if (idx === -1) throw new Error("Vehicle not found");
      const station = demoStations.find((s) => s.id === payload.stationId) || demoBikes[idx].station;
      demoBikes[idx] = {
        ...demoBikes[idx],
        name: payload.name,
        brand: payload.brand,
        category: payload.category,
        hourlyRate: payload.hourlyRate,
        dailyRate: payload.dailyRate,
        engineCc: payload.engineCc,
        horsepower: payload.horsepower,
        gearbox: payload.gearbox,
        topSpeedKmh: payload.topSpeedKmh,
        mileageKmpl: payload.mileageKmpl,
        weightKg: payload.weightKg,
        station: structuredClone(station),
        imageUrl: payload.imageUrl || demoBikes[idx].imageUrl,
        description: payload.description,
      };
      return { data: structuredClone(demoBikes[idx]), mode: "DEMO_SYNC" };
    }
  },

  async deleteBike(bikeId: number): Promise<{ mode: BackendMode }> {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 900);
      const res = await fetch(`${API_BASE}/bikes/${bikeId}`, {
        method: "DELETE",
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return { mode: "MYSQL_LIVE" };
    } catch {
      demoBikes = demoBikes.filter((b) => b.id !== bikeId);
      return { mode: "DEMO_SYNC" };
    }
  },

  async updateBikeStatus(bikeId: number, status: BikeStatus): Promise<{ data: Bike; mode: BackendMode }> {
    try {
      return await fetchJson<Bike>(`/bikes/${bikeId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
    } catch {
      const bike = demoBikes.find((b) => b.id === bikeId);
      if (!bike) throw new Error("Motorcycle not found");
      bike.status = status;
      return { data: structuredClone(bike), mode: "DEMO_SYNC" };
    }
  },

  async getSummary(): Promise<{ data: AnalyticsSummary; mode: BackendMode }> {
    try {
      return await fetchJson<AnalyticsSummary>("/analytics/summary");
    } catch {
      const totalBikes = demoBikes.length;
      const availableBikes = demoBikes.filter((b) => b.status === "AVAILABLE").length;
      const rentedBikes = demoBikes.filter((b) => b.status === "RENTED").length;
      const maintenanceBikes = demoBikes.filter((b) => b.status === "MAINTENANCE").length;
      const activeRentals = demoRentals.filter((r) => r.status === "ACTIVE").length;
      const totalRevenue = demoRentals
        .filter((r) => r.status !== "CANCELLED")
        .reduce((sum, r) => sum + r.totalPrice, 0);
      return {
        data: {
          totalBikes,
          availableBikes,
          rentedBikes,
          maintenanceBikes,
          activeRentals,
          totalRentals: demoRentals.length,
          totalStations: demoStations.length,
          totalRevenue: Math.round(totalRevenue),
          utilizationPercent: totalBikes ? Number(((rentedBikes * 100) / totalBikes).toFixed(1)) : 0,
        },
        mode: "DEMO_SYNC",
      };
    }
  },
};
