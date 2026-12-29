import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Crosshair, FileUp, Lock, Mail, MapPin, Phone, ShieldCheck, User as UserIcon, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { AuthUser } from "@/types/rental";
import { api, CITY_LIST } from "@/services/api";

interface LoginPageProps {
  onSuccess: (user: AuthUser) => void;
  onBack: () => void;
}

export function LoginPage({ onSuccess, onBack }: LoginPageProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState(CITY_LIST[0]);
  const [locStatus, setLocStatus] = useState<"idle" | "detecting" | "granted" | "denied">("idle");
  const [coordsLabel, setCoordsLabel] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [licenseDocName, setLicenseDocName] = useState("");
  const [idDocName, setIdDocName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestDeviceLocation = () => {
    if (!("geolocation" in navigator)) {
      setLocStatus("denied");
      return;
    }
    setLocStatus("detecting");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setCoordsLabel(`${latitude.toFixed(3)}, ${longitude.toFixed(3)}`);
        setLocStatus("granted");
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 2500);
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            { signal: controller.signal }
          );
          clearTimeout(timer);
          if (res.ok) {
            const data = (await res.json()) as {
              address?: { city?: string; town?: string; state_district?: string; village?: string };
            };
            const detected =
              data.address?.city ||
              data.address?.town ||
              data.address?.state_district ||
              data.address?.village;
            if (detected) setLocation(detected);
          }
        } catch {
          // Keep selected/fallback city if reverse-geocoding is unreachable
        }
      },
      () => {
        setLocStatus("denied");
      },
      { enableHighAccuracy: false, timeout: 6000 }
    );
  };

  useEffect(() => {
    requestDeviceLocation();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (mode === "login") {
        const res = await api.login(email, password, location);
        onSuccess(res.data);
      } else {
        if (!licenseDocName || !idDocName) {
          setError("Please upload both your Driving License and Govt ID documents.");
          setLoading(false);
          return;
        }
        const res = await api.register({
          fullName,
          email,
          phone,
          location,
          password,
          licenseNumber,
          licenseDocName,
          idDocName,
        });
        onSuccess(res.data);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#060B14] text-slate-100 flex flex-col justify-between overflow-hidden">
      <img
        src="/images/moto-naked.jpg"
        alt="Motorcycle background"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#060B14]/90 via-[#060B14]/85 to-[#060B14]" />

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 hover:border-cyan-400/40 hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </button>

        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 text-slate-950">
            <Zap className="h-4 w-4 fill-slate-950" />
          </div>
          <span className="text-sm font-extrabold tracking-[0.2em] text-white uppercase">
            APEXRIDE
          </span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg px-4 py-8">
        <div className="rounded-3xl border border-white/10 bg-[#0B1320]/95 p-7 sm:p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-6">
            <span className="text-[11px] font-bold tracking-[0.2em] text-cyan-400 uppercase">
              Rider Portal
            </span>
            <h1 className="mt-1.5 text-2xl font-extrabold text-white">
              {mode === "login" ? "Sign in to your account" : "Register & verify documents"}
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              {mode === "login"
                ? "Access your bookings, active rides, and instant station pickup."
                : "Upload your driving license & Govt ID. Sent directly to the fleet owner for verification."}
            </p>
          </div>

          <div className="mb-6 grid grid-cols-2 rounded-full border border-white/10 bg-[#060B14] p-1">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError(null);
                }}
                className={`rounded-full py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  mode === m ? "bg-cyan-400 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                {m === "login" ? "Sign In" : "Register"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <>
                <div>
                  <label className="text-xs font-semibold text-slate-300">Full Name</label>
                  <div className="relative mt-1">
                    <UserIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <Input
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="pl-10 rounded-xl border-white/10 bg-[#060B14] text-white placeholder:text-slate-500"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-slate-300">Phone</label>
                    <div className="relative mt-1">
                      <Phone className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <Input
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        className="pl-10 rounded-xl border-white/10 bg-[#060B14] text-white placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300">Driving License #</label>
                    <div className="relative mt-1">
                      <ShieldCheck className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <Input
                        required
                        value={licenseNumber}
                        onChange={(e) => setLicenseNumber(e.target.value)}
                        placeholder="Enter your DL number"
                        className="pl-10 rounded-xl border-white/10 bg-[#060B14] text-white placeholder:text-slate-500 font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>

                {/* Required Verification Documents */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="flex flex-col gap-1.5 rounded-xl border border-dashed border-cyan-400/35 bg-[#060B14] p-3 text-xs cursor-pointer hover:border-cyan-400">
                    <span className="flex items-center gap-1.5 font-semibold text-cyan-300">
                      <FileUp className="h-3.5 w-3.5" />
                      Driving License (PDF/Img)
                    </span>
                    <span className="truncate text-[11px] text-slate-400">
                      {licenseDocName || "Choose file..."}
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(e) => setLicenseDocName(e.target.files?.[0]?.name || "")}
                    />
                  </label>

                  <label className="flex flex-col gap-1.5 rounded-xl border border-dashed border-cyan-400/35 bg-[#060B14] p-3 text-xs cursor-pointer hover:border-cyan-400">
                    <span className="flex items-center gap-1.5 font-semibold text-cyan-300">
                      <FileUp className="h-3.5 w-3.5" />
                      Govt ID / Aadhaar (PDF/Img)
                    </span>
                    <span className="truncate text-[11px] text-slate-400">
                      {idDocName || "Choose file..."}
                    </span>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      className="hidden"
                      onChange={(e) => setIdDocName(e.target.files?.[0]?.name || "")}
                    />
                  </label>
                </div>
              </>
            )}

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300">
                  Device Location {coordsLabel && <span className="text-cyan-400 font-mono">({coordsLabel})</span>}
                </label>
                <button
                  type="button"
                  onClick={requestDeviceLocation}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 hover:text-cyan-300 cursor-pointer"
                >
                  <Crosshair className="h-3 w-3" />
                  {locStatus === "detecting"
                    ? "Detecting GPS..."
                    : locStatus === "granted"
                      ? "GPS Active"
                      : "Allow Device GPS"}
                </button>
              </div>
              <div className="relative mt-1">
                <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-400" />
                {CITY_LIST.includes(location) ? (
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-10 w-full rounded-xl border border-white/10 bg-[#060B14] pl-10 pr-4 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    {CITY_LIST.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                ) : (
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="pl-10 rounded-xl border-cyan-400/40 bg-[#060B14] text-white"
                  />
                )}
              </div>
              {locStatus === "denied" && (
                <p className="mt-1 text-[11px] text-amber-300">
                  Location permission denied — using manual city selection.
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">Email Address</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="pl-10 rounded-xl border-white/10 bg-[#060B14] text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">Password</label>
              <div className="relative mt-1">
                <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <Input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 rounded-xl border-white/10 bg-[#060B14] text-white placeholder:text-slate-500"
                />
              </div>
            </div>

            {error && <p className="text-xs font-semibold text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-cyan-400 py-3.5 text-xs font-extrabold tracking-wider text-slate-950 uppercase shadow-lg shadow-cyan-500/20 transition-all hover:bg-cyan-300 disabled:opacity-60 cursor-pointer"
            >
              {loading
                ? "Authenticating..."
                : mode === "login"
                  ? "Sign In & Continue"
                  : "Submit Docs & Register"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </main>

      <footer className="py-6 text-center text-xs text-slate-500">
        APEXRIDE • Secured Rider Authentication & Document Verification
      </footer>
    </div>
  );
}
