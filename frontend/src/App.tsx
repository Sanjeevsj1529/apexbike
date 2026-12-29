import { useCallback, useEffect, useState } from "react";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { RentalSystemPage } from "@/pages/RentalSystemPage";
import { api, buildShopsForCity, type BackendMode } from "@/services/api";
import type {
  AnalyticsSummary,
  AuthUser,
  Bike,
  BikeCategory,
  BikeStatus,
  CreateBikePayload,
  CreateRentalPayload,
  OwnerNotification,
  Rental,
  Station,
} from "@/types/rental";

const EMPTY_SUMMARY: AnalyticsSummary = {
  totalBikes: 0,
  availableBikes: 0,
  rentedBikes: 0,
  maintenanceBikes: 0,
  activeRentals: 0,
  totalRentals: 0,
  totalStations: 0,
  totalRevenue: 0,
  utilizationPercent: 0,
};

export function App() {
  const [view, setView] = useState<"landing" | "login" | "system">(() => {
    if (window.location.hash === "#/login") return "login";
    if (window.location.hash === "#/app") return "system";
    return "landing";
  });

  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem("apexride_user");
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  const [pendingNav, setPendingNav] = useState<{ category?: BikeCategory | "ALL"; stationId?: number } | null>(null);
  const [initialCategory, setInitialCategory] = useState<BikeCategory | "ALL">("ALL");
  const [initialStationId, setInitialStationId] = useState<number | "ALL">("ALL");

  const [bikes, setBikes] = useState<Bike[]>([]);
  const [stations, setStations] = useState<Station[]>([]);
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [notifications, setNotifications] = useState<OwnerNotification[]>([]);
  const [summary, setSummary] = useState<AnalyticsSummary>(EMPTY_SUMMARY);
  const [backendMode, setBackendMode] = useState<BackendMode>("DEMO_SYNC");

  const refreshAll = useCallback(async () => {
    const [stRes, bkRes, rtRes, smRes, nfRes] = await Promise.all([
      api.getStations(),
      api.getBikes(),
      api.getRentals(),
      api.getSummary(),
      api.getNotifications(),
    ]);
    const localStations = user?.location ? buildShopsForCity(user.location) : stRes.data;
    const mappedBikes = user?.location
      ? bkRes.data.map((b, idx) => ({
          ...b,
          station: localStations[idx % localStations.length],
        }))
      : bkRes.data;
    setStations(localStations);
    setBikes(mappedBikes);
    setRentals(rtRes.data);
    setSummary(smRes.data);
    setNotifications(nfRes.data);
    setBackendMode(bkRes.mode);
  }, [user?.location]);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const enterSystem = (opts?: { category?: BikeCategory | "ALL"; stationId?: number }) => {
    setInitialCategory(opts?.category ?? "ALL");
    setInitialStationId(opts?.stationId ?? "ALL");
    setUser(null);
    localStorage.removeItem("apexride_user");
    setPendingNav(opts ?? {});
    window.location.hash = "#/login";
    setView("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openLogin = () => {
    window.location.hash = "#/login";
    setView("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLoginSuccess = (loggedInUser: AuthUser) => {
    setUser(loggedInUser);
    localStorage.setItem("apexride_user", JSON.stringify(loggedInUser));
    if (pendingNav) {
      setInitialCategory(pendingNav.category ?? "ALL");
      setInitialStationId(pendingNav.stationId ?? "ALL");
      setPendingNav(null);
    }
    window.location.hash = "#/app";
    setView("system");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("apexride_user");
    window.location.hash = "";
    setView("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const backToLanding = () => {
    window.location.hash = "";
    setView("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCreateRental = async (payload: CreateRentalPayload): Promise<Rental> => {
    const res = await api.createRental(payload);
    await refreshAll();
    return res.data;
  };

  const handleReturnRental = async (rentalId: number, returnStationId: number) => {
    await api.returnRental(rentalId, returnStationId);
    await refreshAll();
  };

  const handleCancelRental = async (rentalId: number) => {
    await api.cancelRental(rentalId);
    await refreshAll();
  };

  const handleCreateBike = async (payload: CreateBikePayload) => {
    await api.createBike(payload);
    await refreshAll();
  };

  const handleUpdateBike = async (bikeId: number, payload: CreateBikePayload) => {
    await api.updateBike(bikeId, payload);
    await refreshAll();
  };

  const handleDeleteBike = async (bikeId: number) => {
    await api.deleteBike(bikeId);
    await refreshAll();
  };

  const handleToggleBikeStatus = async (bikeId: number, status: BikeStatus) => {
    await api.updateBikeStatus(bikeId, status);
    await refreshAll();
  };

  if (view === "login") {
    return <LoginPage onSuccess={handleLoginSuccess} onBack={backToLanding} />;
  }

  if (view === "landing") {
    return (
      <LandingPage
        bikes={bikes}
        stations={stations}
        user={user}
        onEnterSystem={enterSystem}
        onOpenLogin={openLogin}
      />
    );
  }

  return (
    <RentalSystemPage
      bikes={bikes}
      stations={stations}
      rentals={rentals}
      notifications={notifications}
      summary={summary}
      backendMode={backendMode}
      user={user}
      initialCategory={initialCategory}
      initialStationId={initialStationId}
      onBackToLanding={backToLanding}
      onLogout={handleLogout}
      onOpenLogin={openLogin}
      onCreateRental={handleCreateRental}
      onReturnRental={handleReturnRental}
      onCancelRental={handleCancelRental}
      onCreateBike={handleCreateBike}
      onUpdateBike={handleUpdateBike}
      onDeleteBike={handleDeleteBike}
      onToggleBikeStatus={handleToggleBikeStatus}
    />
  );
}

export default App;
