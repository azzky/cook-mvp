import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FloatingLabelInput from "./FloatingLabelInput";
import Dropdown from "./Dropdown";
import Checkbox from "./Checkbox";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type RegisterErrors = {
  age?: string;
  email?: string;
  password?: string;
  agree?: string;
  form?: string;
};

type LoginErrors = {
  email?: string;
  password?: string;
  form?: string;
};

export default function AuthTabs({ isSuccess, setIsSuccess }: { isSuccess: boolean; setIsSuccess: (value: boolean) => void }) {
  const [activeTab, setActiveTab] = useState<"register" | "login">("register");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [agree, setAgree] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [registerErrors, setRegisterErrors] = useState<RegisterErrors>({});
  const [loginErrors, setLoginErrors] = useState<LoginErrors>({});

  function validateRegister(): RegisterErrors {
    const newErrors: RegisterErrors = {};

    if (!age.trim()) {
      newErrors.age = "Alter ist erforderlich";
    } else {
      const ageNum = Number(age);
      if (!Number.isInteger(ageNum) || ageNum < 16 || ageNum > 120) {
        newErrors.age = "Gib ein Alter zwischen 16 und 120 ein";
      }
    }

    if (!email.trim()) {
      newErrors.email = "-Mail-Adresse ist erforderlich";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Gib eine gültige E-Mail-Adresse ein";
    }

    if (!password) {
      newErrors.password = "Passwort ist erforderlich";
    } else if (password.length < 6) {
      newErrors.password = "Das Passwort muss mindestens 6 Zeichen lang sein";
    }

    if (!agree) {
      newErrors.agree = "Du musst der Datenschutzerklärung zustimmen";
    }

    return newErrors;
  }

  function validateLogin(): LoginErrors {
    const newErrors: LoginErrors = {};

    if (!email.trim()) {
      newErrors.email = "-Mail-Adresse ist erforderlich";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Gib eine gültige E-Mail-Adresse ein";
    }

    if (!password) {
      newErrors.password = "Passwort ist erforderlich";
    }

    return newErrors;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    const validationErrors = validateRegister();
    setRegisterErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const res = await fetch("/api/registrieren", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age, email, password, marketing }),
    });

    if (res.ok) {
      setIsSuccess(true);
    } else {
      const data = await res.json();
      setRegisterErrors((prev) => ({
        ...prev,
        form: data.error ?? "Registrierung fehlgeschlagen",
      }));
    }
  }

  async function login(e: React.FormEvent) {
    e.preventDefault();

    const validationErrors = validateLogin();
    setLoginErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      location.href = "/menuplane";
    } else {
      const data = await res.json();
      setLoginErrors((prev) => ({
        ...prev,
        form: data.error ?? "Anmeldung fehlgeschlagen",
      }));
    }
  }

  return isSuccess ? (
    <div className="grid w-full max-w-110 items-center gap-6 rounded-4xl border border-[#E1EAE3] bg-white p-5 md:p-8 text-center">
      <Image src="/SealCheck.svg" alt="" width={80} height={80} />
      <div className="flex flex-col gap-2">
        <h2 className="font-serif text-2xl font-bold leading-8 text-[#121E15]">
          Dein kostenloses Konto ist bereit!
        </h2>
        <p className="text-sm leading-5 text-[#586A5E]">
          Die Bestätigung wurde an deine E-Mail-Adresse gesendet.
        </p>
      </div>
      <Link
        href="/menuplane"
        className="flex h-12 w-full items-center justify-center rounded-full bg-[#FD7E00] font-semibold text-white transition hover:opacity-90"
      >
        Weitere Menüpläne entdecken
      </Link>
    </div>
  ) : (
    <div className="grid w-full max-w-110 items-center gap-6 rounded-4xl border border-[#E1EAE3] bg-white p-5 md:p-8 text-center">
      <div className="w-full flex items-center rounded-2xl bg-[#F4F7F4] p-1">
        <button
          className={`flex-1 rounded-xl px-4 py-2 font-semibold transition ${
            activeTab === "register"
              ? "bg-white text-[#121E15] shadow-[0px_2px_2px_rgba(0,0,0,0.04)]"
              : "text-[#586A5E]"
          }`}
          onClick={() => setActiveTab("register")}
        >
          Konto erstellen
        </button>

        <button
          className={`flex-1 rounded-xl px-4 py-2 font-semibold transition ${
            activeTab === "login"
              ? "bg-white text-[#121E15] shadow-[0px_2px_2px_rgba(0,0,0,0.04)]"
              : "text-[#586A5E]"
          }`}
          onClick={() => setActiveTab("login")}
        >
          Anmelden
        </button>
      </div>

      {activeTab === "register" ? (
        <>
          <div className="flex flex-col gap-2 px-1">
            <h1 className="font-serif text-2xl font-bold leading-8 text-[#121E15]">
              Cook&amp;Eat – Jetzt registrieren
            </h1>
            <p className="text-sm leading-5 text-[#586A5E]">
              Ein kostenloses Konto, ein Klick – und dein Menüplan ist als PDF startklar.
            </p>
          </div>

          <form onSubmit={submit} noValidate className="flex flex-col gap-3">
            <FloatingLabelInput
              label="Dein Name (optional)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Dropdown
              label="Dein Alter"
              value={age}
              min={16}
              max={120}
              error={registerErrors.age}
              onChange={(value) => {
                setAge(value);
                if (registerErrors.age) {
                  setRegisterErrors((prev) => ({ ...prev, age: undefined }));
                }
              }}
            />

            <FloatingLabelInput
              type="email"
              label="Deine E-Mail-Adresse"
              value={email}
              error={registerErrors.email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (registerErrors.email) {
                  setRegisterErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
            />

            <div className="flex flex-col gap-1">
              <FloatingLabelInput
                type={showPassword ? "text" : "password"}
                label="Passwort"
                value={password}
                error={registerErrors.password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (registerErrors.password) {
                    setRegisterErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    <Image src="/Eye.svg" alt="" width={20} height={20} />
                  </button>
                }
              />
              {!registerErrors.password && (
                <p className="px-1 text-xs text-[#97A39B]">Mindestens 6 Zeichen</p>
              )}
            </div>

            <Checkbox
              checked={agree}
              error={registerErrors.agree}
              onChange={(checked) => {
                setAgree(checked);
                if (registerErrors.agree) {
                  setRegisterErrors((prev) => ({ ...prev, agree: undefined }));
                }
              }}
            >
              Ich stimme der Verarbeitung meiner Daten gemäß der {" "}
              <a href="#" className="text-[#1D83E8]">
                Datenschutzerklärung zu
              </a>
              <span className="text-[#C0392B]">*</span>
            </Checkbox>

            <Checkbox checked={marketing} onChange={setMarketing}>
              Ich möchte neue Menüpläne, Kochtipps und Angebote per E-Mail erhalten. (optional — jederzeit abbestellbar)
            </Checkbox>

            {registerErrors.form && (
              <p className="px-1 text-center text-sm text-[#C0392B]">{registerErrors.form}</p>
            )}

            <div className="mt-1 flex flex-col items-center gap-3">
              <button
                type="submit"
                className="h-12 w-full rounded-full bg-[#FD7E00] font-semibold text-white transition hover:opacity-90"
              >
                Konto erstellen &amp; herunterladen
              </button>
              <p className="text-center text-xs text-[#586A5E]">
                Für immer kostenlos, keine Zahlung erforderlich
              </p>
            </div>
          </form>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-2 px-1">
            <h2 className="font-serif text-2xl font-bold leading-8 text-[#121E15]">
              Willkommen zurück
            </h2>
            <p className="text-sm leading-5 text-[#586A5E]">
              Melde dich an, um deine Menüplan-PDFs herunterzuladen.
            </p>
          </div>

          <form onSubmit={login} noValidate className="flex flex-col gap-3">
            <FloatingLabelInput
              type="email"
              label="E-Mail-Adresse"
              value={email}
              error={loginErrors.email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (loginErrors.email) {
                  setLoginErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
            />

            <FloatingLabelInput
              type={showPassword ? "text" : "password"}
              label="Passwort"
              value={password}
              error={loginErrors.password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (loginErrors.password) {
                  setLoginErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <Image src="/Eye.svg" alt="" width={20} height={20} />
                </button>
              }
            />

            {loginErrors.form && (
              <p className="px-1 text-center text-sm text-[#C0392B]">{loginErrors.form}</p>
            )}

            <button
              type="submit"
              className="mt-1 h-12 w-full rounded-full bg-[#FD7E00] font-semibold text-white transition hover:opacity-90"
            >
              Anmelden
            </button>
          </form>
        </>
      )}
    </div>
  );
}