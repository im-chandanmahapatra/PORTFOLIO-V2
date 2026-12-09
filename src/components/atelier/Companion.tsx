import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Send, X } from "lucide-react";
import { profile } from "../portfolio/data";

export type OreoState =
  | "idle"
  | "greeting"
  | "happy"
  | "curious"
  | "thinking"
  | "listening"
  | "speaking"
  | "exploring"
  | "sleeping"
  | "error"
  | "reduced-motion";

/** Original, independently animated SVG parts; never a baked-in character image. */
export function Oreo({
  state = "idle",
  className = "",
}: {
  state?: OreoState;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 210" className={`oreo oreo--${state} ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff9e9" />
          <stop offset=".5" stopColor="#e9d9b8" />
          <stop offset="1" stopColor="#b99a6a" />
        </linearGradient>
        <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#362e27" />
          <stop offset="1" stopColor="#151c1b" />
        </linearGradient>
      </defs>
      <ellipse cx="101" cy="194" rx="48" ry="7" fill="#281e19" opacity=".14" />
      <g className="oreo-body">
        <path d="M73 125Q48 144 54 182L79 173" fill="#681f25" stroke="#471619" strokeWidth="3" />
        <rect
          x="66"
          y="126"
          width="68"
          height="53"
          rx="25"
          fill={`url(#${id}-shell)`}
          stroke="#896840"
          strokeWidth="2"
        />
        <ellipse cx="80" cy="180" rx="15" ry="9" fill="#d1b784" stroke="#896840" strokeWidth="2" />
        <ellipse cx="122" cy="180" rx="15" ry="9" fill="#d1b784" stroke="#896840" strokeWidth="2" />
        <path
          d="M68 137Q48 141 47 157Q54 168 65 155"
          fill={`url(#${id}-shell)`}
          stroke="#896840"
          strokeWidth="3"
        />
        <g className="oreo-arm">
          <path
            d="M132 138Q151 139 158 122"
            fill="none"
            stroke="#896840"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M132 138Q151 139 158 122"
            fill="none"
            stroke="#e9d9b8"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <ellipse
            cx="159"
            cy="116"
            rx="10"
            ry="13"
            fill="#f6e9ce"
            stroke="#896840"
            strokeWidth="2"
          />
        </g>
        <path
          d="M65 124Q99 140 135 121L135 134Q98 149 66 137Z"
          fill="#862f36"
          stroke="#471619"
          strokeWidth="2"
        />
        <path d="M75 133L63 166L81 160L90 139" fill="#862f36" stroke="#471619" strokeWidth="2" />
        <circle cx="103" cy="157" r="8" fill="none" stroke="#b78b49" strokeWidth="2" />
        <path d="M106 153a5 5 0 1 0 0 8" stroke="#896840" fill="none" />
      </g>
      <g className="oreo-head">
        <path d="M100 43L104 30" stroke="#896840" strokeWidth="4" />
        <circle cx="105" cy="27" r="6" fill="#dfaf59" />
        <ellipse cx="40" cy="90" rx="12" ry="20" fill="#b78b49" stroke="#795932" strokeWidth="3" />
        <ellipse cx="158" cy="90" rx="12" ry="20" fill="#b78b49" stroke="#795932" strokeWidth="3" />
        <rect
          x="39"
          y="43"
          width="120"
          height="88"
          rx="39"
          fill={`url(#${id}-shell)`}
          stroke="#896840"
          strokeWidth="3"
        />
        <rect
          x="48"
          y="53"
          width="102"
          height="66"
          rx="27"
          fill={`url(#${id}-face)`}
          stroke="#b99a6a"
          strokeWidth="3"
        />
        <path d="M60 65Q92 48 135 64" stroke="#fff9e9" strokeWidth="3" opacity=".12" fill="none" />
        <g className="oreo-eyes" fill="none" stroke="#ffc45b" strokeWidth="6" strokeLinecap="round">
          <path d="M72 91Q72 71 84 78Q88 82 88 91" />
          <path d="M110 91Q110 71 122 78Q126 82 126 91" />
        </g>
        <path
          d="M91 102Q99 107 107 102"
          stroke="#eeb454"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

type Answer = { text: string; href?: string; label?: string };
function portfolioAnswer(question: string): Answer {
  const q = question.toLowerCase().trim();
  if (/trade|journal/.test(q))
    return {
      text: "TradeVault is an in-progress trading journal and market intelligence frontend. Its backend and authentication are currently mocked; live market feeds and LLM coaching are planned.",
      href: "/work/tradevault",
      label: "Explore TradeVault",
    };
  if (/dose|medic|health/.test(q))
    return {
      text: "DoseLoop is a medication companion built with React, TypeScript, Supabase and PostgreSQL, designed around calm reminders and clear dose states.",
      href: "/work/doseloop",
      label: "Explore DoseLoop",
    };
  if (/harvest|crypto|tax/.test(q))
    return {
      text: "HarvestIQ is a crypto portfolio and tax-loss harvesting dashboard. Chandan’s contribution focuses on design and frontend engineering.",
      href: "/work/harvestiq",
      label: "Explore HarvestIQ",
    };
  if (/research|lightgbm|prophet|lab|forecast/.test(q))
    return {
      text: "His electricity-load forecasting study compares Prophet with LightGBM using lag, rolling and calendar features. He is also learning about LLMs, RAG, MCP and agentic workflows.",
      href: "/research/forecasting",
      label: "Read the research",
    };
  if (/stack|technolog|skill|react|python/.test(q))
    return {
      text: "His toolkit includes React, TypeScript, Python, FastAPI, Supabase and PostgreSQL. His research uses Pandas, NumPy, LightGBM and Prophet.",
      href: "/#capabilities",
      label: "Explore his capabilities",
    };
  if (/contact|email|hire|connect|work with/.test(q))
    return {
      text: `The best way to reach Chandan is ${profile.email}. You can also find his LinkedIn and GitHub in the contact section.`,
      href: "/#contact",
      label: "Let’s connect",
    };
  if (/resume|cv|education|mca/.test(q))
    return {
      text: "Chandan is pursuing his MCA at Srusti Academy of Management & Technology (2025–present), following a BCA from Kalam Institute of Management Studies.",
      href: profile.resume,
      label: "Open résumé",
    };
  if (/project|built|work/.test(q))
    return {
      text: "Start with TradeVault, DoseLoop and HarvestIQ. You can also explore his earlier Expense Tracker and One Stop case studies.",
      href: "/#work",
      label: "See selected work",
    };
  if (/experience|intern|career|professional/.test(q))
    return {
      text: "Chandan is a Software Development & AI Intern at AssetMagnets (June 2026–present), contributing to TradeVault across frontend development, UI refinement and product implementation.",
      href: "/#about",
      label: "Explore his experience",
    };
  if (/who|chandan|about|hello|hi\b/.test(q))
    return {
      text: "Chandan is a product-minded developer from Jeypore, Odisha, currently pursuing an MCA and working as a Software Development & AI Intern at AssetMagnets.",
      href: "/#about",
      label: "Meet Chandan",
    };
  return {
    text: "That’s outside my little field guide. I can help with Chandan’s projects, research, toolkit, résumé or contact details. For anything else, ask Chandan directly.",
    href: "/#contact",
    label: "Contact Chandan",
  };
}

export function CompanionGuide({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer>({
    text: "Hello, fellow explorer. I’m OREO, your guide to Chandan’s world. Where shall we begin?",
  });
  const [state, setState] = useState<OreoState>("greeting");
  useEffect(() => {
    const el = dialog.current;
    if (open && !el?.open) {
      returnFocus.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      el?.showModal();
      input.current?.focus();
    }
    if (!open && el?.open) {
      el.close();
      returnFocus.current?.focus({ preventScroll: true });
    }
  }, [open]);
  const ask = (value: string) => {
    if (!value.trim()) return;
    setAnswer(portfolioAnswer(value));
    setState("speaking");
    setQuestion("");
  };
  return (
    <dialog
      ref={dialog}
      className="guide-dialog"
      aria-labelledby="guide-title"
      onCancel={onClose}
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key !== "Tab") return;
        const controls = Array.from(
          event.currentTarget.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex="0"]',
          ),
        );
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="guide-inner">
        <button
          className="icon-button dialog-close"
          onClick={onClose}
          aria-label="Close OREO guide"
        >
          <X />
        </button>
        <div className="guide-heading">
          <Oreo state={state} />
          <div>
            <p className="eyebrow">Your atelier companion</p>
            <h2 id="guide-title">A little guidance?</h2>
            <p className="guide-disclosure">A curated portfolio guide · not generative AI</p>
          </div>
        </div>
        <div className="guide-answer" aria-live="polite">
          <p>{answer.text}</p>
          {answer.href && (
            <a href={answer.href} className="text-link" onClick={onClose}>
              {answer.label} <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <div className="guide-suggestions">
          {[
            "Who is Chandan?",
            "Show me the projects",
            "What does he research?",
            "How can I connect?",
          ].map((q) => (
            <button key={q} onClick={() => ask(q)}>
              {q}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(question);
          }}
        >
          <label htmlFor="oreo-question" className="sr-only">
            Ask about Chandan’s portfolio
          </label>
          <input
            ref={input}
            id="oreo-question"
            value={question}
            maxLength={300}
            onFocus={() => setState("listening")}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about projects, research, or his toolkit…"
          />
          <button className="icon-button" type="submit" aria-label="Ask OREO">
            <Send size={18} />
          </button>
        </form>
      </div>
    </dialog>
  );
}
