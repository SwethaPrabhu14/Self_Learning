import { useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

type VehicleType = "two_wheeler" | "four_wheeler";

export type UserProfile = {
  name: string;
  email: string;
  phone: string;
  age: string;
  vehicleType: VehicleType;
  vehicleCategory: string;
  vehicleModel: string;
  vehicleRegistration: string;
  vehicleMake: string;
  vehicleYear: string;
  fuelType: string;
  vehicleColor: string;
};

type LocalAccount = {
  email: string;
  password: string;
  profile?: UserProfile;
};

type UserProfileDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProfileUpdated?: (name: string) => void;
};

type Step = "auth" | "otp" | "profile";
type AuthMode = "signup" | "login";

export const USER_PROFILE_STORAGE_KEY = "vehicle_monitoring_user_profile";
const USER_ACCOUNTS_STORAGE_KEY = "vehicle_monitoring_user_accounts";
export const ACTIVE_EMAIL_STORAGE_KEY = "vehicle_monitoring_active_email";

export const UserProfileDialog = ({ open, onOpenChange, onProfileUpdated }: UserProfileDialogProps) => {
  const [step, setStep] = useState<Step>("auth");
  const [authMode, setAuthMode] = useState<AuthMode>("signup");
  const [accounts, setAccounts] = useState<LocalAccount[]>([]);

  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loginEmail, setLoginEmail] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otp, setOtp] = useState("");

  const [activeEmail, setActiveEmail] = useState("");
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");

  const isSignedIn = useMemo(() => !!activeEmail, [activeEmail]);

  useEffect(() => {
    try {
      const rawAccounts = window.localStorage.getItem(USER_ACCOUNTS_STORAGE_KEY);
      const parsedAccounts = rawAccounts ? (JSON.parse(rawAccounts) as LocalAccount[]) : [];
      setAccounts(parsedAccounts);

      const savedActiveEmail = window.localStorage.getItem(ACTIVE_EMAIL_STORAGE_KEY) ?? "";
      if (savedActiveEmail) {
        const matched = parsedAccounts.find((acc) => acc.email === savedActiveEmail);
        if (matched) {
          setActiveEmail(savedActiveEmail);
          setLoginEmail(savedActiveEmail);
          setProfile(matched.profile ?? null);
          if (matched.profile) {
            window.localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(matched.profile));
            onProfileUpdated?.(matched.profile.name);
          }
          setStep("profile");
          setAuthMode("login");
          return;
        }
      }
    } catch {
      // ignore storage parse issues
    }
    setStep("auth");
  }, [onProfileUpdated]);

  useEffect(() => {
    if (!open) return;
    setErrorMessage("");
    setInfoMessage("");
    if (isSignedIn) {
      setStep("profile");
      return;
    }
    setStep("auth");
    setAuthMode("signup");
  }, [open, isSignedIn]);

  const persistAccounts = (nextAccounts: LocalAccount[]) => {
    setAccounts(nextAccounts);
    window.localStorage.setItem(USER_ACCOUNTS_STORAGE_KEY, JSON.stringify(nextAccounts));
  };

  const handleSignup = () => {
    setErrorMessage("");
    setInfoMessage("");
    const normalizedEmail = signupEmail.trim().toLowerCase();

    if (!normalizedEmail || !signupPassword || !confirmPassword) {
      setErrorMessage("Please fill email, password and confirm password.");
      return;
    }
    if (signupPassword !== confirmPassword) {
      setErrorMessage("Password and confirm password do not match.");
      return;
    }
    if (accounts.some((acc) => acc.email === normalizedEmail)) {
      setErrorMessage("You already have an account with this email. Please login.");
      setAuthMode("login");
      setLoginEmail(normalizedEmail);
      return;
    }

    const nextAccounts = [...accounts, { email: normalizedEmail, password: signupPassword }];
    persistAccounts(nextAccounts);
    setInfoMessage("Account created successfully. Please login with OTP.");
    setAuthMode("login");
    setLoginEmail(normalizedEmail);
    setSignupPassword("");
    setConfirmPassword("");
  };

  const handleSendLoginOtp = () => {
    setErrorMessage("");
    setInfoMessage("");
    const normalizedEmail = loginEmail.trim().toLowerCase();

    if (!normalizedEmail) {
      setErrorMessage("Please enter email to login.");
      return;
    }
    if (!accounts.some((acc) => acc.email === normalizedEmail)) {
      setErrorMessage("No account found for this email. Please sign up first.");
      setAuthMode("signup");
      setSignupEmail(normalizedEmail);
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtp("");
    setLoginEmail(normalizedEmail);
    setStep("otp");
  };

  const handleVerifyOtp = () => {
    setErrorMessage("");
    if (otp !== generatedOtp || !generatedOtp) {
      setErrorMessage("Invalid OTP. Please enter the correct code.");
      return;
    }

    const account = accounts.find((acc) => acc.email === loginEmail);
    if (!account) {
      setErrorMessage("Account not found. Please sign up again.");
      setStep("auth");
      setAuthMode("signup");
      return;
    }

    setActiveEmail(loginEmail);
    window.localStorage.setItem(ACTIVE_EMAIL_STORAGE_KEY, loginEmail);
    setProfile(account.profile ?? null);
    if (account.profile) {
      window.localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(account.profile));
      onProfileUpdated?.(account.profile.name);
    }
    setStep("profile");
  };

  const handleSaveProfile = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    const formData = new FormData(event.currentTarget);

    const emailToSave = (activeEmail || loginEmail || signupEmail).trim().toLowerCase();
    if (!emailToSave) {
      setErrorMessage("Please login with a valid email before saving profile.");
      setStep("auth");
      setAuthMode("login");
      return;
    }

    const nextProfile: UserProfile = {
      name: (formData.get("name") as string) ?? "",
      email: emailToSave,
      phone: (formData.get("phone") as string) ?? "",
      age: (formData.get("age") as string) ?? "",
      vehicleType: ((formData.get("vehicleType") as VehicleType) ?? "four_wheeler"),
      vehicleCategory: (formData.get("vehicleCategory") as string) ?? "",
      vehicleModel: (formData.get("vehicleModel") as string) ?? "",
      vehicleRegistration: (formData.get("vehicleRegistration") as string) ?? "",
      vehicleMake: (formData.get("vehicleMake") as string) ?? "",
      vehicleYear: (formData.get("vehicleYear") as string) ?? "",
      fuelType: (formData.get("fuelType") as string) ?? "",
      vehicleColor: (formData.get("vehicleColor") as string) ?? "",
    };

    const nextAccounts = accounts.map((acc) =>
      acc.email === emailToSave ? { ...acc, profile: nextProfile } : acc
    );
    persistAccounts(nextAccounts);

    setProfile(nextProfile);
    setActiveEmail(emailToSave);
    window.localStorage.setItem(ACTIVE_EMAIL_STORAGE_KEY, emailToSave);
    window.localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(nextProfile));
    onProfileUpdated?.(nextProfile.name);
    onOpenChange(false);
  };

  const handleLogout = () => {
    window.localStorage.removeItem(ACTIVE_EMAIL_STORAGE_KEY);
    setActiveEmail("");
    setProfile(null);
    setGeneratedOtp("");
    setOtp("");
    setErrorMessage("");
    setInfoMessage("Logged out successfully. Please login or sign up again.");
    onProfileUpdated?.("");
    setStep("auth");
    setAuthMode("login");
    setShowSignupPassword(false);
    setShowConfirmPassword(false);
  };

  const handleUseDifferentEmail = () => {
    handleLogout();
    setLoginEmail("");
    setSignupEmail("");
    setSignupPassword("");
    setConfirmPassword("");
    setAuthMode("signup");
    setInfoMessage("Use a new email to create account or login with another account.");
    setShowSignupPassword(false);
    setShowConfirmPassword(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl w-full">
        <DialogHeader>
          <DialogTitle>User Profile</DialogTitle>
          <DialogDescription>
            {step === "profile"
              ? "Manage your personal and vehicle details."
              : "Sign up first, then login with email OTP to continue."}
          </DialogDescription>
        </DialogHeader>

        {errorMessage && <p className="text-sm text-destructive">{errorMessage}</p>}
        {infoMessage && <p className="text-sm text-emerald-600 dark:text-emerald-400">{infoMessage}</p>}

        {step === "auth" && (
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button
                type="button"
                variant={authMode === "signup" ? "default" : "outline"}
                className="flex-1"
                onClick={() => {
                  setAuthMode("signup");
                  setErrorMessage("");
                  setInfoMessage("");
                }}
              >
                Sign Up
              </Button>
              <Button
                type="button"
                variant={authMode === "login" ? "default" : "outline"}
                className="flex-1"
                onClick={() => {
                  setAuthMode("login");
                  setErrorMessage("");
                  setInfoMessage("");
                }}
              >
                Login
              </Button>
            </div>

            {authMode === "signup" ? (
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email address</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="you@example.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="signup-password"
                      type={showSignupPassword ? "text" : "password"}
                      placeholder="Create password"
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowSignupPassword((v) => !v)}
                      className="shrink-0"
                    >
                      {showSignupPassword ? "Hide" : "Show"}
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-confirm-password">Confirm password</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="signup-confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setShowConfirmPassword((v) => !v)}
                      className="shrink-0"
                    >
                      {showConfirmPassword ? "Hide" : "Show"}
                    </Button>
                  </div>
                </div>
                <Button type="button" className="w-full" onClick={handleSignup}>
                  Create account
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email address</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />
                </div>
                <Button type="button" className="w-full" onClick={handleSendLoginOtp}>
                  Send OTP
                </Button>
              </div>
            )}
          </div>
        )}

        {step === "otp" && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enter the OTP for <span className="font-medium">{loginEmail}</span>.
            </p>
            {generatedOtp && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                OTP (local demo): <span className="font-mono font-semibold">{generatedOtp}</span>
              </p>
            )}
            <InputOTP maxLength={6} value={otp} onChange={setOtp}>
              <InputOTPGroup>
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
            <div className="flex gap-3">
              <Button type="button" className="flex-1" onClick={handleVerifyOtp} disabled={otp.length !== 6}>
                Verify OTP
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setStep("auth");
                  setAuthMode("login");
                  setOtp("");
                }}
              >
                Back
              </Button>
            </div>
          </div>
        )}

        {step === "profile" && (
          <form className="space-y-4" onSubmit={handleSaveProfile}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full name</Label>
                <Input id="name" name="name" defaultValue={profile?.name ?? ""} placeholder="Your name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email-view">Email address</Label>
                <Input
                  id="email-view"
                  value={activeEmail || loginEmail || signupEmail}
                  disabled
                  className="opacity-90"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  defaultValue={profile?.phone ?? ""}
                  placeholder="e.g. +91 98765 43210"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input
                  id="age"
                  name="age"
                  type="number"
                  min={18}
                  defaultValue={profile?.age ?? ""}
                  required
                  className="[-moz-appearance:textfield] [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-clear-button]:appearance-none"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleType">Vehicle mode</Label>
                <select
                  id="vehicleType"
                  name="vehicleType"
                  defaultValue={profile?.vehicleType ?? "four_wheeler"}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="two_wheeler">Two wheeler</option>
                  <option value="four_wheeler">Four wheeler</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleCategory">Vehicle type</Label>
                <select
                  id="vehicleCategory"
                  name="vehicleCategory"
                  defaultValue={profile?.vehicleCategory ?? "Car"}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                  <option value="Bus">Bus</option>
                  <option value="Truck">Truck</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleMake">Vehicle make / brand</Label>
                <Input
                  id="vehicleMake"
                  name="vehicleMake"
                  defaultValue={profile?.vehicleMake ?? ""}
                  placeholder="e.g. Tata, Honda, Ashok Leyland"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleModel">Vehicle model</Label>
                <Input
                  id="vehicleModel"
                  name="vehicleModel"
                  defaultValue={profile?.vehicleModel ?? ""}
                  placeholder="e.g. Nexon, Activa, Volvo B11R"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleYear">Manufacturing year</Label>
                <Input
                  id="vehicleYear"
                  name="vehicleYear"
                  type="number"
                  min={1980}
                  max={2100}
                  defaultValue={profile?.vehicleYear ?? ""}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="fuelType">Fuel type</Label>
                <select
                  id="fuelType"
                  name="fuelType"
                  defaultValue={profile?.fuelType ?? "Petrol"}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="Petrol">Petrol</option>
                  <option value="Diesel">Diesel</option>
                  <option value="Electric">Electric</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="CNG">CNG</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="vehicleColor">Vehicle color</Label>
                <Input
                  id="vehicleColor"
                  name="vehicleColor"
                  defaultValue={profile?.vehicleColor ?? ""}
                  placeholder="e.g. White, Blue, Red"
                  required
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="vehicleRegistration">Vehicle registration number</Label>
                <Input
                  id="vehicleRegistration"
                  name="vehicleRegistration"
                  defaultValue={profile?.vehicleRegistration ?? ""}
                  placeholder="e.g. TN 01 AB 1234"
                  required
                />
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" className="w-full sm:w-auto">
                Save profile
              </Button>
              <div className="flex w-full sm:w-auto gap-2">
                <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={handleLogout}>
                  Logout
                </Button>
                <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={handleUseDifferentEmail}>
                  Use different email
                </Button>
              </div>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

