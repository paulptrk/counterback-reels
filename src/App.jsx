import { useState, useRef, useEffect } from "react";

const ORANGE = "#E8832A";
const NAVY = "#0E1525";
const NAVY_MID = "#151C30";
const NAVY_LIGHT = "#1C243A";

const categories = [
  { id: "mistake", label: "Mistake Fix", icon: "🚫", color: "#EF4444", desc: "Call out a common error — high share rate, people tag friends", prompt: "a 'Mistake Fix' Reel — call out a common boxing error beginners make. High share rate because people tag friends who do this." },
  { id: "levels", label: "3 Levels", icon: "📈", color: "#3B82F6", desc: "Beginner → Intermediate → Advanced — builds authority", prompt: "a '3 Levels' Reel — show beginner vs intermediate vs advanced execution of a technique. Drives comments ('which level are you?')." },
  { id: "myth", label: "Myth Bust", icon: "💡", color: "#F59E0B", desc: "Challenge what people think they know — controversy drives engagement", prompt: "a 'Myth Bust' Reel — challenge a common boxing belief with a controversial but correct take. Drives debate in comments." },
  { id: "pov", label: "POV / Story", icon: "🎬", color: "#8B5CF6", desc: "Relatable scenarios — emotional connection, highest save rate", prompt: "a 'POV / Story' Reel — a relatable boxing scenario that connects emotionally. These get the highest save rate." },
  { id: "quick", label: "Quick Tip", icon: "⚡", color: "#10B981", desc: "One technique, under 15 seconds — loops and completion rate", prompt: "a 'Quick Tip' Reel — one actionable technique in under 15 seconds. Optimized for completion rate and natural looping." },
  { id: "funnel", label: "Lead Magnet", icon: "🎯", color: ORANGE, desc: "Promotes the free 5-Round Foundation course — conversion focused", prompt: "a 'Lead Magnet' Reel — softly promotes Counterback's free 5-Round Foundation boxing course (link in bio). Conversion-focused but still delivers value." },
];

const topics = [
  "jab technique", "cross mechanics", "hook form", "uppercut power", "footwork fundamentals",
  "defensive slipping", "head movement", "shoulder roll", "guard position", "stance width",
  "weight transfer", "hip rotation", "breathing while punching", "shadowboxing form",
  "heavy bag mistakes", "speed bag rhythm", "combination flow", "counter-punching timing",
  "ring cutting", "distance management", "inside fighting", "fighting on the back foot",
  "body shots", "feinting", "doubling the jab", "pivot footwork", "southpaw vs orthodox",
  "hand wrapping", "conditioning for boxing", "mental toughness", "pre-fight routine",
  "recovery between rounds", "reading opponents", "setting traps", "fighting taller opponents",
  "fighting shorter opponents", "clinch work", "staying relaxed", "punch selection",
  "defense to offense transitions", "lateral movement", "cutting angles",
  "round structure", "pacing a fight", "building combos off the jab",
  "keeping hands up when tired", "snap-back technique", "rolling under hooks",
  "checking hooks", "parrying the jab"
];

const styleMap = {
  "mistake": { bg: "linear-gradient(160deg, #1a0505 0%, #0E1525 100%)", accent: "#EF4444", glow: "0 0 40px rgba(239,68,68,0.3)" },
  "levels": { bg: "linear-gradient(160deg, #050f1a 0%, #0E1525 100%)", accent: "#3B82F6", glow: "0 0 40px rgba(59,130,246,0.3)" },
  "myth": { bg: "linear-gradient(160deg, #1a1505 0%, #0E1525 100%)", accent: "#F59E0B", glow: "0 0 40px rgba(245,158,11,0.3)" },
  "pov": { bg: "linear-gradient(160deg, #0f051a 0%, #0E1525 100%)", accent: "#8B5CF6", glow: "0 0 40px rgba(139,92,246,0.3)" },
  "quick": { bg: "linear-gradient(160deg, #051a0f 0%, #0E1525 100%)", accent: "#10B981", glow: "0 0 40px rgba(16,185,129,0.3)" },
  "funnel": { bg: `linear-gradient(160deg, #1a1005 0%, ${NAVY} 100%)`, accent: ORANGE, glow: `0 0 40px rgba(232,131,42,0.3)` },
};

const PhoneMockup = ({ overlay, catId, duration, cta }) => {
  const s = styleMap[catId] || styleMap["mistake"];
  return (
    <div style={{
      width: 200, height: 356, borderRadius: 26, overflow: "hidden",
      background: s.bg, position: "relative", flexShrink: 0,
      border: "2px solid rgba(255,255,255,0.08)",
      boxShadow: "0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)",
    }}>
      <div style={{ padding: "10px 14px 0", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.4)" }}>9:41</span>
        <div style={{ width: 11, height: 6, borderRadius: 2, border: "1px solid rgba(255,255,255,0.25)" }} />
      </div>
      <div style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", padding: "44px 18px 72px", textAlign: "center",
      }}>
        <div style={{ textShadow: s.glow }}>
          {overlay.map((line, i) => (
            <div key={i} style={{
              fontSize: i === 1 ? 24 : 14, fontWeight: i === 1 ? 900 : 700,
              color: i === 1 ? s.accent : "#fff", lineHeight: 1.2,
              letterSpacing: i === 1 ? "-0.5px" : "0.5px", marginBottom: 2,
            }}>{line}</div>
          ))}
        </div>
      </div>
      <div style={{
        position: "absolute", right: 9, bottom: 72,
        display: "flex", flexDirection: "column", gap: 14, alignItems: "center",
      }}>
        {["♥", "💬", "➤"].map((icon, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 16, filter: "grayscale(0.3)" }}>{icon}</div>
            <div style={{ fontSize: 7, color: "rgba(255,255,255,0.4)", marginTop: 1 }}>
              {["—", "—", "—"][i]}
            </div>
          </div>
        ))}
      </div>
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0,
        padding: "10px 12px", background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
      }}>
        <div style={{ fontSize: 8, fontWeight: 700, color: "#fff", marginBottom: 2 }}>counterbackboxing</div>
        <div style={{ fontSize: 7, color: "rgba(255,255,255,0.55)", lineHeight: 1.4 }}>{cta}</div>
        <div style={{ marginTop: 5, display: "flex", alignItems: "center", gap: 5 }}>
          <div style={{ width: 12, height: 12, borderRadius: 3, background: ORANGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 6, color: "#fff" }}>♪</span>
          </div>
          <div style={{ fontSize: 6.5, color: "rgba(255,255,255,0.4)" }}>Original audio — counterbackboxing</div>
        </div>
      </div>
      <div style={{
        position: "absolute", top: 28, right: 9, background: "rgba(0,0,0,0.5)",
        backdropFilter: "blur(8px)", borderRadius: 5, padding: "2px 6px",
        fontSize: 7, fontWeight: 700, color: "rgba(255,255,255,0.6)",
      }}>{duration}</div>
    </div>
  );
};

const SavedIdea = ({ idea, catId, onRemove, isExpanded, onToggle }) => {
  const cat = categories.find(c => c.id === catId);
  const s = styleMap[catId] || styleMap["mistake"];

  const Section = ({ label, color, children }) => (
    <div style={{ padding: "8px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
      <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: 1.5, color, textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", lineHeight: 1.55 }}>{children}</div>
    </div>
  );

  return (
    <div style={{
      background: NAVY_MID, borderRadius: 14, border: `1px solid ${isExpanded ? (cat?.color || ORANGE) + "22" : "rgba(255,255,255,0.05)"}`,
      padding: "14px 16px", position: "relative", overflow: "hidden",
      transition: "border-color 0.2s",
    }}>
      <div style={{
        position: "absolute", top: 0, left: 0, width: 3, height: "100%",
        background: cat?.color || ORANGE, borderRadius: "14px 0 0 14px",
      }} />

      {/* Header — always visible */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <span style={{ fontSize: 13 }}>{cat?.icon}</span>
          <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1.5, color: cat?.color, textTransform: "uppercase" }}>{cat?.label}</span>
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontWeight: 600 }}>·</span>
          <span style={{ fontSize: 9, color: "rgba(255,255,255,0.25)", fontWeight: 600 }}>{idea.duration}</span>
        </div>
        <button onClick={(e) => { e.stopPropagation(); onRemove(); }} style={{
          background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 5, padding: "2px 7px", fontSize: 9, color: "rgba(255,255,255,0.25)",
          cursor: "pointer", fontWeight: 600, lineHeight: 1.4,
        }}>✕</button>
      </div>

      {/* Title — clickable to expand */}
      <div onClick={onToggle} style={{ cursor: "pointer" }}>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>{idea.title}</div>
        <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.35)", lineHeight: 1.45 }}>
          {idea.hook?.replace(/\\n/g, " ").replace(/\n/g, " ")}
        </div>
        <div style={{
          fontSize: 9, fontWeight: 600, color: cat?.color || ORANGE, marginTop: 6,
          display: "flex", alignItems: "center", gap: 4,
        }}>
          {isExpanded ? "Collapse" : "View full details"}
          <span style={{
            display: "inline-block", transition: "transform 0.2s",
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", fontSize: 12,
          }}>▾</span>
        </div>
      </div>

      {/* Expanded details */}
      {isExpanded && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          {/* Mini phone + script side by side */}
          <div style={{ display: "flex", gap: 14, marginBottom: 12 }}>
            {/* Tiny phone preview */}
            <div style={{
              width: 80, height: 142, borderRadius: 12, overflow: "hidden", flexShrink: 0,
              background: s.bg, position: "relative",
              border: "1.5px solid rgba(255,255,255,0.08)",
            }}>
              <div style={{
                position: "absolute", inset: 0, display: "flex", flexDirection: "column",
                justifyContent: "center", alignItems: "center", padding: "16px 6px 24px", textAlign: "center",
              }}>
                {(idea.overlay || ["", idea.title, ""]).map((line, i) => (
                  <div key={i} style={{
                    fontSize: i === 1 ? 9 : 5.5, fontWeight: i === 1 ? 900 : 700,
                    color: i === 1 ? s.accent : "#fff", lineHeight: 1.2, marginBottom: 1,
                  }}>{line}</div>
                ))}
              </div>
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: 16,
                background: "linear-gradient(transparent, rgba(0,0,0,0.6))",
              }}>
                <div style={{ fontSize: 4, fontWeight: 700, color: "#fff", padding: "8px 4px 2px" }}>counterbackboxing</div>
              </div>
            </div>

            {/* Script sections */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <Section label="🪝 Hook" color="#EF4444">
                <span style={{ fontWeight: 600, color: "rgba(255,255,255,0.65)" }}>{idea.hook?.replace(/\\n/g, " ").replace(/\n/g, " ")}</span>
              </Section>
              <Section label="📹 Content" color="#3B82F6">{idea.body}</Section>
              <Section label="📣 CTA" color="#10B981">
                <span style={{ fontWeight: 600 }}>{idea.cta}</span>
              </Section>
            </div>
          </div>

          {/* Audio */}
          <div style={{
            background: "rgba(139,92,246,0.06)", border: "1px solid rgba(139,92,246,0.12)",
            borderRadius: 8, padding: "8px 12px", marginBottom: 8,
            display: "flex", alignItems: "center", gap: 8,
          }}>
            <span style={{ fontSize: 10 }}>🎵</span>
            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.45)" }}>{idea.audio}</span>
          </div>

          {/* Why it works */}
          <div style={{
            background: `${ORANGE}08`, border: `1px solid ${ORANGE}15`,
            borderRadius: 8, padding: "8px 12px", marginBottom: 8,
          }}>
            <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: 1.5, color: ORANGE, textTransform: "uppercase", marginBottom: 3 }}>📊 Why this works</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", lineHeight: 1.55 }}>{idea.why}</div>
          </div>

          {/* Filming notes */}
          {idea.filming_notes && (
            <div style={{
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)",
              borderRadius: 8, padding: "8px 12px",
            }}>
              <div style={{ fontSize: 8, fontWeight: 700, letterSpacing: 1.5, color: "rgba(255,255,255,0.25)", textTransform: "uppercase", marginBottom: 3 }}>🎥 Filming notes</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", lineHeight: 1.55 }}>{idea.filming_notes}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeCat, setActiveCat] = useState("mistake");
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [activeVar, setActiveVar] = useState(0);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(() => {
    try {
      const stored = localStorage.getItem("cb-saved-ideas");
      return stored ? JSON.parse(stored) : [];
    } catch { return []; }
  });
  const [showSaved, setShowSaved] = useState(false);
  const [expandedSaved, setExpandedSaved] = useState(null);
  const [showGuide, setShowGuide] = useState(false);
  const [history, setHistory] = useState([]);
  const resultRef = useRef(null);

  // Persist saved ideas
  useEffect(() => {
    try { localStorage.setItem("cb-saved-ideas", JSON.stringify(saved)); } catch {}
  }, [saved]);

  const cat = categories.find(c => c.id === activeCat);

  const getRandomTopic = () => {
    const available = topics.filter(t => !history.includes(t));
    const pool = available.length > 0 ? available : topics;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const sanitizeInput = (str) => {
    // Normalize accented characters for the prompt while keeping it readable
    return str
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2014]/g, "--")
      .replace(/[\u2013]/g, "-")
      .trim();
  };

  const callAPI = async (prompt) => {
    const response = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData?.error || `Server returned ${response.status}`);
    }

    const data = await response.json();
    const text = data.content
      ?.filter(b => b.type === "text")
      .map(b => b.text)
      .join("") || "";

    if (!text) throw new Error("Empty response from API");
    return text;
  };

  const parseJSON = (text) => {
    // Strip markdown fencing
    let clean = text.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();

    // Extract the JSON object between first { and last }
    const jsonStart = clean.indexOf("{");
    const jsonEnd = clean.lastIndexOf("}");
    if (jsonStart === -1 || jsonEnd === -1 || jsonEnd <= jsonStart) {
      throw new Error("No JSON object found in response");
    }
    clean = clean.slice(jsonStart, jsonEnd + 1);

    // Try parsing as-is first
    try { return JSON.parse(clean); } catch (e) { /* continue to fixes */ }

    // Fix 1: Remove control characters (literal newlines, tabs inside strings)
    clean = clean.replace(/[\x00-\x1F\x7F]/g, (ch) => {
      if (ch === "\n" || ch === "\r") return "\\n";
      if (ch === "\t") return " ";
      return "";
    });

    try { return JSON.parse(clean); } catch (e) { /* continue */ }

    // Fix 2: Replace single-quoted strings with double-quoted
    // This handles keys and values wrapped in single quotes
    clean = clean.replace(/'/g, '"');

    try { return JSON.parse(clean); } catch (e) { /* continue */ }

    // Fix 3: Quote unquoted property names  e.g.  title: "..." -> "title": "..."
    clean = clean.replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g, '$1"$2":');

    try { return JSON.parse(clean); } catch (e) { /* continue */ }

    // Fix 4: Remove trailing commas before } or ]
    clean = clean.replace(/,\s*([}\]])/g, "$1");

    try { return JSON.parse(clean); } catch (e) { /* continue */ }

    // Fix 5: Escape unescaped quotes inside string values
    // Match content between key-value double quotes and escape inner quotes
    clean = clean.replace(/"([^"]*?)"/g, (match, content, offset) => {
      // Don't touch if it looks like a key or a clean value
      if (!content.includes('"')) return match;
      return '"' + content.replace(/"/g, '\\"') + '"';
    });

    try { return JSON.parse(clean); } catch (e) { /* continue */ }

    // Fix 6: Nuclear option — extract fields manually with regex
    const extract = (key) => {
      const re = new RegExp(`"${key}"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "s");
      const m = clean.match(re);
      return m ? m[1].replace(/\\n/g, "\n").replace(/\\"/g, '"') : "";
    };
    const extractArray = (key) => {
      const re = new RegExp(`"${key}"\\s*:\\s*\\[([^\\]]*)]`);
      const m = clean.match(re);
      if (!m) return [];
      return m[1].match(/"((?:[^"\\\\]|\\\\.)*)"/g)?.map(s => s.slice(1, -1)) || [];
    };

    return {
      title: extract("title"),
      hook: extract("hook"),
      body: extract("body"),
      cta: extract("cta"),
      duration: extract("duration"),
      overlay: extractArray("overlay"),
      audio: extract("audio"),
      why: extract("why"),
      filming_notes: extract("filming_notes"),
    };
  };

  const parseJSONArray = (text) => {
    // Strip markdown fencing
    let clean = text.replace(/```json\s*/g, "").replace(/```\s*/g, "").trim();

    // Find the array boundaries
    const arrStart = clean.indexOf("[");
    const arrEnd = clean.lastIndexOf("]");

    if (arrStart !== -1 && arrEnd > arrStart) {
      const arrStr = clean.slice(arrStart, arrEnd + 1);

      // Try parsing the full array directly with incremental fixes
      const fixes = [
        (s) => s,
        (s) => s.replace(/[\x00-\x1F\x7F]/g, ch => ch === "\n" || ch === "\r" ? "\\n" : ch === "\t" ? " " : ""),
        (s) => s.replace(/'/g, '"'),
        (s) => s.replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)\s*:/g, '$1"$2":'),
        (s) => s.replace(/,\s*([}\]])/g, "$1"),
      ];

      let current = arrStr;
      for (const fix of fixes) {
        current = fix(current);
        try {
          const parsed = JSON.parse(current);
          if (Array.isArray(parsed)) return parsed;
        } catch (e) { /* try next fix */ }
      }
    }

    // Fallback: try to find individual JSON objects and parse them separately
    const objects = [];
    const objRegex = /\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g;
    const rawObjs = clean.match(objRegex);

    if (rawObjs && rawObjs.length > 0) {
      for (const raw of rawObjs) {
        try {
          objects.push(parseJSON(raw));
        } catch (e) {
          // Try with control char cleanup
          try {
            const cleaned = raw.replace(/[\x00-\x1F\x7F]/g, ch =>
              ch === "\n" || ch === "\r" ? "\\n" : ch === "\t" ? " " : ""
            );
            objects.push(parseJSON(cleaned));
          } catch (e2) { /* skip this object */ }
        }
      }
    }

    if (objects.length > 0) return objects;

    // Last resort: try parsing as single object and wrap in array
    try {
      const single = parseJSON(clean);
      if (single.title) return [single];
    } catch (e) { /* give up */ }

    throw new Error("Could not parse any variations from response");
  };

  const generate = async () => {
    setLoading(true);
    setError(null);
    setResults(null);
    setActiveVar(0);

    const chosenTopic = sanitizeInput(topic.trim()) || getRandomTopic();
    if (!topic.trim()) setTopic(chosenTopic);
    setHistory(prev => [...prev, chosenTopic]);

    const prompt = `You are a social media content strategist for Counterback Boxing Studio (Montreal). Coach Sam (female) is the face of the brand -- technical, calm, authoritative, not hype-bro. The audience is beginner-to-intermediate boxers, mostly 18-35, training at home or in gyms.

You generate Instagram/TikTok Reel concepts. Every concept must be specific, filmable, and optimized for the algorithm. You understand that completion rate, saves, shares, and comments are the key signals.

RULES:
- All content must be in ENGLISH regardless of the topic language
- Hooks must create a curiosity gap or pattern interrupt
- Overlay text = what appears ON SCREEN (exactly 3 lines, middle line is emphasis)
- Duration should be realistic
- "why" must reference a specific algorithm mechanic
- CTA should be natural, not pushy
- All string values must be plain ASCII-safe text. Use -- instead of em dashes. Avoid special unicode characters.
- Use \\n for line breaks in the hook field only
- Each variation must take a DIFFERENT creative angle on the topic -- not just rewordings

Respond with ONLY a valid JSON array of exactly 3 objects. No markdown, no backticks, no extra text before or after. Each object must have these exact keys:

[{"title":"string","hook":"string","body":"string","cta":"string","duration":"string like 15-30s","overlay":["Line 1","EMPHASIS","Line 3"],"audio":"string","why":"string","filming_notes":"string"},{"title":"...","hook":"...","body":"...","cta":"...","duration":"...","overlay":["...","...","..."],"audio":"...","why":"...","filming_notes":"..."},{"title":"...","hook":"...","body":"...","cta":"...","duration":"...","overlay":["...","...","..."],"audio":"...","why":"...","filming_notes":"..."}]

---

Generate 3 variations of ${sanitizeInput(cat.prompt)}

Topic/technique to focus on: ${chosenTopic}

Each variation should take a distinctly different angle or hook strategy. Make them specific and unique -- not generic. Remember: respond with ONLY a valid JSON array of 3 objects, nothing else.`;

    try {
      const text = await callAPI(prompt);
      const parsed = parseJSONArray(text);

      // Validate we got an array with content
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error("No variations returned");
      }

      // Clean up each variation
      const cleaned = parsed.slice(0, 3).map(item => {
        if (!Array.isArray(item.overlay) || item.overlay.length < 2) {
          item.overlay = ["", item.title || "", ""];
        }
        while (item.overlay.length < 3) {
          item.overlay.push("");
        }
        return item;
      });

      setResults(cleaned);
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      console.error("Generation error:", err);
      setError("Generation failed -- hit Generate again to retry.");
    } finally {
      setLoading(false);
    }
  };

  const saveIdea = () => {
    if (results && results[activeVar]) {
      setSaved(prev => [{ idea: results[activeVar], catId: activeCat, id: Date.now() }, ...prev]);
    }
  };

  const removeSaved = (id) => {
    setSaved(prev => prev.filter(s => s.id !== id));
  };

  const result = results ? results[activeVar] : null;
  const isSaved = result && saved.some(s => s.idea.title === result.title);

  return (
    <div style={{
      minHeight: "100vh", background: NAVY, color: "#fff",
      fontFamily: "'DM Sans', system-ui, sans-serif",
    }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::selection { background: ${ORANGE}; color: #fff; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        .cat-btn { transition: all 0.2s ease; cursor: pointer; border: none; outline: none; }
        .cat-btn:hover { transform: translateY(-1px); }
        .gen-btn { transition: all 0.2s ease; cursor: pointer; }
        .gen-btn:hover { transform: translateY(-1px); filter: brightness(1.1); }
        .gen-btn:active { transform: translateY(0); }
        .result-card { animation: fadeUp 0.4s ease both; }
        .topic-chip { transition: all 0.15s ease; cursor: pointer; }
        .topic-chip:hover { background: rgba(232,131,42,0.15) !important; border-color: rgba(232,131,42,0.3) !important; }
        .save-btn { transition: all 0.2s ease; }
        .save-btn:hover { transform: scale(1.03); }
        input::placeholder { color: rgba(255,255,255,0.25); }
        @media (max-width: 720px) {
          .result-split { flex-direction: column !important; }
          .phone-col { align-self: center !important; }
          .saved-drawer { width: 100% !important; right: 0 !important; }
        }
      `}</style>

      {/* ═══ HEADER ═══ */}
      <div style={{
        padding: "24px 24px 20px",
        background: `linear-gradient(180deg, ${NAVY_MID} 0%, ${NAVY} 100%)`,
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -60, right: -60, width: 200, height: 200,
          borderRadius: "50%", background: ORANGE, filter: "blur(120px)", opacity: 0.06,
        }} />
        <div style={{ maxWidth: 880, margin: "0 auto", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10, background: ORANGE,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, fontWeight: 900, color: "#fff",
                  boxShadow: `0 2px 12px rgba(232,131,42,0.35)`,
                }}>CB</div>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: 2.5, color: "rgba(255,255,255,0.3)", textTransform: "uppercase" }}>
                  Counterback Studio
                </span>
              </div>
              <h1 style={{ fontSize: 28, fontWeight: 900, letterSpacing: "-0.5px", lineHeight: 1.1, marginBottom: 6 }}>
                Reels Idea <span style={{ color: ORANGE }}>Generator</span>
              </h1>
              <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.35)", lineHeight: 1.5, maxWidth: 420 }}>
                Pick a category, optionally add a topic, and generate unlimited content ideas using the same framework as the playbook.
              </p>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setShowGuide(!showGuide)} style={{
                background: showGuide ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)",
                border: `1px solid ${showGuide ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 10, padding: "8px 14px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 7,
                color: showGuide ? "#fff" : "rgba(255,255,255,0.5)",
                fontSize: 11, fontWeight: 700, transition: "all 0.2s",
              }}>
                <span style={{ fontSize: 14 }}>📖</span>
                Guide
              </button>
              <button onClick={() => setShowSaved(!showSaved)} style={{
                background: showSaved ? ORANGE : "rgba(255,255,255,0.04)",
                border: `1px solid ${showSaved ? ORANGE : "rgba(255,255,255,0.08)"}`,
                borderRadius: 10, padding: "8px 14px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 7,
                color: showSaved ? "#fff" : "rgba(255,255,255,0.5)",
                fontSize: 11, fontWeight: 700, transition: "all 0.2s",
              }}>
                <span style={{ fontSize: 14 }}>📌</span>
                Saved{saved.length > 0 ? ` (${saved.length})` : ""}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ CATEGORY SELECTOR ═══ */}
      <div style={{
        padding: "16px 24px",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
        overflowX: "auto", WebkitOverflowScrolling: "touch",
      }}>
        <div style={{ display: "flex", gap: 8, maxWidth: 880, margin: "0 auto" }}>
          {categories.map(c => (
            <button key={c.id} className="cat-btn" onClick={() => setActiveCat(c.id)}
              style={{
                background: activeCat === c.id ? c.color + "18" : "rgba(255,255,255,0.03)",
                border: `1px solid ${activeCat === c.id ? c.color + "44" : "rgba(255,255,255,0.06)"}`,
                borderRadius: 11, padding: "9px 14px", display: "flex", alignItems: "center", gap: 7,
                whiteSpace: "nowrap", color: activeCat === c.id ? "#fff" : "rgba(255,255,255,0.45)",
              }}>
              <span style={{ fontSize: 14 }}>{c.icon}</span>
              <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: 0.3 }}>{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ═══ INPUT AREA ═══ */}
      <div style={{ padding: "20px 24px", maxWidth: 880, margin: "0 auto" }}>
        {/* Category desc */}
        <div style={{
          background: cat.color + "0A", border: `1px solid ${cat.color}20`,
          borderRadius: 10, padding: "9px 14px", marginBottom: 16,
          display: "flex", alignItems: "center", gap: 9,
        }}>
          <span style={{ fontSize: 16 }}>{cat.icon}</span>
          <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{cat.desc}</span>
        </div>

        {/* Topic input + generate */}
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <div style={{ flex: 1, position: "relative" }}>
            <input
              type="text"
              value={topic}
              onChange={e => setTopic(e.target.value)}
              onKeyDown={e => e.key === "Enter" && !loading && generate()}
              placeholder="Enter a topic (or leave blank for random)..."
              style={{
                width: "100%", padding: "13px 16px", borderRadius: 12,
                background: NAVY_LIGHT, border: "1px solid rgba(255,255,255,0.06)",
                color: "#fff", fontSize: 13, fontWeight: 500, outline: "none",
                fontFamily: "inherit", transition: "border-color 0.2s",
              }}
              onFocus={e => e.target.style.borderColor = `${ORANGE}44`}
              onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.06)"}
            />
          </div>
          <button className="gen-btn" onClick={generate} disabled={loading}
            style={{
              background: loading ? NAVY_LIGHT : ORANGE,
              color: "#fff", border: "none", padding: "13px 24px", borderRadius: 12,
              fontSize: 12, fontWeight: 800, letterSpacing: 1.5, textTransform: "uppercase",
              cursor: loading ? "default" : "pointer",
              boxShadow: loading ? "none" : `0 6px 20px rgba(232,131,42,0.35)`,
              display: "flex", alignItems: "center", gap: 8, whiteSpace: "nowrap",
              opacity: loading ? 0.7 : 1,
            }}>
            {loading ? (
              <>
                <div style={{
                  width: 14, height: 14, border: "2px solid rgba(255,255,255,0.3)",
                  borderTopColor: "#fff", borderRadius: "50%",
                  animation: "spin 0.7s linear infinite",
                }} />
                Generating...
              </>
            ) : (
              <>
                <span style={{ fontSize: 16 }}>⚡</span>
                Generate
              </>
            )}
          </button>
        </div>

        {/* Quick topic chips */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontWeight: 600, alignSelf: "center", marginRight: 4 }}>Quick topics:</span>
          {["jab technique", "footwork", "defense", "heavy bag", "combinations", "shadowboxing", "head movement", "counter-punching"].map(t => (
            <button key={t} className="topic-chip" onClick={() => setTopic(t)}
              style={{
                background: topic === t ? "rgba(232,131,42,0.12)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${topic === t ? "rgba(232,131,42,0.25)" : "rgba(255,255,255,0.05)"}`,
                borderRadius: 8, padding: "5px 10px", fontSize: 10.5, fontWeight: 600,
                color: topic === t ? ORANGE : "rgba(255,255,255,0.35)", cursor: "pointer",
              }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ═══ RESULT ═══ */}
      {error && (
        <div style={{ padding: "0 24px", maxWidth: 880, margin: "0 auto" }}>
          <div style={{
            background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
            borderRadius: 12, padding: "14px 18px", color: "#EF4444", fontSize: 13, fontWeight: 600,
          }}>{error}</div>
        </div>
      )}

      {loading && !results && (
        <div style={{ padding: "40px 24px", maxWidth: 880, margin: "0 auto", textAlign: "center" }}>
          <div style={{
            display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 16,
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: `linear-gradient(135deg, ${ORANGE}22, ${ORANGE}08)`,
              border: `1px solid ${ORANGE}20`, display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{
                width: 20, height: 20, border: `2.5px solid ${ORANGE}44`,
                borderTopColor: ORANGE, borderRadius: "50%",
                animation: "spin 0.8s linear infinite",
              }} />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
                Generating 3 variations...
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
                Crafting {cat.label.toLowerCase()} reels about {topic || "a random boxing topic"}
              </div>
            </div>
          </div>
        </div>
      )}

      {results && result && (
        <div ref={resultRef} className="result-card" style={{ padding: "0 24px 32px", maxWidth: 880, margin: "0 auto" }}>
          <div style={{
            background: NAVY_MID, borderRadius: 18, border: "1px solid rgba(255,255,255,0.05)",
            overflow: "hidden",
          }}>
            {/* Variation tabs */}
            {results.length > 1 && (
              <div style={{
                padding: "14px 22px", borderBottom: "1px solid rgba(255,255,255,0.04)",
                display: "grid", gridTemplateColumns: `repeat(${results.length}, 1fr)`, gap: 8,
              }}>
                {results.map((v, i) => (
                  <button key={i} onClick={() => setActiveVar(i)}
                    className="cat-btn"
                    style={{
                      padding: "10px 12px", borderRadius: 10, textAlign: "left",
                      background: activeVar === i ? cat.color + "15" : "rgba(255,255,255,0.02)",
                      border: `1px solid ${activeVar === i ? cat.color + "33" : "rgba(255,255,255,0.04)"}`,
                      cursor: "pointer", minWidth: 0,
                    }}>
                    <div style={{
                      fontSize: 9, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase",
                      color: activeVar === i ? cat.color : "rgba(255,255,255,0.25)", marginBottom: 3,
                    }}>Variation {i + 1}</div>
                    <div style={{
                      fontSize: 12, fontWeight: 700, lineHeight: 1.35,
                      color: activeVar === i ? "#fff" : "rgba(255,255,255,0.4)",
                    }}>{v.title}</div>
                  </button>
                ))}
              </div>
            )}

            {/* Result header */}
            <div style={{
              padding: "18px 22px", borderBottom: "1px solid rgba(255,255,255,0.04)",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 18 }}>{cat.icon}</span>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: cat.color, textTransform: "uppercase" }}>{cat.label}</div>
                  <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.2 }}>{result.title}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="save-btn" onClick={saveIdea} disabled={isSaved}
                  style={{
                    background: isSaved ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${isSaved ? "rgba(16,185,129,0.25)" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 8, padding: "7px 14px", fontSize: 10.5, fontWeight: 700,
                    color: isSaved ? "#10B981" : "rgba(255,255,255,0.5)",
                    cursor: isSaved ? "default" : "pointer", display: "flex", alignItems: "center", gap: 5,
                  }}>
                  {isSaved ? "✓ Saved" : "📌 Save"}
                </button>
                <button className="gen-btn" onClick={generate} disabled={loading}
                  style={{
                    background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 8, padding: "7px 14px", fontSize: 10.5, fontWeight: 700,
                    color: "rgba(255,255,255,0.5)", cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 5,
                  }}>
                  🔄 New ideas
                </button>
              </div>
            </div>

            {/* Result body */}
            <div style={{ padding: "22px" }}>
              <div className="result-split" style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
                {/* Phone */}
                <div className="phone-col" style={{ flexShrink: 0 }}>
                  <PhoneMockup
                    overlay={result.overlay || ["", result.title, ""]}
                    catId={activeCat}
                    duration={result.duration}
                    cta={result.cta}
                  />
                </div>

                {/* Script */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  {/* Tags */}
                  <div style={{ display: "flex", gap: 7, marginBottom: 14, flexWrap: "wrap" }}>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      padding: "4px 9px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                      background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.45)",
                    }}>⏱ {result.duration}</span>
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      padding: "4px 9px", borderRadius: 6, fontSize: 10, fontWeight: 700,
                      background: cat.color + "12", color: cat.color,
                    }}>{cat.icon} {cat.label}</span>
                  </div>

                  {/* Script breakdown */}
                  <div style={{
                    background: NAVY_LIGHT, borderRadius: 12,
                    border: "1px solid rgba(255,255,255,0.04)", overflow: "hidden", marginBottom: 12,
                  }}>
                    <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "#EF4444", textTransform: "uppercase", marginBottom: 5 }}>
                        🪝 Hook (first 3 sec)
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 700, color: "#fff", lineHeight: 1.45, whiteSpace: "pre-line" }}>
                        {result.hook}
                      </div>
                    </div>
                    <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "#3B82F6", textTransform: "uppercase", marginBottom: 5 }}>
                        📹 Content
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{result.body}</div>
                    </div>
                    <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "#10B981", textTransform: "uppercase", marginBottom: 5 }}>
                        📣 CTA
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>{result.cta}</div>
                    </div>
                    <div style={{ padding: "12px 16px" }}>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "#8B5CF6", textTransform: "uppercase", marginBottom: 5 }}>
                        🎵 Audio
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{result.audio}</div>
                    </div>
                  </div>

                  {/* Why it works */}
                  <div style={{
                    background: `${ORANGE}08`, border: `1px solid ${ORANGE}18`,
                    borderRadius: 10, padding: "12px 16px", marginBottom: 12,
                  }}>
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: ORANGE, textTransform: "uppercase", marginBottom: 5 }}>
                      📊 Why this works
                    </div>
                    <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.6 }}>{result.why}</div>
                  </div>

                  {/* Filming notes */}
                  {result.filming_notes && (
                    <div style={{
                      background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)",
                      borderRadius: 10, padding: "12px 16px",
                    }}>
                      <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 2, color: "rgba(255,255,255,0.3)", textTransform: "uppercase", marginBottom: 5 }}>
                        🎥 Filming notes
                      </div>
                      <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.4)", lineHeight: 1.6 }}>{result.filming_notes}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ EMPTY STATE ═══ */}
      {!results && !loading && !error && (
        <div style={{ padding: "60px 24px", textAlign: "center" }}>
          <div style={{
            width: 64, height: 64, borderRadius: 18, margin: "0 auto 20px",
            background: `linear-gradient(135deg, ${ORANGE}15, ${ORANGE}05)`,
            border: `1px solid ${ORANGE}15`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ fontSize: 28 }}>🎬</span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>Ready to generate</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", maxWidth: 320, margin: "0 auto", lineHeight: 1.5 }}>
            Pick a category above, optionally enter a topic, and hit Generate to get a fresh reel concept.
          </div>
        </div>
      )}

      {/* ═══ POSTING STRATEGY GUIDE ═══ */}
      {showGuide && (
        <div style={{ padding: "0 24px 32px", maxWidth: 880, margin: "0 auto", animation: "fadeUp 0.3s ease both" }}>
          <div style={{
            background: NAVY_MID, borderRadius: 18, border: "1px solid rgba(255,255,255,0.05)",
            overflow: "hidden",
          }}>
            {/* Guide header */}
            <div style={{
              padding: "20px 22px", borderBottom: "1px solid rgba(255,255,255,0.04)",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 20 }}>📖</span>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: ORANGE, textTransform: "uppercase" }}>Posting Strategy</div>
                  <div style={{ fontSize: 17, fontWeight: 800, lineHeight: 1.2 }}>When, How & How Often</div>
                </div>
              </div>
              <button onClick={() => setShowGuide(false)} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 8, padding: "6px 12px", fontSize: 10, fontWeight: 700,
                color: "rgba(255,255,255,0.35)", cursor: "pointer",
              }}>Collapse</button>
            </div>

            <div style={{ padding: "22px" }}>
              {/* Quick stats row */}
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
                {[
                  { label: "Frequency", value: "4 Reels/week", sub: "Mon · Wed · Fri · Sun", icon: "📅" },
                  { label: "Content Mix", value: "3 value + 1 funnel", sub: "Don't over-promote", icon: "⚖️" },
                  { label: "Ideal Length", value: "15-45 sec", sub: "Under 90s absolute max", icon: "⏱" },
                  { label: "Hook Rule", value: "Text + face", sub: "First 3 sec = everything", icon: "🪝" },
                ].map(s => (
                  <div key={s.label} style={{
                    flex: "1 1 160px", background: NAVY_LIGHT, borderRadius: 12,
                    padding: "14px 16px", border: "1px solid rgba(255,255,255,0.04)",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                      <span style={{ fontSize: 12 }}>{s.icon}</span>
                      <span style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.3)", letterSpacing: 1.5, textTransform: "uppercase" }}>{s.label}</span>
                    </div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 2 }}>{s.value}</div>
                    <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)" }}>{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Weekly schedule */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: ORANGE, textTransform: "uppercase", marginBottom: 12 }}>
                  📅 Weekly Posting Schedule
                </div>
                <div style={{
                  background: NAVY_LIGHT, borderRadius: 14, border: "1px solid rgba(255,255,255,0.04)",
                  overflow: "hidden",
                }}>
                  {[
                    { day: "Monday", type: "Value Reel", cat: "Mistake Fix or Quick Tip", color: "#EF4444", time: "11:00 AM - 1:00 PM", reason: "High engagement start to the week. People are scrolling during lunch." },
                    { day: "Wednesday", type: "Value Reel", cat: "3 Levels or Myth Bust", color: "#3B82F6", time: "5:00 PM - 7:00 PM", reason: "Mid-week peak. People winding down from work, longer watch sessions." },
                    { day: "Friday", type: "Value / Story", cat: "POV / Story or Quick Tip", color: "#8B5CF6", time: "12:00 PM - 2:00 PM", reason: "Weekend energy. Relatable content gets shared more on Fridays." },
                    { day: "Sunday", type: "Funnel Reel", cat: "Lead Magnet", color: ORANGE, time: "6:00 PM - 8:00 PM", reason: "\"Fresh start\" mindset. People plan their week -- prime time for conversion." },
                  ].map((d, i) => (
                    <div key={d.day} style={{
                      padding: "14px 18px", display: "flex", gap: 14, alignItems: "flex-start",
                      borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    }}>
                      <div style={{
                        width: 44, minWidth: 44, height: 44, borderRadius: 10,
                        background: d.color + "12", display: "flex", flexDirection: "column",
                        alignItems: "center", justifyContent: "center",
                      }}>
                        <div style={{ fontSize: 10, fontWeight: 800, color: d.color }}>{d.day.slice(0, 3).toUpperCase()}</div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
                          <span style={{ fontSize: 13, fontWeight: 700 }}>{d.type}</span>
                          <span style={{
                            fontSize: 9, fontWeight: 700, padding: "2px 8px", borderRadius: 5,
                            background: d.color + "15", color: d.color, letterSpacing: 0.5,
                          }}>{d.cat}</span>
                        </div>
                        <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.35)", marginBottom: 2 }}>
                          Best time: <strong style={{ color: "rgba(255,255,255,0.5)" }}>{d.time}</strong> EST
                        </div>
                        <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }}>{d.reason}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Content mix strategy */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: ORANGE, textTransform: "uppercase", marginBottom: 12 }}>
                  ⚖️ Content Mix Rules
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[
                    { ratio: "75%", label: "Value Content", desc: "Mistake Fix, 3 Levels, Quick Tip, Myth Bust, POV. This builds trust, authority, and following.", color: "#10B981" },
                    { ratio: "25%", label: "Funnel Content", desc: "Lead Magnet reels that promote the free course or Blueprint. Only effective after trust is built.", color: ORANGE },
                  ].map(m => (
                    <div key={m.label} style={{
                      flex: "1 1 240px", background: NAVY_LIGHT, borderRadius: 14,
                      border: "1px solid rgba(255,255,255,0.04)", padding: "18px 20px",
                    }}>
                      <div style={{ fontSize: 32, fontWeight: 900, color: m.color, lineHeight: 1, marginBottom: 4 }}>{m.ratio}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{m.label}</div>
                      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>{m.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Algorithm signals */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: ORANGE, textTransform: "uppercase", marginBottom: 12 }}>
                  📊 Algorithm Signals (What Matters Most)
                </div>
                <div style={{
                  background: NAVY_LIGHT, borderRadius: 14, border: "1px solid rgba(255,255,255,0.04)",
                  padding: "18px 20px",
                }}>
                  {[
                    { signal: "Watch Time / Completion Rate", weight: "Highest", desc: "Keep reels under 30s so people watch the whole thing. Loops count as rewatches.", bar: 100, color: "#EF4444" },
                    { signal: "Saves", weight: "Very High", desc: "\"Save this for your next session\" -- saves tell the algorithm this content has long-term value.", bar: 85, color: ORANGE },
                    { signal: "Shares / Sends", weight: "Very High", desc: "\"Tag someone who does this\" -- shares push your reel to entirely new audiences.", bar: 82, color: "#F59E0B" },
                    { signal: "Comments", weight: "High", desc: "\"Which level are you?\" -- comments create engagement loops and boost distribution.", bar: 70, color: "#3B82F6" },
                    { signal: "Follows from Reel", weight: "High", desc: "Profile visits that convert to follows signal the algorithm your content attracts quality audiences.", bar: 65, color: "#8B5CF6" },
                    { signal: "Likes", weight: "Moderate", desc: "Still a signal, but less weighted than saves and shares in 2026.", bar: 40, color: "#10B981" },
                  ].map(s => (
                    <div key={s.signal} style={{ marginBottom: 14, paddingBottom: 14, borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                        <span style={{ fontSize: 12.5, fontWeight: 700 }}>{s.signal}</span>
                        <span style={{
                          fontSize: 9, fontWeight: 700, padding: "2px 8px", borderRadius: 5,
                          background: s.color + "15", color: s.color, letterSpacing: 0.5,
                        }}>{s.weight}</span>
                      </div>
                      <div style={{
                        width: "100%", height: 4, borderRadius: 2,
                        background: "rgba(255,255,255,0.04)", marginBottom: 6,
                      }}>
                        <div style={{
                          width: `${s.bar}%`, height: "100%", borderRadius: 2,
                          background: s.color, transition: "width 0.5s ease",
                        }} />
                      </div>
                      <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }}>{s.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Filming & batching tips */}
              <div style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: ORANGE, textTransform: "uppercase", marginBottom: 12 }}>
                  🎥 Filming & Batching
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[
                    { title: "Batch Film Weekly", desc: "Film 4-8 reels in one session (1-2 hours). Change shirts between takes to look like different days. This is the #1 consistency hack.", icon: "🎬" },
                    { title: "Lighting > Camera", desc: "Natural window light or a single ring light beats any expensive camera. Film in the same spot for brand recognition.", icon: "💡" },
                    { title: "Hook First, Always", desc: "Film the hook separately. If the first 3 seconds aren't strong, re-shoot just that part. The rest matters less.", icon: "🪝" },
                    { title: "Captions On Everything", desc: "85% of reels are watched on mute. Burn text into the video -- don't rely on auto-captions. Bold, centered, high contrast.", icon: "📝" },
                  ].map(t => (
                    <div key={t.title} style={{
                      flex: "1 1 200px", background: NAVY_LIGHT, borderRadius: 14,
                      border: "1px solid rgba(255,255,255,0.04)", padding: "16px 18px",
                    }}>
                      <div style={{ fontSize: 18, marginBottom: 8 }}>{t.icon}</div>
                      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 5 }}>{t.title}</div>
                      <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.35)", lineHeight: 1.6 }}>{t.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Do's and Don'ts */}
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, color: ORANGE, textTransform: "uppercase", marginBottom: 12 }}>
                  ✅ Do's & Don'ts
                </div>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <div style={{
                    flex: "1 1 240px", background: "rgba(16,185,129,0.04)", borderRadius: 14,
                    border: "1px solid rgba(16,185,129,0.1)", padding: "18px 20px",
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#10B981", marginBottom: 10 }}>✅ DO</div>
                    {[
                      "Post consistently -- 4x/week minimum",
                      "Use original audio (algorithm prefers it in 2026)",
                      "Show your face in the first frame",
                      "End with a clear, single CTA",
                      "Respond to every comment in the first hour",
                      "Repost top performers as Stories",
                      "Pin your best Lead Magnet reel to profile",
                    ].map(d => (
                      <div key={d} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
                        <span style={{ fontSize: 10, color: "#10B981", flexShrink: 0, marginTop: 1 }}>✓</span>
                        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", lineHeight: 1.45 }}>{d}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{
                    flex: "1 1 240px", background: "rgba(239,68,68,0.04)", borderRadius: 14,
                    border: "1px solid rgba(239,68,68,0.1)", padding: "18px 20px",
                  }}>
                    <div style={{ fontSize: 12, fontWeight: 700, color: "#EF4444", marginBottom: 10 }}>❌ DON'T</div>
                    {[
                      "Post more than 1 funnel reel per week",
                      "Use watermarked TikTok reposts on IG",
                      "Write long captions nobody reads",
                      "Post without text overlay on the video",
                      "Use generic stock music for everything",
                      "Delete underperforming reels (hurts algorithm trust)",
                      "Go longer than 60s unless storytelling demands it",
                    ].map(d => (
                      <div key={d} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
                        <span style={{ fontSize: 10, color: "#EF4444", flexShrink: 0, marginTop: 1 }}>✕</span>
                        <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", lineHeight: 1.45 }}>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ SAVED DRAWER ═══ */}
      {showSaved && (
        <div className="saved-drawer" style={{
          position: "fixed", top: 0, right: 0, bottom: 0, width: 360,
          background: NAVY, borderLeft: "1px solid rgba(255,255,255,0.06)",
          zIndex: 1000, display: "flex", flexDirection: "column",
          boxShadow: "-20px 0 60px rgba(0,0,0,0.4)",
          animation: "slideIn 0.25s ease both",
        }}>
          {/* Drawer header */}
          <div style={{
            padding: "20px 20px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800 }}>📌 Saved Ideas</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>
                {saved.length} concept{saved.length !== 1 ? "s" : ""} saved
              </div>
            </div>
            <button onClick={() => setShowSaved(false)} style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8, padding: "6px 12px", fontSize: 11, fontWeight: 700,
              color: "rgba(255,255,255,0.4)", cursor: "pointer",
            }}>Close</button>
          </div>

          {/* Drawer body */}
          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
            {saved.length === 0 ? (
              <div style={{ textAlign: "center", padding: "40px 20px" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>📋</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", lineHeight: 1.5 }}>
                  No saved ideas yet. Generate concepts and save the ones you like.
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {saved.map(s => (
                  <SavedIdea
                    key={s.id}
                    idea={s.idea}
                    catId={s.catId}
                    onRemove={() => removeSaved(s.id)}
                    isExpanded={expandedSaved === s.id}
                    onToggle={() => setExpandedSaved(expandedSaved === s.id ? null : s.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ═══ BACKDROP ═══ */}
      {showSaved && (
        <div onClick={() => setShowSaved(false)} style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)",
          zIndex: 999, cursor: "pointer",
        }} />
      )}
    </div>
  );
}
