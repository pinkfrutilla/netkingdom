"use client";

import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import {
  Award,
  Calculator,
  Eye,
  EyeOff,
  FileUp,
  FolderHeart,
  Layers,
  Link2,
  ListChecks,
  MessageSquare,
  MessageSquareOff,
  ShieldCheck,
  Sparkles,
  Terminal,
  Trophy,
  UploadCloud,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import {
  ACHIEVEMENTS_DEF,
  CISCO_BANK,
  DANCES_DEF,
  KNIGHT_BGS_DEF,
  KNIGHT_SPRITES,
  OUTFITS_DEF,
  PRAISES,
  PRINCESS_BGS_DEF,
  PRINCESS_SPRITES,
  ROASTS,
  STICKMAN_BGS_DEF,
  VICTORY_SPEECHES,
  WEAPONS_DEF,
  generateSubnetQuestion,
  type Flashcard,
  type MCQItem,
  type MoodType,
  type SectionId,
  type StudyMode,
  type SubnetQuestion,
  type ThemeMode,
} from "@/data/ciscoBank";

interface UserProfileState {
  theme: ThemeMode;
  showDialog: boolean;
  showCharacter: boolean;
  equippedOutfit: string;
  equippedWeapon: string;
  equippedDance: string;
  princessBg: string;
  knightBg: string;
  stickmanBg: string;
  stickmanColor: string;
  soundOn: boolean;
  hearts: number;
  xp: number;
  streak: number;
  bestStreak: number;
  subnetSolved: number;
  cliSolved: number;
  badges: string[];
}

const DEFAULT_PROFILE: UserProfileState = {
  theme: "princess",
  showDialog: true,
  showCharacter: true,
  equippedOutfit: "pink",
  equippedWeapon: "iron",
  equippedDance: "jump",
  princessBg: "palace",
  knightBg: "dragon",
  stickmanBg: "clean",
  stickmanColor: "#2563EB",
  soundOn: true,
  hearts: 3,
  xp: 0,
  streak: 0,
  bestStreak: 0,
  subnetSolved: 0,
  cliSolved: 0,
  badges: [],
};

const DISASTERS = [
  {
    id: "router" as const,
    title: "¡ROUTER EN LA CABEZA!",
    msg: "¡BONK! Un Router Cisco 2911 cayó del techo directo encima por perder los 3 corazones. ¡Revive y configura bien esa red! 📡💫",
  },
  {
    id: "switch" as const,
    title: "¡APLASTADO POR UN SWITCH!",
    msg: "¡CRASH! Un Switch Cisco Catalyst de 24 puertos cayó encima en modo err-disabled. ¡Reinicia la partida para levantarlo! 🔌💥",
  },
  {
    id: "snake" as const,
    title: "¡MORDIDA DE CABLE RJ-45!",
    msg: "¡CHOMP! Un cable Ethernet Cat6 salvaje atacó como serpiente y cortó toda la conexión. ¡Revive y vuelve al ataque! 🐍⚡",
  },
];

function getCardBgStyle(profile: UserProfileState): React.CSSProperties {
  if (profile.theme === "princess") {
    const bg = PRINCESS_BGS_DEF.find((b) => b.id === profile.princessBg) || PRINCESS_BGS_DEF[0];
    return bg.img
      ? { backgroundImage: `url('${bg.img}')`, backgroundSize: "cover", backgroundPosition: "center" }
      : { background: bg.css };
  }
  if (profile.theme === "knight") {
    const bg = KNIGHT_BGS_DEF.find((b) => b.id === profile.knightBg) || KNIGHT_BGS_DEF[0];
    return bg.img
      ? { backgroundImage: `url('${bg.img}')`, backgroundSize: "cover", backgroundPosition: "center" }
      : { background: bg.css };
  }
  const bg = STICKMAN_BGS_DEF.find((b) => b.id === profile.stickmanBg) || STICKMAN_BGS_DEF[0];
  return {
    background: bg.css,
    backgroundSize: bg.id === "grid" ? "16px 16px" : "cover",
  };
}

function DisasterOverlay({ id }: { id: "router" | "switch" | "snake" }) {
  if (id === "router") {
    return (
      <div className="defeat-drop absolute top-2 z-20 flex flex-col items-center pointer-events-none">
        <svg viewBox="0 0 64 28" className="w-28 h-12 pixel-svg drop-shadow-lg">
          <rect x="2" y="4" width="60" height="20" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <rect x="4" y="6" width="56" height="4" fill="#334155" />
          <rect x="6" y="14" width="6" height="6" fill="#0F172A" />
          <rect x="14" y="14" width="6" height="6" fill="#0F172A" />
          <rect x="22" y="14" width="6" height="6" fill="#0F172A" />
          <rect x="36" y="15" width="4" height="4" fill="#EF4444" />
          <rect x="43" y="15" width="4" height="4" fill="#F59E0B" />
          <rect x="50" y="15" width="4" height="4" fill="#22C55E" />
        </svg>
        <span className="px-1.5 py-0.5 rounded bg-slate-900 text-amber-300 text-[9px] font-mono font-bold -mt-1">
          CISCO 2911 · BONK!
        </span>
      </div>
    );
  }
  if (id === "switch") {
    return (
      <div className="defeat-drop absolute top-2 z-20 flex flex-col items-center pointer-events-none">
        <svg viewBox="0 0 72 26" className="w-32 h-12 pixel-svg drop-shadow-lg">
          <rect x="2" y="3" width="68" height="20" fill="#0F4C5C" stroke="#082F49" strokeWidth="2" />
          {[6, 12, 18, 24, 30, 36].map((x, idx) => (
            <React.Fragment key={x}>
              <rect x={x} y="8" width="4" height="4" fill={idx % 3 === 0 ? "#FACC15" : "#EF4444"} />
              <rect x={x} y="14" width="4" height="4" fill="#0F172A" />
            </React.Fragment>
          ))}
          <rect x="48" y="9" width="16" height="8" fill="#082F49" />
        </svg>
        <span className="px-1.5 py-0.5 rounded bg-cyan-950 text-red-300 text-[9px] font-mono font-bold -mt-1">
          CATALYST 2960 · ERR-DISABLED!
        </span>
      </div>
    );
  }
  return (
    <div className="defeat-snake absolute right-0 bottom-8 z-20 flex flex-col items-end pointer-events-none">
      <svg viewBox="0 0 80 42" className="w-32 h-16 pixel-svg drop-shadow-lg">
        <path d="M78 30 C64 38, 56 14, 42 22 C30 28, 24 14, 14 18" stroke="#2563EB" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M78 30 C64 38, 56 14, 42 22 C30 28, 24 14, 14 18" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" fill="none" />
        <rect x="2" y="11" width="16" height="14" rx="2" fill="#FDE047" stroke="#854D0E" strokeWidth="2" />
        <rect x="5" y="13" width="3" height="3" fill="#DC2626" />
        <rect x="11" y="13" width="3" height="3" fill="#DC2626" />
        <polygon points="3,25 6,31 9,25" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
        <polygon points="10,25 13,31 16,25" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1" />
      </svg>
      <span className="px-1.5 py-0.5 rounded bg-blue-900 text-yellow-300 text-[9px] font-mono font-bold -mt-2">
        CAT6 RJ-45 · ¡CHOMP!
      </span>
    </div>
  );
}

function CharacterVisual({
  profile,
  mood,
  forceDance = false,
  disasterId,
}: {
  profile: UserProfileState;
  mood: MoodType;
  forceDance?: boolean;
  disasterId?: "router" | "switch" | "snake";
}) {
  if (profile.theme === "normal") {
    const isAngry = mood === "angry";
    const isHappy = mood === "happy" || forceDance;
    const isDefeat = mood === "defeat";
    const stroke =
      isAngry || isDefeat
        ? "#EF4444"
        : profile.stickmanBg === "cyber" && profile.stickmanColor === "#0F172A"
          ? "#38BDF8"
          : profile.stickmanColor;

    if (isDefeat) {
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          {disasterId && <DisasterOverlay id={disasterId} />}
          <span className="dizzy-spin absolute top-6 left-4 text-lg pointer-events-none">💫</span>
          <svg viewBox="0 0 110 115" className="w-40 h-40" fill="none">
            <g className="part-head-dead">
              <circle cx="55" cy="28" r="14" stroke={stroke} strokeWidth="4.5" fill="#FEE2E2" />
              <path d="M47 24L51 28M51 24L47 28M59 24L63 28M63 24L59 28" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
              <path d="M49 34H61" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <line x1="55" y1="44" x2="55" y2="75" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" className="part-torso-dead" />
            <line x1="53" y1="52" x2="31" y2="66" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" className="part-arml-dead" />
            <line x1="57" y1="52" x2="79" y2="66" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" className="part-armr-dead" />
            <line x1="54" y1="77" x2="39" y2="104" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" className="part-legl-dead" />
            <line x1="56" y1="77" x2="71" y2="104" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" className="part-legr-dead" />
          </svg>
        </div>
      );
    }

    const danceDef = DANCES_DEF.find((d) => d.id === profile.equippedDance) || DANCES_DEF[0];
    const animClass = isAngry ? "char-angry" : isHappy ? danceDef.anim : "char-idle";
    const isDisco = isHappy && profile.equippedDance === "disco";
    const isRobot = isHappy && profile.equippedDance === "robot";

    return (
      <div className="relative w-full h-full flex items-center justify-center">
        {isAngry && <span className="steam-puff absolute top-1 right-6 text-2xl pointer-events-none">💢</span>}
        {isHappy && (
          <>
            <span className="sparkle-star absolute top-2 left-3 text-lg pointer-events-none">{danceDef.icon}</span>
            <span className="sparkle-star absolute top-2 right-3 text-lg pointer-events-none">✨</span>
          </>
        )}
        <svg viewBox="0 0 110 115" className={`w-40 h-40 ${animClass}`} fill="none">
          <circle cx="55" cy="28" r="14" stroke={stroke} strokeWidth="4.5" fill={isAngry ? "#FEE2E2" : "#FFFFFF"} />
          {isAngry ? (
            <>
              <path d="M46 23L52 26M64 23L58 26" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="49" cy="27" r="1.6" fill={stroke} />
              <circle cx="61" cy="27" r="1.6" fill={stroke} />
              <ellipse cx="55" cy="34" rx="4" ry="2.6" stroke={stroke} strokeWidth="2.2" fill="#FFFFFF" />
            </>
          ) : isHappy ? (
            <>
              <path d="M46 27C47.5 24 50.5 24 52 27M58 27C59.5 24 62.5 24 64 27" stroke={stroke} strokeWidth="2.3" strokeLinecap="round" />
              <path d="M48 31C50 36 60 36 62 31Z" fill={stroke} />
            </>
          ) : (
            <>
              <circle cx="49.5" cy="26" r="1.9" fill={stroke} />
              <circle cx="60.5" cy="26" r="1.9" fill={stroke} />
              <path d="M49 32C51 35 59 35 61 32" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            </>
          )}
          <line x1="55" y1="42" x2="55" y2="76" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" />
          {isDisco ? (
            <path d="M55 52L82 22M55 52L32 66L24 56" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          ) : isRobot ? (
            <path d="M55 52L34 52L34 36M55 52L76 52L76 68" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          ) : isHappy ? (
            <path d="M55 52L26 26M55 52L84 26" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" />
          ) : isAngry ? (
            <>
              <path d="M55 52L34 62L42 70" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
              <g className="stickman-angry-arm">
                <path d="M55 52L80 34L86 18" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="86" cy="16" r="4.5" fill={stroke} />
              </g>
            </>
          ) : (
            <path d="M55 52L33 66M55 52L77 66" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" />
          )}
          {isHappy ? (
            <path d="M55 76L34 98M55 76L76 98" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" />
          ) : isAngry ? (
            <path d="M55 76L36 102M55 76L72 94L78 104" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M55 76L40 104M55 76L70 104" stroke={stroke} strokeWidth="4.5" strokeLinecap="round" />
          )}
        </svg>
      </div>
    );
  }

  const isPrincess = profile.theme === "princess";
  let src = isPrincess
    ? PRINCESS_SPRITES[profile.equippedOutfit] || PRINCESS_SPRITES.pink
    : KNIGHT_SPRITES[profile.equippedWeapon] || KNIGHT_SPRITES.iron;

  if (mood === "angry" || mood === "defeat") {
    src = isPrincess ? PRINCESS_SPRITES.angry : KNIGHT_SPRITES.angry;
  } else if (mood === "happy") {
    if (isPrincess && profile.equippedOutfit === "pink") src = PRINCESS_SPRITES.happy;
    if (!isPrincess && profile.equippedWeapon === "iron") src = KNIGHT_SPRITES.happy;
  }

  if (mood === "defeat") {
    return (
      <div className="relative w-full h-full flex items-end justify-center pb-2">
        {disasterId && <DisasterOverlay id={disasterId} />}
        <span className="dizzy-spin absolute top-8 left-4 text-xl z-20">💫</span>
        <span className="dizzy-spin absolute top-10 right-4 text-lg z-20">⭐</span>
        <img
          src={src}
          alt="Derrota"
          className={`sprite-img w-36 h-36 select-none ${isPrincess ? "defeat-princess" : "defeat-knight"}`}
        />
      </div>
    );
  }

  const animClass = mood === "angry" ? "char-angry" : mood === "happy" ? "char-happy" : "char-idle";

  return (
    <div className="relative w-full h-full flex items-end justify-center pb-1">
      {mood === "angry" && (
        <>
          <span className="steam-puff absolute top-1 left-2 text-lg pointer-events-none">💢</span>
          <span className="steam-puff absolute top-1 right-2 text-lg pointer-events-none">🔥</span>
        </>
      )}
      {mood === "happy" && (
        <>
          <span className="sparkle-star absolute top-2 left-2 text-lg pointer-events-none">✨</span>
          <span className="sparkle-star absolute top-2 right-2 text-lg pointer-events-none">{isPrincess ? "💖" : "⭐"}</span>
        </>
      )}
      <img src={src} alt="Personaje 8-bit" className={`sprite-img w-44 h-44 max-w-full ${animClass} select-none`} />
    </div>
  );
}

export default function HomePage() {
  const [profile, setProfile] = useState<UserProfileState>(DEFAULT_PROFILE);
  const [user, setUser] = useState<{ id: string; email: string; name: string } | null>(null);
  const [section, setSection] = useState<SectionId>("ccna1");
  const [mode, setMode] = useState<StudyMode>("flashcards");
  const [mood, setMood] = useState<MoodType>("idle");
  const [speech, setSpeech] = useState("¡Hola! Elige un modo de Cisco y demuestra si de verdad sabes de redes 👑");
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);

  // Custom private study material
  const [customFlashcards, setCustomFlashcards] = useState<Flashcard[]>([]);
  const [customMcq, setCustomMcq] = useState<MCQItem[]>([]);

  // Exercise states
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [mcqIndex, setMcqIndex] = useState(0);
  const [mcqChoice, setMcqChoice] = useState<number | null>(null);
  const [cliIndex, setCliIndex] = useState(0);
  const [cliChoice, setCliChoice] = useState<number | null>(null);
  const [matchSetIndex, setMatchSetIndex] = useState(0);
  const [matchLeft, setMatchLeft] = useState<number | null>(null);
  const [matchDone, setMatchDone] = useState<number[]>([]);
  const [matchRightOrder, setMatchRightOrder] = useState<{ idx: number; text: string }[]>([]);
  const [subnetQ, setSubnetQ] = useState<SubnetQuestion>(() => generateSubnetQuestion());
  const [subnetChoice, setSubnetChoice] = useState<string | null>(null);
  const [showSubnetHint, setShowSubnetHint] = useState(false);

  // Modals
  const [showGearModal, setShowGearModal] = useState(false);
  const [gearTab, setGearTab] = useState<"main" | "bg">("main");
  const [showBadgesModal, setShowBadgesModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [victoryTitle, setVictoryTitle] = useState<string | null>(null);
  const [activeDisaster, setActiveDisaster] = useState<(typeof DISASTERS)[number] | null>(null);

  // Auth form
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  // Upload form
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [pasteNotes, setPasteNotes] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadMsg, setUploadMsg] = useState("");

  const moodTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const pushToast = (text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  const playTone = (type: "correct" | "wrong" | "victory" | "defeat" | "badge" | "flip") => {
    if (!profile.soundOn) return;
    try {
      if (!audioCtxRef.current) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AC();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = profile.theme === "normal" ? "sine" : "square";

      if (type === "correct") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.08);
        osc.frequency.setValueAtTime(783.99, now + 0.16);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
        osc.start(now);
        osc.stop(now + 0.33);
      } else if (type === "victory") {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.12);
        osc.frequency.setValueAtTime(1046.5, now + 0.25);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc.start(now);
        osc.stop(now + 0.56);
      } else if (type === "defeat") {
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.setValueAtTime(180, now + 0.15);
        osc.frequency.setValueAtTime(95, now + 0.35);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.start(now);
        osc.stop(now + 0.62);
      } else if (type === "wrong") {
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.setValueAtTime(140, now + 0.12);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.start(now);
        osc.stop(now + 0.36);
      } else {
        osc.frequency.setValueAtTime(587.33, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.start(now);
        osc.stop(now + 0.18);
      }
    } catch {}
  };

  // Load local fallback + Supabase session on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("netkingdom_official_v1");
      if (saved) setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(saved) });
      const savedMat = localStorage.getItem("netkingdom_materials_v1");
      if (savedMat) {
        const parsed = JSON.parse(savedMat);
        setCustomFlashcards(parsed.flashcards || []);
        setCustomMcq(parsed.mcq || []);
      }
    } catch {}

    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        hydrateFromSupabase(data.session.user.id, data.session.user.email || "");
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, sess) => {
      if (sess?.user) {
        hydrateFromSupabase(sess.user.id, sess.user.email || "");
      } else {
        setUser(null);
      }
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  const hydrateFromSupabase = async (uid: string, email: string) => {
    if (!supabase) return;
    const { data: prof } = await supabase.from("profiles").select("*").eq("id", uid).single();
    if (prof) {
      setUser({ id: uid, email, name: prof.display_name || email.split("@")[0] });
      setProfile((prev) => ({
        ...prev,
        theme: (prof.theme as ThemeMode) || "princess",
        showDialog: prof.show_dialog ?? true,
        showCharacter: prof.show_character ?? true,
        equippedOutfit: prof.equipped_outfit || "pink",
        equippedWeapon: prof.equipped_weapon || "iron",
        equippedDance: prof.equipped_dance || "jump",
        princessBg: prof.princess_bg || "palace",
        knightBg: prof.knight_bg || "dragon",
        stickmanBg: prof.stickman_bg || "clean",
        stickmanColor: prof.stickman_color || "#2563EB",
        hearts: prof.hearts ?? 3,
        xp: prof.xp ?? 0,
        streak: prof.streak ?? 0,
        bestStreak: prof.best_streak ?? 0,
        subnetSolved: prof.subnet_solved ?? 0,
        cliSolved: prof.cli_solved ?? 0,
        badges: Array.isArray(prof.badges) ? prof.badges : [],
      }));
    } else {
      setUser({ id: uid, email, name: email.split("@")[0] });
    }

    const { data: mats } = await supabase
      .from("user_materials")
      .select("*")
      .eq("user_id", uid)
      .order("created_at", { ascending: false });
    if (mats) {
      const fcs: Flashcard[] = [];
      const mcqs: MCQItem[] = [];
      mats.forEach((m) => {
        if (Array.isArray(m.flashcards)) fcs.push(...m.flashcards);
        if (Array.isArray(m.mcq)) mcqs.push(...m.mcq);
      });
      setCustomFlashcards(fcs);
      setCustomMcq(mcqs);
    }
  };

  const syncProfile = (next: UserProfileState) => {
    setProfile(next);
    try {
      localStorage.setItem("netkingdom_official_v1", JSON.stringify(next));
    } catch {}
    if (supabase && user) {
      supabase
        .from("profiles")
        .update({
          theme: next.theme,
          show_dialog: next.showDialog,
          show_character: next.showCharacter,
          equipped_outfit: next.equippedOutfit,
          equipped_weapon: next.equippedWeapon,
          equipped_dance: next.equippedDance,
          princess_bg: next.princessBg,
          knight_bg: next.knightBg,
          stickman_bg: next.stickmanBg,
          stickman_color: next.stickmanColor,
          hearts: next.hearts,
          xp: next.xp,
          streak: next.streak,
          best_streak: next.bestStreak,
          subnet_solved: next.subnetSolved,
          cli_solved: next.cliSolved,
          badges: next.badges,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id)
        .then(() => {});
    }
  };

  const activeData =
    section === "custom"
      ? {
          title: "Mis Apuntes Privados (PPTs e Informes)",
          flashcards: customFlashcards,
          mcq: customMcq,
          matches: CISCO_BANK.ccna1.matches,
          cli: CISCO_BANK.ccna1.cli,
        }
      : CISCO_BANK[section === "upload" ? "ccna1" : section];

  useEffect(() => {
    const set = activeData.matches[matchSetIndex % activeData.matches.length];
    setMatchLeft(null);
    setMatchDone([]);
    setMatchRightOrder(set.pairs.map((p, idx) => ({ idx, text: p.right })).sort(() => Math.random() - 0.5));
  }, [section, matchSetIndex]);

  const triggerMood = (nextMood: MoodType, text: string) => {
    setMood(nextMood);
    setSpeech(text);
    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    if (nextMood !== "idle") {
      moodTimerRef.current = setTimeout(() => setMood("idle"), 2800);
    }
  };

  const isUnlocked = (requiredBadges: string[]) =>
    requiredBadges.length === 0 || requiredBadges.some((b) => profile.badges.includes(b));

  const recordCorrect = (xpGain: number, extraType?: "subnet" | "cli" | "match", celebrateWin = false) => {
    const nextStreak = profile.streak + 1;
    const nextSubnet = profile.subnetSolved + (extraType === "subnet" ? 1 : 0);
    const nextCli = profile.cliSolved + (extraType === "cli" ? 1 : 0);
    const nextBadges = [...profile.badges];

    const addBadge = (id: string) => {
      if (!nextBadges.includes(id)) {
        nextBadges.push(id);
        const def = ACHIEVEMENTS_DEF.find((a) => a.id === id);
        if (def) pushToast(`${def.icon} ¡Logro desbloqueado: ${def.title}!`);
      }
    };

    addBadge("first_right");
    if (nextStreak >= 5) addBadge("streak_5");
    if (nextSubnet >= 3) addBadge("subnet_pro");
    if (nextCli >= 3) addBadge("cli_ninja");
    if (extraType === "match") addBadge("match_win");

    const next: UserProfileState = {
      ...profile,
      xp: profile.xp + xpGain,
      streak: nextStreak,
      bestStreak: Math.max(profile.bestStreak, nextStreak),
      subnetSolved: nextSubnet,
      cliSolved: nextCli,
      badges: nextBadges,
    };
    syncProfile(next);

    playTone("correct");
    const praises = PRAISES[profile.theme];
    triggerMood("happy", praises[Math.floor(Math.random() * praises.length)]);

    if (celebrateWin || (nextStreak > 0 && nextStreak % 5 === 0)) {
      playTone("victory");
      setVictoryTitle(nextStreak % 5 === 0 ? `¡RACHA DE ${nextStreak}!` : "¡FELICITACIONES!");
      confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
    }
  };

  const recordWrong = () => {
    const nextHearts = Math.max(0, profile.hearts - 1);
    const next: UserProfileState = { ...profile, hearts: nextHearts, streak: 0 };
    syncProfile(next);
    playTone("wrong");
    const roasts = ROASTS[profile.theme];
    triggerMood("angry", roasts[Math.floor(Math.random() * roasts.length)]);

    if (nextHearts <= 0) {
      playTone("defeat");
      const picked = DISASTERS[Math.floor(Math.random() * DISASTERS.length)];
      setActiveDisaster(picked);
    }
  };

  const handleRestartRun = () => {
    syncProfile({ ...profile, hearts: 3, streak: 0 });
    setActiveDisaster(null);
    setMcqIndex(0);
    setMcqChoice(null);
    setCliIndex(0);
    setCliChoice(null);
    setMatchDone([]);
    setMatchLeft(null);
    setSubnetQ(generateSubnetQuestion());
    setSubnetChoice(null);
    triggerMood("idle", "¡Partida reiniciada con 3 corazones! Ahora sí vamos a ganar ✨");
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    if (!supabase) {
      setUser({ id: "local", email: authEmail, name: authName || authEmail.split("@")[0] });
      setShowAccountModal(false);
      pushToast("Sesión local activada (conecta Supabase en Vercel para sincronizar en la nube).");
      return;
    }
    setAuthLoading(true);
    try {
      if (authMode === "signup") {
        const { error } = await supabase.auth.signUp({
          email: authEmail,
          password: authPassword,
          options: { data: { display_name: authName || authEmail.split("@")[0] } },
        });
        if (error) throw error;
        pushToast("¡Cuenta creada! Revisa tu correo o inicia sesión.");
        setShowAccountModal(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: authEmail,
          password: authPassword,
        });
        if (error) throw error;
        pushToast("¡Bienvenida/o de vuelta!");
        setShowAccountModal(false);
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : "Error de autenticación");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleUploadAnalyze = async () => {
    if (!uploadFile && !pasteNotes.trim()) {
      pushToast("⚠️ Sube un archivo (.pptx, .pdf, .txt) o pega tus apuntes.");
      return;
    }
    setUploading(true);
    setUploadMsg("");
    try {
      const fd = new FormData();
      if (uploadFile) fd.append("file", uploadFile);
      if (pasteNotes.trim()) fd.append("notes", pasteNotes.trim());

      const res = await fetch("/api/analyze-material", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al analizar material");

      const newFcs: Flashcard[] = data.flashcards || [];
      const newMcq: MCQItem[] = data.mcq || [];
      const mergedFcs = [...newFcs, ...customFlashcards];
      const mergedMcq = [...newMcq, ...customMcq];
      setCustomFlashcards(mergedFcs);
      setCustomMcq(mergedMcq);

      try {
        localStorage.setItem("netkingdom_materials_v1", JSON.stringify({ flashcards: mergedFcs, mcq: mergedMcq }));
      } catch {}

      if (supabase && user) {
        await supabase.from("user_materials").insert({
          user_id: user.id,
          source_name: data.sourceName || "Mis Apuntes",
          flashcards: newFcs,
          mcq: newMcq,
        });
      }

      if (!profile.badges.includes("uploader")) {
        syncProfile({ ...profile, badges: [...profile.badges, "uploader"] });
        pushToast("📚 ¡Logro desbloqueado: Apuntes Propios!");
      }

      setUploadMsg(`¡Listo! Gemini generó ${newFcs.length} flashcards y ${newMcq.length} preguntas privadas en Mis Apuntes.`);
      triggerMood("happy", `¡Genial! Ya cargué ${newFcs.length} flashcards y ${newMcq.length} preguntas de tu clase ✨`);
    } catch (err) {
      setUploadMsg(err instanceof Error ? err.message : "Error al analizar el archivo.");
    } finally {
      setUploading(false);
    }
  };

  const pct = Math.min(100, Math.round((profile.xp / 300) * 100));
  const themeClass = `theme-${profile.theme}`;

  return (
    <div className={`${themeClass} min-h-screen flex flex-col`}>
      {/* HEADER */}
      <header className="header-bar sticky top-0 z-30 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="pixel-font text-sm sm:text-base leading-tight">
              {profile.theme === "princess"
                ? "NetPrincess CCNA"
                : profile.theme === "knight"
                  ? "NetKnight CCNA"
                  : "Cisco NetStudy"}
            </h1>
            <p className="text-xs opacity-75">Academia de Redes Cisco · CCNA 1, 2 y 3</p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* 3-Mode Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-xl bg-black/5">
              {(
                [
                  { id: "princess", label: "👑 Princesa" },
                  { id: "knight", label: "⚔️ Caballero" },
                  { id: "normal", label: "📐 Stickman" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => syncProfile({ ...profile, theme: t.id })}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    profile.theme === t.id ? "nav-pill-active" : "opacity-70"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Stacked Diálogo + Personaje Toggles */}
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => syncProfile({ ...profile, showDialog: !profile.showDialog })}
                className={`btn-secondary px-2.5 py-1 text-[11px] flex items-center gap-1.5 ${
                  !profile.showDialog ? "opacity-60 line-through" : ""
                }`}
              >
                {profile.showDialog ? <MessageSquare className="w-3.5 h-3.5" /> : <MessageSquareOff className="w-3.5 h-3.5" />}
                <span>Diálogo</span>
              </button>
              <button
                type="button"
                onClick={() => syncProfile({ ...profile, showCharacter: !profile.showCharacter })}
                className={`btn-secondary px-2.5 py-1 text-[11px] flex items-center gap-1.5 ${
                  !profile.showCharacter ? "opacity-60 line-through" : ""
                }`}
              >
                {profile.showCharacter ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>Personaje</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => syncProfile({ ...profile, soundOn: !profile.soundOn })}
              className="btn-secondary p-2"
              title="Sonido"
            >
              {profile.soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setShowAccountModal(true)}
              className="btn-primary px-3 py-1.5 text-xs flex items-center gap-1.5"
            >
              <User className="w-4 h-4" />
              <span>{user ? user.name : "Mi Cuenta"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <main className="max-w-6xl w-full mx-auto px-4 py-5 flex-1 flex flex-col gap-5">
        {/* PROGRESS + HEARTS */}
        <section className="app-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 min-w-[200px]">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <span className="flex items-center gap-1.5">
                <Trophy className="w-4 h-4" /> Progreso Total CCNA ({profile.xp} XP)
              </span>
              <span>{pct}%</span>
            </div>
            <div className="progress-track w-full h-3.5 rounded-full overflow-hidden">
              <div className="progress-fill h-full rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4 flex-wrap">
            <div>
              <span className="text-[11px] uppercase tracking-wider opacity-70 font-semibold block">Vidas</span>
              <div className="flex items-center gap-1 mt-0.5 text-lg">
                {[0, 1, 2].map((i) => (
                  <span key={i}>{i < profile.hearts ? "❤️" : "🤍"}</span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider opacity-70 font-semibold block">Racha</span>
              <span className="font-bold text-base">🔥 {profile.streak}</span>
            </div>
            <button
              type="button"
              onClick={() => setShowBadgesModal(true)}
              className="btn-secondary px-3 py-2 text-xs flex items-center gap-1.5"
            >
              <Award className="w-4 h-4" />
              <span>Logros ({profile.badges.length}/7)</span>
            </button>
          </div>
        </section>

        {/* SECTION TABS */}
        <nav className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { id: "ccna1", label: "CCNA 1 · Fundamentos" },
              { id: "ccna2", label: "CCNA 2 · Switching & Routing" },
              { id: "ccna3", label: "CCNA 3 · Empresarial & OSPF" },
              { id: "custom", label: `Mis Apuntes (${customFlashcards.length + customMcq.length})`, icon: FolderHeart },
              { id: "upload", label: "Subir PPT / Informe", icon: UploadCloud },
            ] as const
          ).map((tab) => {
            const Icon = "icon" in tab ? tab.icon : null;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setSection(tab.id);
                  setFcIndex(0);
                  setFcFlipped(false);
                  setMcqIndex(0);
                  setMcqChoice(null);
                  setCliIndex(0);
                  setCliChoice(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap flex items-center gap-1.5 ${
                  section === tab.id ? "nav-pill-active" : "nav-pill"
                }`}
              >
                {Icon && <Icon className="w-4 h-4" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <aside className="lg:col-span-4 flex flex-col gap-4">
            {/* CHARACTER COMPANION CARD (Can be hidden completely by the "Personaje" toggle!) */}
            {profile.showCharacter && (
              <div
                className={`app-card relative overflow-hidden transition-all duration-300 ${
                  mood === "angry" ? "stage-angry-aura" : ""
                }`}
                style={getCardBgStyle(profile)}
              >
                <div className="companion-bg-overlay p-4 sm:p-5 flex flex-col items-center text-center relative z-10">
                  <div className="w-full flex items-center justify-between mb-2">
                    <span className="frosted-pill text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-sm">
                      {profile.theme === "princess" ? "Princesa 8-bit" : profile.theme === "knight" ? "Caballero 8-bit" : "Stickman"}
                    </span>
                    <span className="frosted-pill text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                      {mood === "angry" ? "¡Enojado! 💢" : mood === "happy" ? "¡Celebrando! ✨" : "Listo"}
                    </span>
                  </div>

                  <div className="w-48 h-48 flex items-center justify-center my-1 relative">
                    <CharacterVisual profile={profile} mood={mood} />
                  </div>

                  {profile.showDialog && (
                    <div
                      className={`app-card-soft w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium leading-snug mt-2 ${
                        mood === "angry" ? "border-red-400 bg-red-50 text-red-900" : "text-slate-900"
                      }`}
                    >
                      {speech}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setGearTab("main");
                      setShowGearModal(true);
                    }}
                    className="btn-primary w-full mt-3 py-2 px-3 text-xs flex items-center justify-center gap-1.5"
                  >
                    <span>{profile.theme === "knight" ? "⚔️" : profile.theme === "normal" ? "🕺" : "👗"}</span>
                    <span>
                      {profile.theme === "knight"
                        ? "Armería y Fondos"
                        : profile.theme === "normal"
                          ? "Bailes y Fondos"
                          : "Vestidor y Fondos"}
                    </span>
                  </button>

                  {profile.theme === "normal" && (
                    <div className="w-full mt-3 p-2.5 rounded-xl frosted-pill shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-slate-700">Color del Stickman:</span>
                        <input
                          type="color"
                          value={profile.stickmanColor}
                          onChange={(e) => {
                            const nextBadges = profile.badges.includes("stickman_style")
                              ? profile.badges
                              : [...profile.badges, "stickman_style"];
                            syncProfile({ ...profile, stickmanColor: e.target.value, badges: nextBadges });
                          }}
                          className="w-7 h-7 rounded cursor-pointer border border-slate-300"
                        />
                      </div>
                      <div className="flex items-center justify-center gap-2 flex-wrap">
                        {["#0F172A", "#2563EB", "#10B981", "#7C3AED", "#F59E0B", "#EC4899"].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              const nextBadges = profile.badges.includes("stickman_style")
                                ? profile.badges
                                : [...profile.badges, "stickman_style"];
                              syncProfile({ ...profile, stickmanColor: c, badges: nextBadges });
                            }}
                            className="w-7 h-7 rounded-full border-2 border-white shadow ring-1 ring-slate-300"
                            style={{ background: c }}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* MODE SELECTOR */}
            <div className={`app-card p-4 ${section === "upload" ? "opacity-50" : ""}`}>
              <h2 className="text-xs font-bold uppercase tracking-wider opacity-75 mb-3">Modos de Estudio y Juego</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {(
                  [
                    { id: "flashcards", label: "Flashcards Cisco", badge: "Repaso", icon: Layers },
                    { id: "mcq", label: "Selección Múltiple", badge: "3 ❤️", icon: ListChecks },
                    { id: "match", label: "Unir Conceptos", badge: "3 ❤️", icon: Link2 },
                    { id: "subnetting", label: "Subnetting IPv4", badge: "3 ❤️", icon: Calculator },
                    { id: "cli", label: "Escoge la Correcta (CLI)", badge: "3 ❤️", icon: Terminal },
                  ] as const
                ).map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        if (section === "upload") setSection("ccna1");
                        setMode(m.id);
                        setFcFlipped(false);
                        setMcqChoice(null);
                        setCliChoice(null);
                        setSubnetChoice(null);
                      }}
                      className={`px-3 py-2.5 rounded-xl text-left text-xs sm:text-sm font-semibold flex items-center justify-between ${
                        mode === m.id ? "nav-pill-active" : "nav-pill"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4" /> {m.label}
                      </span>
                      <span className="text-[11px] opacity-80">{m.badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* EXERCISE ARENA */}
          <section className="lg:col-span-8">
            <div className="app-card p-5 sm:p-6 min-h-[480px] flex flex-col justify-between">
              {section === "upload" ? (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                    Privado en tu Cuenta · Gemini API
                  </span>
                  <h2 className="pixel-font text-sm sm:text-base mt-0.5 mb-3">Subir PPTs e Informes de Clase</h2>
                  <p className="text-xs sm:text-sm opacity-80 mb-4">
                    Sube un archivo <strong>.pptx, .pdf o .txt</strong> (o pega tus apuntes) para que Gemini genere flashcards y preguntas Cisco privadas dentro de <strong>Mis Apuntes</strong>.
                  </p>

                  <label className="block app-card-soft border-dashed p-6 text-center cursor-pointer mb-4">
                    <div className="flex flex-col items-center gap-2">
                      <FileUp className="w-8 h-8" />
                      <span className="text-sm font-bold">
                        {uploadFile ? `Archivo: ${uploadFile.name}` : "Haz clic para seleccionar un .pptx, .pdf o .txt"}
                      </span>
                      <span className="text-xs opacity-70">Solo tú podrás ver y estudiar tu material</span>
                    </div>
                    <input
                      type="file"
                      accept=".pptx,.pdf,.txt,.md"
                      className="hidden"
                      onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                    />
                  </label>

                  <textarea
                    rows={4}
                    value={pasteNotes}
                    onChange={(e) => setPasteNotes(e.target.value)}
                    placeholder="O pega aquí tus apuntes de clase de redes..."
                    className="w-full p-3 rounded-xl border border-slate-300 text-xs sm:text-sm text-slate-900 bg-white mb-4"
                  />

                  <button
                    type="button"
                    disabled={uploading}
                    onClick={handleUploadAnalyze}
                    className="btn-primary px-5 py-2.5 text-xs sm:text-sm flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{uploading ? "Analizando con Gemini..." : "Analizar y Crear Preguntas"}</span>
                  </button>

                  {uploadMsg && (
                    <div className="mt-4 p-3.5 rounded-xl text-xs sm:text-sm bg-emerald-50 text-emerald-900 border border-emerald-300">
                      {uploadMsg}
                    </div>
                  )}
                </div>
              ) : mode === "flashcards" ? (
                activeData.flashcards.length === 0 ? (
                  <div className="my-auto text-center py-10">
                    <p className="font-bold mb-2">Aún no tienes flashcards en Mis Apuntes</p>
                    <button type="button" onClick={() => setSection("upload")} className="btn-primary px-4 py-2 text-sm">
                      Subir PPT / Informe
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <span className="text-xs font-bold uppercase opacity-70">{activeData.title}</span>
                          <h2 className="pixel-font text-sm sm:text-base mt-0.5">Flashcards Interactivas</h2>
                        </div>
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full app-card-soft">
                          {(fcIndex % activeData.flashcards.length) + 1} / {activeData.flashcards.length}
                        </span>
                      </div>
                      <div
                        className="flashcard-scene my-4 cursor-pointer"
                        onClick={() => {
                          setFcFlipped(!fcFlipped);
                          playTone("flip");
                        }}
                      >
                        <div className={`flashcard-inner ${fcFlipped ? "is-flipped" : ""}`}>
                          <div className="flashcard-face app-card-soft text-center">
                            <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 mb-3">
                              {activeData.flashcards[fcIndex % activeData.flashcards.length].tag}
                            </span>
                            <p className="text-lg sm:text-xl font-bold">
                              {activeData.flashcards[fcIndex % activeData.flashcards.length].front}
                            </p>
                            <span className="text-xs opacity-60 mt-5">Haz clic para girar</span>
                          </div>
                          <div className="flashcard-face flashcard-back app-card-soft text-center">
                            <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 mb-3">
                              Respuesta Verificada
                            </span>
                            <p className="text-sm sm:text-base font-medium">
                              {activeData.flashcards[fcIndex % activeData.flashcards.length].back}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-current/10">
                      <button
                        type="button"
                        onClick={() => {
                          setFcIndex((fcIndex - 1 + activeData.flashcards.length) % activeData.flashcards.length);
                          setFcFlipped(false);
                        }}
                        className="btn-secondary px-4 py-2 text-xs sm:text-sm"
                      >
                        ← Anterior
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const isLast = fcIndex % activeData.flashcards.length === activeData.flashcards.length - 1;
                          recordCorrect(10, undefined, isLast);
                          setFcIndex((fcIndex + 1) % activeData.flashcards.length);
                          setFcFlipped(false);
                        }}
                        className="btn-primary px-4 py-2 text-xs sm:text-sm"
                      >
                        ¡Lo domino! (+10 XP)
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFcIndex((fcIndex + 1) % activeData.flashcards.length);
                          setFcFlipped(false);
                        }}
                        className="btn-secondary px-4 py-2 text-xs sm:text-sm"
                      >
                        Siguiente →
                      </button>
                    </div>
                  </>
                )
              ) : mode === "mcq" ? (
                activeData.mcq.length === 0 ? (
                  <div className="my-auto text-center py-10">
                    <p className="font-bold mb-2">Sin preguntas aún en Mis Apuntes</p>
                    <button type="button" onClick={() => setSection("upload")} className="btn-primary px-4 py-2 text-sm">
                      Subir PPT / Informe
                    </button>
                  </div>
                ) : (
                  (() => {
                    const item = activeData.mcq[mcqIndex % activeData.mcq.length];
                    return (
                      <>
                        <div>
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <span className="text-xs font-bold uppercase opacity-70">{activeData.title}</span>
                              <h2 className="pixel-font text-sm sm:text-base mt-0.5">Selección Múltiple</h2>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-1 rounded-full app-card-soft">
                              {(mcqIndex % activeData.mcq.length) + 1} / {activeData.mcq.length}
                            </span>
                          </div>
                          <div className="app-card-soft p-4 mb-4 font-bold text-base">{item.q}</div>
                          <div className="grid gap-2.5">
                            {item.options.map((opt, idx) => {
                              const isRight = mcqChoice !== null && idx === item.answer;
                              const isWrong = mcqChoice === idx && idx !== item.answer;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  disabled={mcqChoice !== null || !!activeDisaster}
                                  onClick={() => {
                                    setMcqChoice(idx);
                                    if (idx === item.answer) recordCorrect(15, undefined, mcqIndex % activeData.mcq.length === activeData.mcq.length - 1);
                                    else recordWrong();
                                  }}
                                  className="btn-secondary px-4 py-3 text-left text-sm flex items-center gap-3"
                                  style={
                                    isRight
                                      ? { background: "#DCFCE7", borderColor: "#16A34A", color: "#14532D" }
                                      : isWrong
                                        ? { background: "#FEE2E2", borderColor: "#DC2626", color: "#7F1D1D" }
                                        : undefined
                                  }
                                >
                                  <span className="font-bold">{String.fromCharCode(65 + idx)}.</span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          {mcqChoice !== null && (
                            <div className="mt-4 p-3.5 rounded-xl text-xs sm:text-sm bg-slate-50 border text-slate-900">
                              {item.explain}
                            </div>
                          )}
                        </div>
                        <div className="flex justify-end pt-4 border-t border-current/10 mt-4">
                          {mcqChoice !== null && !activeDisaster && (
                            <button
                              type="button"
                              onClick={() => {
                                setMcqIndex((mcqIndex + 1) % activeData.mcq.length);
                                setMcqChoice(null);
                              }}
                              className="btn-primary px-5 py-2 text-sm"
                            >
                              Siguiente →
                            </button>
                          )}
                        </div>
                      </>
                    );
                  })()
                )
              ) : mode === "match" ? (
                (() => {
                  const set = activeData.matches[matchSetIndex % activeData.matches.length];
                  return (
                    <>
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-xs font-bold uppercase opacity-70">{activeData.title}</span>
                            <h2 className="pixel-font text-sm sm:text-base mt-0.5">Unir Conceptos: {set.title}</h2>
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full app-card-soft">
                            {matchDone.length} / {set.pairs.length}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="flex flex-col gap-2.5">
                            {set.pairs.map((p, idx) => (
                              <button
                                key={idx}
                                type="button"
                                disabled={matchDone.includes(idx) || !!activeDisaster}
                                onClick={() => setMatchLeft(idx)}
                                className={`px-3.5 py-3 rounded-xl text-left text-xs sm:text-sm font-bold ${
                                  matchDone.includes(idx)
                                    ? "bg-emerald-100 text-emerald-800 border-2 border-emerald-400 opacity-70"
                                    : matchLeft === idx
                                      ? "nav-pill-active"
                                      : "btn-secondary"
                                }`}
                              >
                                {p.left}
                              </button>
                            ))}
                          </div>
                          <div className="flex flex-col gap-2.5">
                            {matchRightOrder.map((item) => (
                              <button
                                key={item.idx}
                                type="button"
                                disabled={matchDone.includes(item.idx) || !!activeDisaster}
                                onClick={() => {
                                  if (matchLeft === null) return;
                                  if (item.idx === matchLeft) {
                                    const nextDone = [...matchDone, item.idx];
                                    setMatchDone(nextDone);
                                    setMatchLeft(null);
                                    const finished = nextDone.length === set.pairs.length;
                                    recordCorrect(finished ? 25 : 10, finished ? "match" : undefined, finished);
                                  } else {
                                    setMatchLeft(null);
                                    recordWrong();
                                  }
                                }}
                                className={`px-3.5 py-3 rounded-xl text-left text-xs sm:text-sm ${
                                  matchDone.includes(item.idx)
                                    ? "bg-emerald-100 text-emerald-800 border-2 border-emerald-400 opacity-70"
                                    : "btn-secondary"
                                }`}
                              >
                                {item.text}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-end pt-4 border-t border-current/10 mt-4">
                        <button
                          type="button"
                          onClick={() => setMatchSetIndex(matchSetIndex + 1)}
                          className="btn-primary px-4 py-2 text-xs sm:text-sm"
                        >
                          Otro Tablero →
                        </button>
                      </div>
                    </>
                  );
                })()
              ) : mode === "subnetting" ? (
                <>
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-xs font-bold uppercase opacity-70">Práctica Infinita · IPv4</span>
                        <h2 className="pixel-font text-sm sm:text-base mt-0.5">Desafío de Subnetting</h2>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full app-card-soft">
                        Resueltos: {profile.subnetSolved}
                      </span>
                    </div>
                    <div className="cli-box p-4 rounded-xl mb-4 font-mono">
                      <div className="text-xs opacity-70 mb-1">Host / Subred Cisco:</div>
                      <div className="text-xl font-bold text-amber-300">{subnetQ.ip}</div>
                    </div>
                    <p className="text-sm sm:text-base font-semibold mb-4">{subnetQ.ask}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {subnetQ.options.map((opt) => {
                        const isRight = subnetChoice !== null && opt === subnetQ.correct;
                        const isWrong = subnetChoice === opt && opt !== subnetQ.correct;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={subnetChoice !== null || !!activeDisaster}
                            onClick={() => {
                              setSubnetChoice(opt);
                              if (opt === subnetQ.correct) recordCorrect(20, "subnet", (profile.subnetSolved + 1) % 3 === 0);
                              else recordWrong();
                            }}
                            className="btn-secondary px-4 py-3 font-mono text-sm font-bold"
                            style={
                              isRight
                                ? { background: "#DCFCE7", borderColor: "#16A34A", color: "#14532D" }
                                : isWrong
                                  ? { background: "#FEE2E2", borderColor: "#DC2626", color: "#7F1D1D" }
                                  : undefined
                            }
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {(showSubnetHint || subnetChoice !== null) && (
                      <div className="mt-4 p-3.5 rounded-xl text-xs sm:text-sm bg-amber-50 text-amber-950 border border-amber-300">
                        <strong>Pista:</strong> {subnetQ.hint}
                      </div>
                    )}
                  </div>
                  <div className="flex justify-between pt-4 border-t border-current/10 mt-4">
                    <button
                      type="button"
                      onClick={() => setShowSubnetHint(!showSubnetHint)}
                      className="btn-secondary px-3.5 py-2 text-xs"
                    >
                      Ver Pista
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubnetQ(generateSubnetQuestion());
                        setSubnetChoice(null);
                        setShowSubnetHint(false);
                      }}
                      className="btn-primary px-4 py-2 text-xs sm:text-sm"
                    >
                      Nuevo Ejercicio →
                    </button>
                  </div>
                </>
              ) : (
                (() => {
                  const item = activeData.cli[cliIndex % activeData.cli.length];
                  return (
                    <>
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <span className="text-xs font-bold uppercase opacity-70">{activeData.title}</span>
                            <h2 className="pixel-font text-sm sm:text-base mt-0.5">Escoge la Correcta · Cisco IOS</h2>
                          </div>
                          <span className="text-xs font-bold px-2.5 py-1 rounded-full app-card-soft">
                            {(cliIndex % activeData.cli.length) + 1} / {activeData.cli.length}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base font-medium mb-3">{item.scenario}</p>
                        <div className="cli-box p-4 rounded-xl font-mono text-xs sm:text-sm mb-4">
                          <span className="text-pink-400 font-bold">{item.prompt}</span>{" "}
                          <span className="text-emerald-300">{cliChoice !== null ? item.options[cliChoice] : "_"}</span>
                        </div>
                        <div className="flex flex-col gap-2.5">
                          {item.options.map((cmd, idx) => {
                            const isRight = cliChoice !== null && idx === item.answer;
                            const isWrong = cliChoice === idx && idx !== item.answer;
                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={cliChoice !== null || !!activeDisaster}
                                onClick={() => {
                                  setCliChoice(idx);
                                  if (idx === item.answer) recordCorrect(20, "cli", cliIndex % activeData.cli.length === activeData.cli.length - 1);
                                  else recordWrong();
                                }}
                                className="btn-secondary px-4 py-3 text-left font-mono text-xs sm:text-sm"
                                style={
                                  isRight
                                    ? { background: "#DCFCE7", borderColor: "#16A34A", color: "#14532D" }
                                    : isWrong
                                      ? { background: "#FEE2E2", borderColor: "#DC2626", color: "#7F1D1D" }
                                      : undefined
                                }
                              >
                                {cmd}
                              </button>
                            );
                          })}
                        </div>
                        {cliChoice !== null && (
                          <div className="mt-4 p-3.5 rounded-xl text-xs sm:text-sm bg-slate-50 border text-slate-900">
                            {item.explain}
                          </div>
                        )}
                      </div>
                      <div className="flex justify-end pt-4 border-t border-current/10 mt-4">
                        {cliChoice !== null && !activeDisaster && (
                          <button
                            type="button"
                            onClick={() => {
                              setCliIndex((cliIndex + 1) % activeData.cli.length);
                              setCliChoice(null);
                            }}
                            className="btn-primary px-5 py-2 text-sm"
                          >
                            Siguiente Comando →
                          </button>
                        )}
                      </div>
                    </>
                  );
                })()
              )}
            </div>
          </section>
        </div>
      </main>

      {/* TOASTS */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div key={t.id} className="app-card px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-lg">
            {t.text}
          </div>
        ))}
      </div>

      {/* VICTORY MODAL */}
      {victoryTitle && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="app-card victory-card-pop max-w-md w-full text-center overflow-hidden" style={getCardBgStyle(profile)}>
            <div className="companion-bg-overlay p-6">
              <div className="inline-block frosted-pill px-3 py-1 rounded-full text-xs font-bold text-amber-700 mb-2">
                🏆 ¡Misión Cumplida! 🏆
              </div>
              <h2 className="pixel-font text-base mb-3 frosted-pill inline-block px-3 py-1 rounded-xl">{victoryTitle}</h2>
              <div className="w-44 h-44 mx-auto flex items-center justify-center mb-3 relative">
                <CharacterVisual profile={profile} mood="happy" forceDance />
              </div>
              <p className="app-card-soft px-4 py-3 text-xs sm:text-sm font-semibold mb-4 text-slate-900">
                {VICTORY_SPEECHES[profile.theme]}
              </p>
              <button type="button" onClick={() => setVictoryTitle(null)} className="btn-primary px-6 py-2.5 text-sm">
                ¡Seguir Estudiando! ✨
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GAME OVER / NETWORK DISASTER MODAL */}
      {activeDisaster && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="app-card victory-card-pop max-w-md w-full text-center overflow-hidden" style={getCardBgStyle(profile)}>
            <div className="companion-bg-overlay p-6">
              <div className="inline-block frosted-pill px-3 py-1 rounded-full text-xs font-bold text-red-700 mb-2">
                💔 0 CORAZONES RESTANTES 💔
              </div>
              <h2 className="pixel-font text-sm sm:text-base mb-3 frosted-pill inline-block px-3 py-1 rounded-xl text-red-700">
                {activeDisaster.title}
              </h2>
              <div className="w-48 h-48 mx-auto flex items-center justify-center mb-3 relative">
                <CharacterVisual profile={profile} mood="defeat" disasterId={activeDisaster.id} />
              </div>
              <p className="app-card-soft px-4 py-3 text-xs sm:text-sm font-semibold mb-4 text-red-900 bg-red-50/95 border-red-400">
                {activeDisaster.msg}
              </p>
              <button type="button" onClick={handleRestartRun} className="btn-primary px-5 py-2.5 text-sm">
                Revivir y Reiniciar (3 ❤️)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GEAR & BACKGROUNDS MODAL */}
      {showGearModal && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="app-card max-w-xl w-full p-6 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-3">
              <h2 className="pixel-font text-sm sm:text-base">Personalizar</h2>
              <button type="button" onClick={() => setShowGearModal(false)} className="btn-secondary p-1.5">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <button
                type="button"
                onClick={() => setGearTab("main")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${gearTab === "main" ? "nav-pill-active" : "nav-pill"}`}
              >
                {profile.theme === "princess" ? "👗 Vestidos" : profile.theme === "knight" ? "⚔️ Armas" : "🕺 Bailes"}
              </button>
              <button
                type="button"
                onClick={() => setGearTab("bg")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold ${gearTab === "bg" ? "nav-pill-active" : "nav-pill"}`}
              >
                🏰 Fondos
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {gearTab === "main"
                ? profile.theme === "normal"
                  ? DANCES_DEF.map((d) => {
                      const ok = isUnlocked(d.requiredBadges);
                      return (
                        <div key={d.id} className="app-card-soft p-3.5 text-center">
                          <div className="text-4xl mb-2">{ok ? d.icon : "🔒"}</div>
                          <p className="text-sm font-bold">{d.name}</p>
                          <p className="text-[11px] opacity-75 mb-2">{d.unlockHint}</p>
                          <button
                            type="button"
                            disabled={!ok}
                            onClick={() => syncProfile({ ...profile, equippedDance: d.id })}
                            className={`w-full py-1.5 text-xs ${profile.equippedDance === d.id ? "btn-secondary" : "btn-primary"}`}
                          >
                            {profile.equippedDance === d.id ? "✓ Equipado" : ok ? "Equipar" : "Bloqueado"}
                          </button>
                        </div>
                      );
                    })
                  : (profile.theme === "princess" ? OUTFITS_DEF : WEAPONS_DEF).map((item) => {
                      const ok = isUnlocked(item.requiredBadges);
                      const eq =
                        profile.theme === "princess"
                          ? profile.equippedOutfit === item.id
                          : profile.equippedWeapon === item.id;
                      return (
                        <div key={item.id} className="app-card-soft p-3.5 flex flex-col items-center text-center">
                          <img src={item.sprite} alt={item.name} className={`sprite-img w-24 h-24 mb-2 ${ok ? "" : "grayscale opacity-40"}`} />
                          <p className="text-sm font-bold">{item.name}</p>
                          <p className="text-[11px] opacity-75 mb-2">{item.unlockHint}</p>
                          <button
                            type="button"
                            disabled={!ok}
                            onClick={() =>
                              syncProfile(
                                profile.theme === "princess"
                                  ? { ...profile, equippedOutfit: item.id }
                                  : { ...profile, equippedWeapon: item.id }
                              )
                            }
                            className={`w-full py-1.5 text-xs ${eq ? "btn-secondary" : "btn-primary"}`}
                          >
                            {eq ? "✓ Equipado" : ok ? "Equipar" : "Bloqueado"}
                          </button>
                        </div>
                      );
                    })
                : (profile.theme === "princess"
                    ? PRINCESS_BGS_DEF
                    : profile.theme === "knight"
                      ? KNIGHT_BGS_DEF
                      : STICKMAN_BGS_DEF
                  ).map((bg) => {
                    const ok = isUnlocked(bg.requiredBadges);
                    const eq =
                      profile.theme === "princess"
                        ? profile.princessBg === bg.id
                        : profile.theme === "knight"
                          ? profile.knightBg === bg.id
                          : profile.stickmanBg === bg.id;
                    return (
                      <div key={bg.id} className="app-card-soft p-3.5 text-center">
                        <div
                          className="w-full h-24 rounded-xl mb-2 border border-black/15"
                          style={
                            "img" in bg && bg.img
                              ? { backgroundImage: `url('${bg.img}')`, backgroundSize: "cover", backgroundPosition: "center" }
                              : { background: "css" in bg ? bg.css : "#F8FAFC" }
                          }
                        />
                        <p className="text-sm font-bold">{bg.name}</p>
                        <p className="text-[11px] opacity-75 mb-2">{bg.unlockHint}</p>
                        <button
                          type="button"
                          disabled={!ok}
                          onClick={() =>
                            syncProfile(
                              profile.theme === "princess"
                                ? { ...profile, princessBg: bg.id }
                                : profile.theme === "knight"
                                  ? { ...profile, knightBg: bg.id }
                                  : { ...profile, stickmanBg: bg.id }
                            )
                          }
                          className={`w-full py-1.5 text-xs ${eq ? "btn-secondary" : "btn-primary"}`}
                        >
                          {eq ? "✓ Fondo Activo" : ok ? "Usar Fondo" : "Bloqueado"}
                        </button>
                      </div>
                    );
                  })}
            </div>
          </div>
        </div>
      )}

      {/* ACHIEVEMENTS MODAL */}
      {showBadgesModal && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="app-card max-w-lg w-full p-6 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="pixel-font text-sm sm:text-base">Logros Desbloqueados</h2>
              <button type="button" onClick={() => setShowBadgesModal(false)} className="btn-secondary p-1.5">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ACHIEVEMENTS_DEF.map((b) => {
                const ok = profile.badges.includes(b.id);
                return (
                  <div key={b.id} className={`app-card-soft p-3.5 flex gap-3 ${ok ? "" : "opacity-50 grayscale"}`}>
                    <span className="text-2xl">{b.icon}</span>
                    <div>
                      <p className="text-xs sm:text-sm font-bold">{b.title}</p>
                      <p className="text-[11px] opacity-80">{b.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ACCOUNT MODAL (SUPABASE AUTH) */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="app-card max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="pixel-font text-sm sm:text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" /> Cuenta (Supabase)
              </h2>
              <button type="button" onClick={() => setShowAccountModal(false)} className="btn-secondary p-1.5">
                <X className="w-4 h-4" />
              </button>
            </div>

            {user ? (
              <div>
                <div className="app-card-soft p-4 mb-4">
                  <p className="font-bold text-sm">{user.name}</p>
                  <p className="text-xs opacity-75">{user.email}</p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    if (supabase) await supabase.auth.signOut();
                    setUser(null);
                    setShowAccountModal(false);
                  }}
                  className="btn-primary w-full py-2 text-xs"
                >
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} className="flex flex-col gap-3">
                <div className="flex gap-2 mb-1">
                  <button
                    type="button"
                    onClick={() => setAuthMode("login")}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold ${authMode === "login" ? "nav-pill-active" : "nav-pill"}`}
                  >
                    Iniciar Sesión
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode("signup")}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold ${authMode === "signup" ? "nav-pill-active" : "nav-pill"}`}
                  >
                    Crear Cuenta
                  </button>
                </div>

                {!isSupabaseConfigured && (
                  <p className="text-[11px] p-2 rounded bg-amber-50 text-amber-900 border border-amber-300">
                    Agrega tus claves de Supabase en Vercel (.env) para activar cuentas en la nube.
                  </p>
                )}

                {authMode === "signup" && (
                  <input
                    type="text"
                    placeholder="Nombre / Alias"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
                  />
                )}
                <input
                  type="email"
                  placeholder="Correo electrónico"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
                />
                <input
                  type="password"
                  placeholder="Contraseña (mín. 6 caracteres)"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white"
                />
                {authError && <p className="text-xs text-red-600 font-semibold">{authError}</p>}
                <button type="submit" disabled={authLoading} className="btn-primary py-2.5 text-sm">
                  {authLoading ? "Cargando..." : authMode === "signup" ? "Crear Cuenta Privada" : "Entrar"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
