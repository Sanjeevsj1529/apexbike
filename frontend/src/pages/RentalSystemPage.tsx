import { useMemo, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  CheckCircle2,
  Database,
  FileText,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  User as UserIcon,
  Wrench,
  XCircle,
  Zap,
} from "lucide-react";
import { Dialog } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type {
  AnalyticsSummary,
  AuthUser,
  Bike,
  BikeCategory,
  BikeStatus,
  CreateBikePayload,
  CreateRentalPayload,
  OwnerNotification,
  PricingMode,
  Rental,
  Station,
} from "@/types/rental";
import { OWNER_EMAIL, type BackendMode } from "@/services/api";
import { formatCurrency } from "@/lib/utils";

type SystemTab = "fleet" | "rides" | "stations" | "admin";

interface RentalSystemPageProps {
  bikes: Bike[];
  stations: Station[];
  rentals: Rental[];
  notifications: OwnerNotification[];
  summary: AnalyticsSummary;
  backendMode: BackendMode;
  user: AuthUser | null;
  initialCategory?: BikeCategory | "ALL";
  initialStationId?: number | "ALL";
  onBackToLanding: () => void;
  onLogout: () => void;
  onOpenLogin: () => void;
  onCreateRental: (payload: CreateRentalPayload) => Promise<Rental>;
  onReturnRental: (rentalId: number, returnStationId: number) => Promise<void>;
  onCancelRental: (rentalId: number) => Promise<void>;
  onCreateBike: (payload: CreateBikePayload) => Promise<void>;
  onUpdateBike: (bikeId: number, payload: CreateBikePayload) => Promise<void>;
  onDeleteBike: (bikeId: number) => Promise<void>;
  onToggleBikeStatus: (bikeId: number, status: BikeStatus) => Promise<void>;
}

const CATEGORIES: Array<BikeCategory | "ALL"> = [
  "ALL",
  "ADVENTURE",
  "CRUISER",
  "STREET",
  "SPORT",
  "TOURING",
  "SCOOTY",
  "CYCLE",
];

export function RentalSystemPage({
  bikes,
  stations,
  rentals,
  notifications,
  summary,
  backendMode,
  user,
  initialCategory = "ALL",
  initialStationId = "ALL",
  onBackToLanding,
  onLogout,
  onOpenLogin,
  onCreateRental,
  onReturnRental,
  onCancelRental,
  onCreateBike,
  onUpdateBike,
  onDeleteBike,
  onToggleBikeStatus,
}: RentalSystemPageProps) {
  const [activeTab, setActiveTab] = useState<SystemTab>("fleet");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<BikeCategory | "ALL">(initialCategory);
  const [stationFilter, setStationFilter] = useState<number | "ALL">(initialStationId);
  const [availableOnly, setAvailableOnly] = useState(false);

  // Booking Modal State (empty by default with instructional placeholders)
  const [bookingBike, setBookingBike] = useState<Bike | null>(null);
  const [riderName, setRiderName] = useState("");
  const [riderEmail, setRiderEmail] = useState("");
  const [riderPhone, setRiderPhone] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [pricingMode, setPricingMode] = useState<PricingMode>("DAILY");
  const [durationUnits, setDurationUnits] = useState(2);
  const [helmetAddon, setHelmetAddon] = useState(true);
  const [insuranceAddon, setInsuranceAddon] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedRental, setConfirmedRental] = useState<Rental | null>(null);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // Return Modal State
  const [returningRental, setReturningRental] = useState<Rental | null>(null);
  const [returnStationId, setReturnStationId] = useState<number>(stations[0]?.id ?? 1);

  // Admin Add / Edit Motorcycle Modal (Full CRUD)
  const [addBikeOpen, setAddBikeOpen] = useState(false);
  const [editingBikeId, setEditingBikeId] = useState<number | null>(null);
  const [newBike, setNewBike] = useState<CreateBikePayload>({
    name: "",
    brand: "Royal Enfield",
    category: "ADVENTURE",
    hourlyRate: 249,
    dailyRate: 1499,
    engineCc: 452,
    horsepower: 40,
    gearbox: "6-Speed Manual",
    topSpeedKmh: 155,
    mileageKmpl: 30,
    weightKg: 196,
    stationId: stations[0]?.id ?? 1,
    imageUrl: "/images/moto-adventure.jpg",
    accentColor: "#06B6D4",
    description: "",
  });

  const filteredBikes = useMemo(() => {
    return bikes.filter((b) => {
      if (categoryFilter !== "ALL" && b.category !== categoryFilter) return false;
      if (stationFilter !== "ALL" && b.station?.id !== stationFilter) return false;
      if (availableOnly && b.status !== "AVAILABLE") return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!b.name.toLowerCase().includes(q) && !b.brand.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [bikes, categoryFilter, stationFilter, availableOnly, search]);

  const activeRentals = rentals.filter((r) => r.status === "ACTIVE");

  const bookingTotal = bookingBike
    ? (pricingMode === "DAILY" ? bookingBike.dailyRate : bookingBike.hourlyRate) * durationUnits +
      (insuranceAddon ? 299 : 0)
    : 0;

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingBike) return;
    setSubmitting(true);
    setBookingError(null);
    try {
      const created = await onCreateRental({
        bikeId: bookingBike.id,
        pickupStationId: bookingBike.station.id,
        riderName,
        riderEmail,
        riderPhone,
        licenseNumber,
        licenseDocName: user?.licenseDocName || "License-Verified.pdf",
        idDocName: user?.idDocName || "GovtID-Verified.pdf",
        pricingMode,
        durationUnits,
        helmetAddon,
        insuranceAddon,
      });
      setConfirmedRental(created);
      setBookingBike(null);
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : "Failed to create booking");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddBikeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBike.name.trim()) return;
    const imageMap: Record<BikeCategory, string> = {
      SPORT: "/images/moto-sport.jpg",
      CRUISER: "/images/moto-cruiser.jpg",
      STREET: "/images/moto-naked.jpg",
      ADVENTURE: "/images/moto-adventure.jpg",
      TOURING: "/images/moto-adventure.jpg",
      SCOOTY: "/images/moto-scooty.jpg",
      CYCLE: "/images/moto-cycle.jpg",
    };
    const payload: CreateBikePayload = { ...newBike, imageUrl: editingBikeId ? newBike.imageUrl : imageMap[newBike.category] };
    if (editingBikeId !== null) {
      await onUpdateBike(editingBikeId, payload);
    } else {
      await onCreateBike(payload);
    }
    setAddBikeOpen(false);
    setEditingBikeId(null);
    setNewBike((prev) => ({ ...prev, name: "", description: "" }));
  };

  const openEditBike = (bike: Bike) => {
    setEditingBikeId(bike.id);
    setNewBike({
      name: bike.name,
      brand: bike.brand,
      category: bike.category,
      hourlyRate: bike.hourlyRate,
      dailyRate: bike.dailyRate,
      engineCc: bike.engineCc,
      horsepower: bike.horsepower,
      gearbox: bike.gearbox,
      topSpeedKmh: bike.topSpeedKmh,
      mileageKmpl: bike.mileageKmpl,
      weightKg: bike.weightKg,
      stationId: bike.station?.id ?? (stations[0]?.id ?? 1),
      imageUrl: bike.imageUrl,
      accentColor: bike.accentColor,
      description: bike.description,
    });
    setAddBikeOpen(true);
  };

  const statusPill = (status: BikeStatus) => {
    if (status === "AVAILABLE") {
      return (
        <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-300">
          Ready
        </span>
      );
    }
    if (status === "RENTED") {
      return (
        <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-cyan-300">
          On Ride
        </span>
      );
    }
    return (
      <span className="rounded-full border border-amber-400/40 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
        Service
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-[#060B14] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#060B14]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToLanding}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:border-cyan-400/40 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-400 text-slate-950">
                <Zap className="h-3.5 w-3.5 fill-slate-950" />
              </div>
              <span className="text-sm font-extrabold tracking-[0.18em] uppercase text-white">
                APEXRIDE
              </span>
            </div>
          </div>

          <nav className="flex items-center rounded-full border border-white/10 bg-[#0B1320] p-1">
            {[
              { id: "fleet" as SystemTab, label: "Fleet" },
              { id: "rides" as SystemTab, label: `My Rides (${activeRentals.length})` },
              { id: "stations" as SystemTab, label: "Station Hubs" },
              { id: "admin" as SystemTab, label: "Admin" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-cyan-400 text-slate-950"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                backendMode === "MYSQL_LIVE"
                  ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                  : "border-cyan-400/30 bg-cyan-950/50 text-cyan-300"
              }`}
            >
              <Database className="h-3 w-3" />
              {backendMode === "MYSQL_LIVE" ? "Java + MySQL Live" : "Demo Sync Mode"}
            </span>
            {user ? (
              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-red-400/40 hover:text-red-300 cursor-pointer"
              >
                <UserIcon className="h-3.5 w-3.5 text-cyan-400" />
                <span className="hidden md:inline">{user.fullName}</span>
                <LogOut className="h-3.5 w-3.5 text-slate-400" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                className="rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-bold text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 cursor-pointer"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* TAB 1: MOTORCYCLE FLEET */}
        {activeTab === "fleet" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0B1320] p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search Himalayan, Duke 390, Ducati..."
                  className="pl-10 rounded-full border-white/10 bg-[#060B14] text-white placeholder:text-slate-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                      categoryFilter === cat
                        ? "bg-cyan-400 text-slate-950"
                        : "bg-white/5 text-slate-400 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={stationFilter}
                  onChange={(e) => setStationFilter(e.target.value === "ALL" ? "ALL" : Number(e.target.value))}
                  className="h-10 rounded-full border border-white/10 bg-[#060B14] px-4 text-xs font-medium text-slate-200"
                >
                  <option value="ALL">All Hubs</option>
                  {stations.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.district} — {s.name}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setAvailableOnly((v) => !v)}
                  className={`h-10 rounded-full border px-4 text-xs font-bold uppercase cursor-pointer ${
                    availableOnly
                      ? "border-cyan-400 bg-cyan-400/15 text-cyan-300"
                      : "border-white/10 bg-[#060B14] text-slate-400"
                  }`}
                >
                  Available
                </button>
              </div>
            </div>

            {filteredBikes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#0B1320] p-12 text-center">
                <p className="text-lg font-bold text-white">No motorcycles match your filters</p>
                <button
                  type="button"
                  onClick={() => {
                    setCategoryFilter("ALL");
                    setStationFilter("ALL");
                    setAvailableOnly(false);
                    setSearch("");
                  }}
                  className="mt-4 rounded-full border border-white/15 px-5 py-2 text-xs font-bold uppercase text-cyan-400 cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBikes.map((bike, idx) => (
                  <div
                    key={bike.id}
                    className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0B1320] transition-all duration-300 hover:border-cyan-400/40"
                  >
                    <div>
                      <div className="relative h-52 overflow-hidden bg-slate-950">
                        <img
                          src={bike.imageUrl}
                          alt={bike.name}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320] via-transparent to-black/30" />
                        <span className="absolute top-3.5 left-4 font-mono text-xs text-white/80">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="absolute top-3 right-3">{statusPill(bike.status)}</div>
                        <span className="absolute bottom-3 left-4 rounded-full border border-cyan-400/30 bg-[#060B14]/80 px-3 py-0.5 text-[10px] font-bold tracking-widest text-cyan-300 uppercase">
                          {bike.category}
                        </span>
                        <span className="absolute bottom-3 right-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {bike.rating.toFixed(1)}
                        </span>
                      </div>

                      <div className="p-5 space-y-2">
                        <h3 className="text-lg font-bold text-white">{bike.name}</h3>
                        <p className="text-xs text-slate-400">
                          {bike.engineCc > 0
                            ? `${bike.engineCc}cc • ${bike.horsepower} BHP • ${bike.mileageKmpl} km/l • ${bike.gearbox}`
                            : `${bike.gearbox} • ${bike.mileageKmpl > 0 ? `${bike.mileageKmpl} km range` : `${bike.weightKg} kg`}`}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 pt-1">
                          <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                          {bike.station?.name} ({bike.station?.district})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/5 px-5 py-4">
                      <div>
                        <span className="text-lg font-extrabold text-cyan-400">
                          {formatCurrency(bike.dailyRate)}
                        </span>
                        <span className="text-xs text-slate-400"> / day</span>
                      </div>
                      <button
                        type="button"
                        disabled={bike.status !== "AVAILABLE"}
                        onClick={() => {
                          setBookingBike(bike);
                          setBookingError(null);
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-xs font-extrabold tracking-wider text-slate-950 uppercase transition-colors hover:bg-cyan-300 disabled:bg-white/10 disabled:text-slate-500 cursor-pointer"
                      >
                        {bike.status === "AVAILABLE" ? (
                          <>
                            Choose <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          bike.status
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY RIDES */}
        {activeTab === "rides" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-white">Your Rentals & Ride History</h1>
                <p className="text-xs text-slate-400">
                  Pay at the station on pickup. Return to any ApexRide hub.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("fleet")}
                className="rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-extrabold uppercase text-slate-950 cursor-pointer"
              >
                + Rent Another Bike
              </button>
            </div>

            {rentals.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-white/15 bg-[#0B1320] p-12 text-center space-y-3">
                <p className="text-lg font-bold text-white">No rides booked yet</p>
                <p className="text-xs text-slate-400">
                  Pick a motorcycle from the fleet to create your first booking.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("fleet")}
                  className="mt-2 rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-extrabold uppercase text-slate-950 cursor-pointer"
                >
                  Browse Motorcycles
                </button>
              </div>
            ) : (
              <div className="grid gap-4">
                {rentals.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0B1320] p-5 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-cyan-400 px-3 py-0.5 font-mono font-bold text-slate-950">
                        {r.bookingCode}
                      </span>
                      <span className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                        {r.status}
                      </span>
                      <span className="text-slate-400">
                        {r.pricingMode} • {r.durationUnits} {r.pricingMode === "DAILY" ? "day(s)" : "hr(s)"}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {r.bike?.name}{" "}
                      <span className="text-xs font-normal text-slate-400">— {r.riderName}</span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      Pickup: <strong className="text-slate-200">{r.pickupStation?.name}</strong>
                      {r.returnStation && (
                        <>
                          {" "}
                          → Returned: <strong className="text-slate-200">{r.returnStation.name}</strong>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-right mr-2">
                      <span className="block text-[10px] uppercase text-slate-400">Total</span>
                      <span className="text-xl font-extrabold text-cyan-400">
                        {formatCurrency(r.totalPrice)}
                      </span>
                    </div>
                    {r.status === "ACTIVE" && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setReturningRental(r);
                            setReturnStationId(r.pickupStation.id);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold uppercase text-slate-950 cursor-pointer"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Return Bike
                        </button>
                        <button
                          type="button"
                          onClick={() => onCancelRental(r.id)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-bold uppercase text-slate-300 hover:border-red-400 hover:text-red-300 cursor-pointer"
                        >
                          <XCircle className="h-3.5 w-3.5" />
                          Cancel
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: STATION HUBS */}
        {activeTab === "stations" && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stations.map((st) => {
              const readyCount = bikes.filter(
                (b) => b.station?.id === st.id && b.status === "AVAILABLE"
              ).length;
              return (
                <div
                  key={st.id}
                  className="rounded-2xl border border-white/10 bg-[#0B1320] p-6 space-y-4"
                >
                  <div className="flex items-center justify-between text-xs font-mono text-cyan-400">
                    <span>{st.code}</span>
                    <span>{st.district}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{st.name}</h3>
                    <p className="mt-1 text-xs text-slate-400">{st.address}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/5 pt-4 text-xs">
                    <span className="font-semibold text-emerald-300">{readyCount} Bikes Ready</span>
                    <button
                      type="button"
                      onClick={() => {
                        setStationFilter(st.id);
                        setActiveTab("fleet");
                      }}
                      className="rounded-full bg-cyan-400 px-4 py-1.5 text-xs font-bold uppercase text-slate-950 cursor-pointer"
                    >
                      View Fleet
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: ADMIN */}
        {activeTab === "admin" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold text-white">Fleet Operations & Analytics</h1>
                <p className="text-xs text-slate-400">
                  Live MySQL fleet inventory, utilization, and revenue metrics.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingBikeId(null);
                  setNewBike({
                    name: "",
                    brand: "Royal Enfield",
                    category: "ADVENTURE",
                    hourlyRate: 249,
                    dailyRate: 1499,
                    engineCc: 452,
                    horsepower: 40,
                    gearbox: "6-Speed Manual",
                    topSpeedKmh: 155,
                    mileageKmpl: 30,
                    weightKg: 196,
                    stationId: stations[0]?.id ?? 1,
                    imageUrl: "/images/fleet/himalayan-450.jpg",
                    accentColor: "#06B6D4",
                    description: "",
                  });
                  setAddBikeOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-extrabold uppercase text-slate-950 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                Add Vehicle (Create)
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-white/10 bg-[#0B1320] p-5">
                <span className="text-xs text-slate-400">Total Revenue</span>
                <p className="mt-2 text-3xl font-extrabold text-cyan-400">
                  {formatCurrency(summary.totalRevenue)}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0B1320] p-5">
                <span className="text-xs text-slate-400">Active Rides</span>
                <p className="mt-2 text-3xl font-extrabold text-white">{summary.activeRentals}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0B1320] p-5">
                <span className="text-xs text-slate-400">Fleet Utilization</span>
                <p className="mt-2 text-3xl font-extrabold text-white">{summary.utilizationPercent}%</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0B1320] p-5">
                <span className="text-xs text-slate-400">In Service</span>
                <p className="mt-2 text-3xl font-extrabold text-amber-300">
                  {summary.maintenanceBikes}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-400/25 bg-[#0B1320] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 px-5 py-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  <Bell className="h-4 w-4 text-cyan-400" />
                  Owner Notifications → {OWNER_EMAIL} ({notifications.length})
                </div>
                <span className="text-[11px] text-slate-400">
                  Auto-notifies on every registration & rental with rider documents
                </span>
              </div>
              {notifications.length === 0 ? (
                <p className="p-5 text-xs text-slate-400">
                  No notifications yet. Register a rider with docs or book a motorcycle to trigger an alert to {OWNER_EMAIL}.
                </p>
              ) : (
                <div className="divide-y divide-white/5">
                  {notifications.map((n) => (
                    <div key={n.id} className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="rounded-full bg-cyan-400/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                            {n.eventType}
                          </span>
                          <span className="font-bold text-white">{n.subject}</span>
                        </div>
                        <p className="text-xs text-slate-400">{n.message}</p>
                        {(n.licenseDocName || n.idDocName) && (
                          <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-emerald-300">
                            <span className="inline-flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              License: {n.licenseDocName || "On-File"}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <FileText className="h-3 w-3" />
                              Govt ID: {n.idDocName || "On-File"}
                            </span>
                          </div>
                        )}
                      </div>
                      <a
                        href={`mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(n.subject)}&body=${encodeURIComponent(n.message)}`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cyan-400/40 px-3.5 py-1.5 text-[11px] font-bold text-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
                      >
                        <Mail className="h-3 w-3" />
                        Send Email
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0B1320]">
              <div className="flex items-center gap-2 border-b border-white/5 px-5 py-4 text-xs font-bold uppercase tracking-wider text-slate-300">
                <Activity className="h-4 w-4 text-cyan-400" />
                Motorcycle Fleet Inventory
              </div>
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/5 text-slate-400 uppercase">
                  <tr>
                    <th className="px-5 py-3">Motorcycle</th>
                    <th className="px-5 py-3">Engine</th>
                    <th className="px-5 py-3">Hub</th>
                    <th className="px-5 py-3">Daily Rate</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {bikes.map((b) => (
                    <tr key={b.id} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-3.5 font-bold text-white">{b.name}</td>
                      <td className="px-5 py-3.5 text-slate-300">
                        {b.engineCc}cc • {b.horsepower} BHP
                      </td>
                      <td className="px-5 py-3.5 text-slate-400">{b.station?.district}</td>
                      <td className="px-5 py-3.5 font-semibold text-cyan-400">
                        {formatCurrency(b.dailyRate)}/day
                      </td>
                      <td className="px-5 py-3.5">{statusPill(b.status)}</td>
                      <td className="px-5 py-3.5 text-right">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditBike(b)}
                            className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-400 hover:text-slate-950 cursor-pointer"
                          >
                            <Pencil className="h-3 w-3" />
                            Edit
                          </button>
                          {b.status !== "RENTED" && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleBikeStatus(
                                    b.id,
                                    b.status === "MAINTENANCE" ? "AVAILABLE" : "MAINTENANCE"
                                  )
                                }
                                className="inline-flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-slate-200 hover:border-cyan-400 cursor-pointer"
                              >
                                <Wrench className="h-3 w-3" />
                                {b.status === "MAINTENANCE" ? "Ready" : "Service"}
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  if (window.confirm(`Delete ${b.name} from fleet?`)) {
                                    void onDeleteBike(b.id);
                                  }
                                }}
                                className="inline-flex items-center gap-1 rounded-full border border-red-400/40 px-2.5 py-1 text-[11px] font-semibold text-red-300 hover:bg-red-500 hover:text-white cursor-pointer"
                              >
                                <Trash2 className="h-3 w-3" />
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* BOOKING MODAL */}
      <Dialog
        open={Boolean(bookingBike)}
        onClose={() => setBookingBike(null)}
        title={`Reserve ${bookingBike?.name ?? ""}`}
        subtitle={`${bookingBike?.engineCc ?? 0}cc • ${bookingBike?.gearbox ?? ""} • Pickup: ${bookingBike?.station?.name ?? ""}`}
      >
        {bookingBike && (
          <form onSubmit={handleConfirmBooking} className="space-y-4 text-slate-900">
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-600">Rider Name</label>
                <Input required value={riderName} onChange={(e) => setRiderName(e.target.value)} placeholder="Enter your full name" className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">Driving License #</label>
                <Input required value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)} placeholder="Enter your DL number" className="mt-1 font-mono" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-600">Email</label>
                <Input type="email" required value={riderEmail} onChange={(e) => setRiderEmail(e.target.value)} placeholder="Enter your email address" className="mt-1" />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">Phone</label>
                <Input required value={riderPhone} onChange={(e) => setRiderPhone(e.target.value)} placeholder="Enter your phone number" className="mt-1" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold text-slate-600">Rental Plan</label>
                <div className="mt-1 grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
                  {(["DAILY", "HOURLY"] as PricingMode[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setPricingMode(mode);
                        setDurationUnits(mode === "DAILY" ? 2 : 4);
                      }}
                      className={`rounded-lg py-1.5 text-xs font-bold cursor-pointer ${
                        pricingMode === mode ? "bg-slate-950 text-cyan-400" : "text-slate-600"
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600">
                  Duration ({pricingMode === "DAILY" ? "Days" : "Hours"})
                </label>
                <Input
                  type="number"
                  min={1}
                  max={30}
                  value={durationUnits}
                  onChange={(e) => setDurationUnits(Math.max(1, Number(e.target.value)))}
                  className="mt-1"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setHelmetAddon((v) => !v)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  helmetAddon ? "border-cyan-500 bg-cyan-50 text-cyan-900" : "border-slate-200 text-slate-600"
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                2 Sanitised Helmets (Included)
              </button>
              <button
                type="button"
                onClick={() => setInsuranceAddon((v) => !v)}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold cursor-pointer ${
                  insuranceAddon ? "border-cyan-500 bg-cyan-50 text-cyan-900" : "border-slate-200 text-slate-600"
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Zero-Deductible Cover (+₹299)
              </button>
            </div>

            {bookingError && <p className="text-xs font-semibold text-red-600">{bookingError}</p>}

            <div className="flex items-center justify-between rounded-2xl bg-[#060B14] p-4 text-white">
              <div>
                <p className="text-[11px] uppercase text-slate-400">Pay at Station</p>
                <p className="text-2xl font-extrabold text-cyan-400">{formatCurrency(bookingTotal)}</p>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-cyan-400 px-6 py-2.5 text-xs font-extrabold uppercase text-slate-950 hover:bg-cyan-300 cursor-pointer"
              >
                {submitting ? "Confirming..." : "Confirm Request"}
              </button>
            </div>
          </form>
        )}
      </Dialog>

      {/* CONFIRMATION DIALOG */}
      <Dialog
        open={Boolean(confirmedRental)}
        onClose={() => setConfirmedRental(null)}
        title="Ride Confirmed!"
        subtitle="Show this booking code at the station hub on pickup."
      >
        {confirmedRental && (
          <div className="space-y-4 text-center text-slate-900">
            <div className="mx-auto inline-flex rounded-2xl bg-[#060B14] px-6 py-3 font-mono text-3xl font-extrabold tracking-widest text-cyan-400">
              {confirmedRental.bookingCode}
            </div>
            <p className="text-sm text-slate-600">
              <strong>{confirmedRental.bike?.name}</strong> is reserved at{" "}
              <strong>{confirmedRental.pickupStation?.name}</strong>.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmedRental(null);
                  setActiveTab("rides");
                }}
                className="rounded-full bg-cyan-400 px-5 py-2.5 text-xs font-extrabold uppercase text-slate-950 cursor-pointer"
              >
                View My Rides
              </button>
              <button
                type="button"
                onClick={() => setConfirmedRental(null)}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-xs font-bold uppercase text-slate-700 cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </Dialog>

      {/* RETURN MODAL */}
      <Dialog
        open={Boolean(returningRental)}
        onClose={() => setReturningRental(null)}
        title="Return Motorcycle"
        subtitle={`Select drop-off station for ${returningRental?.bike?.name ?? ""}`}
      >
        {returningRental && (
          <div className="space-y-4 text-slate-900">
            <select
              value={returnStationId}
              onChange={(e) => setReturnStationId(Number(e.target.value))}
              className="w-full h-10 rounded-xl border border-slate-200 px-3 text-sm"
            >
              {stations.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.district} — {s.name}
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReturningRental(null)}
                className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold uppercase cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={async () => {
                  await onReturnRental(returningRental.id, returnStationId);
                  setReturningRental(null);
                }}
                className="rounded-full bg-cyan-400 px-5 py-2 text-xs font-extrabold uppercase text-slate-950 cursor-pointer"
              >
                Confirm Return
              </button>
            </div>
          </div>
        )}
      </Dialog>

      {/* ADMIN ADD / EDIT MOTORCYCLE MODAL (CREATE & UPDATE CRUD) */}
      <Dialog
        open={addBikeOpen}
        onClose={() => {
          setAddBikeOpen(false);
          setEditingBikeId(null);
        }}
        title={editingBikeId !== null ? "Edit Vehicle Details" : "Add Vehicle to Fleet"}
        subtitle={
          editingBikeId !== null
            ? "Updates record via PUT /api/bikes/{id} in MySQL."
            : "Creates record via POST /api/bikes in MySQL."
        }
      >
        <form onSubmit={handleAddBikeSubmit} className="space-y-3 text-slate-900">
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              required
              placeholder="Model (e.g. Interceptor 650)"
              value={newBike.name}
              onChange={(e) => setNewBike({ ...newBike, name: e.target.value })}
            />
            <Input
              required
              placeholder="Brand (e.g. Royal Enfield)"
              value={newBike.brand}
              onChange={(e) => setNewBike({ ...newBike, brand: e.target.value })}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <select
              value={newBike.category}
              onChange={(e) => setNewBike({ ...newBike, category: e.target.value as BikeCategory })}
              className="h-10 rounded-xl border border-slate-200 px-3 text-sm"
            >
              <option value="ADVENTURE">ADVENTURE</option>
              <option value="CRUISER">CRUISER</option>
              <option value="STREET">STREET</option>
              <option value="SPORT">SPORT</option>
              <option value="TOURING">TOURING</option>
              <option value="SCOOTY">SCOOTY</option>
              <option value="CYCLE">CYCLE</option>
            </select>
            <Input
              type="number"
              placeholder="Engine CC"
              value={newBike.engineCc}
              onChange={(e) => setNewBike({ ...newBike, engineCc: Number(e.target.value) })}
            />
            <Input
              type="number"
              placeholder="BHP"
              value={newBike.horsepower}
              onChange={(e) => setNewBike({ ...newBike, horsepower: Number(e.target.value) })}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Input
              type="number"
              placeholder="Hourly Rate (₹)"
              value={newBike.hourlyRate}
              onChange={(e) => setNewBike({ ...newBike, hourlyRate: Number(e.target.value) })}
            />
            <Input
              type="number"
              placeholder="Daily Rate (₹)"
              value={newBike.dailyRate}
              onChange={(e) => setNewBike({ ...newBike, dailyRate: Number(e.target.value) })}
            />
          </div>
          <Input
            placeholder="Short spec description..."
            value={newBike.description}
            onChange={(e) => setNewBike({ ...newBike, description: e.target.value })}
          />
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setAddBikeOpen(false)}
              className="rounded-full border border-slate-300 px-4 py-2 text-xs font-bold uppercase cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-cyan-400 px-5 py-2 text-xs font-extrabold uppercase text-slate-950 cursor-pointer"
            >
              {editingBikeId !== null ? "Update Vehicle" : "Save Vehicle"}
            </button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
