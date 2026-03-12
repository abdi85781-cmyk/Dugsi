import { useState, useEffect } from "react";

const screens = [
  {
    id: 1,
    title: "Qur'aanka Kariimka",
    subtitle: "Akhris & Dhageyso",
    tag: "Screenshot 1 – The Home",
    content: "home",
  },
  {
    id: 2,
    title: "Wada Barasho",
    subtitle: "Xiriirka Dhaqanka",
    tag: "Screenshot 2 – Cultural Connection",
    content: "cultural",
  },
  {
    id: 3,
    title: "Xadiisyada Nabiga ﷺ",
    subtitle: "Turjumaad Af-Soomaali",
    tag: "Screenshot 3 – Hadith Section",
    content: "hadith",
  },
  {
    id: 4,
    title: "Ducooyinka Maalinlaha",
    subtitle: "Xigmad & Nabad",
    tag: "Screenshot 4 – Daily Azkar",
    content: "azkar",
  },
  {
    id: 5,
    title: "Waayo-aragnimada",
    subtitle: "Barashada ku Faraxsan",
    tag: "Screenshot 5 – The Experience",
    content: "experience",
  },
];

const hadithList = [
  {
    arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    somali: "Xaqiiqadu waa ama tartanka niyadaha",
    ref: "Bukhaari – 1",
  },
  {
    arabic: "الدِّينُ النَّصِيحَةُ",
    somali: "Diintu waa nasiixo",
    ref: "Muslim – 55",
  },
  {
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    somali: "Kan ugu khayr baddan idinka waa kan barata Qur'aanka oo barinaya",
    ref: "Bukhaari – 5027",
  },
];

const azkarList = [
  {
    dua: "بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",
    meaning: "Magaca Alle, Naxariistaha Gaar ah, Naxariistaha Guud",
    time: "Marka la bilaabo wax kasta",
  },
  {
    dua: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    meaning: "Quduusnimada Alle waxaan ugu ammaanayaa",
    time: "Subax iyo Fiid",
  },
  {
    dua: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ",
    meaning: "Alle ka celi dhiirranaan dhikrigaaga",
    time: "Kadib Salaadda",
  },
];

const surahs = [
  { num: 1, name: "Al-Faatixa", ayahs: 7, meaning: "Furaha" },
  { num: 2, name: "Al-Baqara", ayahs: 286, meaning: "Lo'da" },
  { num: 3, name: "Aali-Imraan", ayahs: 200, meaning: "Reerka Imraan" },
  { num: 36, name: "Yaa-Siin", ayahs: 83, meaning: "Yaa-Siin" },
  { num: 55, name: "Ar-Raxmaan", ayahs: 78, meaning: "Naxariistaha" },
  { num: 112, name: "Al-Ikhlaas", ayahs: 4, meaning: "Safinaynta" },
];

function HomeScreen() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(34);

  useEffect(() => {
    let timer;
    if (playing) {
      timer = setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + 0.5)), 200);
    }
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div style={{ padding: "0", height: "100%", display: "flex", flexDirection: "column", background: "linear-gradient(160deg, #0a1628 0%, #0f2040 50%, #0a1628 100%)" }}>
      {/* Header */}
      <div style={{ padding: "20px 20px 10px", textAlign: "center" }}>
        <div style={{ color: "#C9A84C", fontSize: 11, letterSpacing: 3, fontFamily: "serif", marginBottom: 4 }}>DUGSI.COM</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>Qur'aanka Kariimka</div>
      </div>

      {/* Quran Book Visual */}
      <div style={{ display: "flex", justifyContent: "center", padding: "10px 20px", flex: 1 }}>
        <div style={{
          width: "100%", maxWidth: 260,
          background: "linear-gradient(135deg, #1a6b3a 0%, #0d4a27 100%)",
          borderRadius: 16, padding: "20px 16px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(26,107,58,0.2)",
          border: "1px solid rgba(201,168,76,0.3)",
          position: "relative", overflow: "hidden"
        }}>
          {/* Geometric pattern overlay */}
          <div style={{
            position: "absolute", inset: 0, opacity: 0.05,
            backgroundImage: `repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 20px)`,
          }} />

          <div style={{ textAlign: "center", marginBottom: 12, position: "relative" }}>
            <div style={{ color: "#C9A84C", fontSize: 9, letterSpacing: 3, marginBottom: 8 }}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</div>
            <div style={{ width: 40, height: 1, background: "rgba(201,168,76,0.5)", margin: "0 auto 8px" }} />
          </div>

          <div style={{ textAlign: "center", direction: "rtl", marginBottom: 14 }}>
            <div style={{ color: "white", fontSize: 18, lineHeight: 2.2, fontFamily: "serif" }}>
              الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
            </div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 2, fontFamily: "serif" }}>
              الرَّحْمَنِ الرَّحِيمِ
            </div>
            <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 2, fontFamily: "serif" }}>
              مَالِكِ يَوْمِ الدِّينِ
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ color: "rgba(201,168,76,0.7)", fontSize: 9 }}>Surah Al-Faatixa</div>
            <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 9 }}>1:2-4</div>
          </div>
        </div>
      </div>

      {/* Surah List */}
      <div style={{ padding: "0 16px", marginBottom: 8 }}>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 9, letterSpacing: 2, marginBottom: 8 }}>DHAMMAAN SUURADAHA</div>
        {surahs.slice(0, 3).map((s) => (
          <div key={s.num} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "8px 12px", marginBottom: 4,
            background: "rgba(255,255,255,0.04)", borderRadius: 10,
            border: "1px solid rgba(255,255,255,0.07)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8,
                background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "#C9A84C", fontSize: 9, fontWeight: 700
              }}>{s.num}</div>
              <div>
                <div style={{ color: "white", fontSize: 11, fontWeight: 600 }}>{s.name}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9 }}>{s.meaning} · {s.ayahs} Aayood</div>
              </div>
            </div>
            <div style={{ color: "rgba(201,168,76,0.6)", fontSize: 14 }}>▶</div>
          </div>
        ))}
      </div>

      {/* Audio Player */}
      <div style={{
        margin: "8px 16px 16px",
        background: "rgba(201,168,76,0.1)", borderRadius: 14,
        border: "1px solid rgba(201,168,76,0.25)",
        padding: "12px 16px"
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <div>
            <div style={{ color: "white", fontSize: 11, fontWeight: 600 }}>Al-Faatixa – Sheikh Sudais</div>
            <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9 }}>Dhageysasho Caalamka</div>
          </div>
          <button
            onClick={() => setPlaying(!playing)}
            style={{
              width: 34, height: 34, borderRadius: "50%",
              background: "linear-gradient(135deg, #C9A84C, #e8c96a)",
              border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, color: "#0a1628", fontWeight: 700
            }}
          >{playing ? "⏸" : "▶"}</button>
        </div>
        <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 4, height: 3 }}>
          <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #C9A84C, #e8c96a)", borderRadius: 4, transition: "width 0.2s" }} />
        </div>
      </div>
    </div>
  );
}

function CulturalScreen() {
  return (
    <div style={{ height: "100%", background: "linear-gradient(160deg, #0a1628 0%, #0f2040 100%)", position: "relative", overflow: "hidden" }}>
      {/* City skyline silhouette */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 120,
        background: "linear-gradient(0deg, rgba(26,107,58,0.3) 0%, transparent 100%)",
      }}>
        {/* Mogadishu-style silhouette shapes */}
        {[20,60,100,140,180,210,250].map((x, i) => (
          <div key={i} style={{
            position: "absolute", bottom: 0, left: x,
            width: [15,25,12,20,18,10,22][i],
            height: [60,90,50,75,65,40,80][i],
            background: "rgba(10,22,40,0.9)",
            borderRadius: "3px 3px 0 0"
          }} />
        ))}
      </div>

      <div style={{ padding: "20px 16px", position: "relative", zIndex: 1 }}>
        <div style={{ color: "#C9A84C", fontSize: 9, letterSpacing: 3, textAlign: "center", marginBottom: 4 }}>DUGSI.COM</div>
        <div style={{ color: "white", fontSize: 16, fontWeight: 700, textAlign: "center", marginBottom: 2, fontFamily: "serif" }}>Wada Barasho</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, textAlign: "center", marginBottom: 20 }}>Xiriirka Dhaqanka Soomaalida</div>

        {/* Students */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 20 }}>
          {[
            { emoji: "👩‍🎓", hijab: true, name: "Faadumo", progress: 78 },
            { emoji: "👨‍🎓", hijab: false, name: "Cabdi", progress: 65 },
            { emoji: "👩", hijab: true, name: "Xaawo", progress: 90 },
          ].map((student, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{
                width: 56, height: 56, borderRadius: "50%",
                background: `linear-gradient(135deg, ${["#1a6b3a","#C9A84C","#1a4a6b"][i]}, ${["#0d4a27","#a07830","#0d2a4a"][i]})`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 22, marginBottom: 6,
                border: "2px solid rgba(201,168,76,0.4)",
                boxShadow: "0 4px 15px rgba(0,0,0,0.4)"
              }}>{student.emoji}</div>
              <div style={{ color: "white", fontSize: 9, fontWeight: 600 }}>{student.name}</div>
              <div style={{ color: "#C9A84C", fontSize: 8 }}>{student.progress}%</div>
            </div>
          ))}
        </div>

        {/* Live session card */}
        <div style={{
          background: "rgba(26,107,58,0.2)", borderRadius: 14,
          border: "1px solid rgba(26,107,58,0.5)", padding: "14px 16px", marginBottom: 12
        }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <div>
              <div style={{ color: "white", fontSize: 12, fontWeight: 700 }}>Casharka Maanta</div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 9 }}>Surah Al-Kahf – Cutub 1aad</div>
            </div>
            <div style={{
              background: "rgba(255,80,80,0.2)", border: "1px solid rgba(255,80,80,0.4)",
              borderRadius: 20, padding: "3px 8px",
              color: "#ff6666", fontSize: 8, display: "flex", alignItems: "center", gap: 4
            }}>
              <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#ff4444", animation: "pulse 1s infinite" }} />
              LIVE
            </div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["Tajwiid", "Tafsir", "Af-Soomaali"].map((tag) => (
              <div key={tag} style={{
                background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)",
                borderRadius: 20, padding: "3px 8px", color: "#C9A84C", fontSize: 8
              }}>{tag}</div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
          {[
            { num: "12K+", label: "Arday" },
            { num: "114", label: "Surah" },
            { num: "Daily", label: "Cashar" }
          ].map((stat, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.04)", borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "10px 8px", textAlign: "center"
            }}>
              <div style={{ color: "#C9A84C", fontSize: 14, fontWeight: 700 }}>{stat.num}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 8 }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HadithScreen() {
  const [active, setActive] = useState(0);
  return (
    <div style={{ height: "100%", background: "linear-gradient(160deg, #0a1628 0%, #0f2040 100%)", padding: "20px 16px", overflowY: "auto" }}>
      <div style={{ color: "#C9A84C", fontSize: 9, letterSpacing: 3, textAlign: "center", marginBottom: 4 }}>DUGSI.COM</div>
      <div style={{ color: "white", fontSize: 16, fontWeight: 700, textAlign: "center", fontFamily: "serif", marginBottom: 2 }}>Xadiisyada Nabiga ﷺ</div>
      <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, textAlign: "center", marginBottom: 16 }}>Turjumaad Af-Soomaali</div>

      {/* Category pills */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
        {["Dhammaan", "Cibaadad", "Akhlaaqa", "Caafimaad"].map((cat, i) => (
          <div key={cat} style={{
            background: i === 0 ? "linear-gradient(135deg, #1a6b3a, #0d4a27)" : "rgba(255,255,255,0.06)",
            border: `1px solid ${i === 0 ? "rgba(26,107,58,0.8)" : "rgba(255,255,255,0.1)"}`,
            borderRadius: 20, padding: "5px 12px",
            color: i === 0 ? "white" : "rgba(255,255,255,0.4)",
            fontSize: 9, whiteSpace: "nowrap", cursor: "pointer"
          }}>{cat}</div>
        ))}
      </div>

      {hadithList.map((h, i) => (
        <div key={i}
          onClick={() => setActive(i)}
          style={{
            background: active === i ? "rgba(26,107,58,0.2)" : "rgba(255,255,255,0.03)",
            border: `1px solid ${active === i ? "rgba(26,107,58,0.5)" : "rgba(255,255,255,0.07)"}`,
            borderRadius: 14, padding: "14px 14px", marginBottom: 10,
            cursor: "pointer", transition: "all 0.2s"
          }}>
          {/* Arabic */}
          <div style={{
            textAlign: "right", direction: "rtl",
            color: "white", fontSize: 15, lineHeight: 1.8, fontFamily: "serif",
            marginBottom: 10, paddingBottom: 10,
            borderBottom: "1px solid rgba(255,255,255,0.08)"
          }}>{h.arabic}</div>

          {/* Somali translation */}
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10, lineHeight: 1.7, marginBottom: 8 }}>
            "{h.somali}"
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{
              background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.3)",
              borderRadius: 20, padding: "3px 8px", color: "#C9A84C", fontSize: 8
            }}>{h.ref}</div>
            <div style={{ color: "rgba(255,255,255,0.25)", fontSize: 9 }}>Akhri in badan →</div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AzkarScreen() {
  const [checked, setChecked] = useState({});
  return (
    <div style={{ height: "100%", background: "linear-gradient(160deg, #0a1628 0%, #0f2040 100%)", padding: "20px 16px", overflowY: "auto" }}>
      <div style={{ color: "#C9A84C", fontSize: 9, letterSpacing: 3, textAlign: "center", marginBottom: 4 }}>DUGSI.COM</div>
      <div style={{ color: "white", fontSize: 16, fontWeight: 700, textAlign: "center", fontFamily: "serif", marginBottom: 2 }}>Ducooyinka Maalinlaha</div>
      <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, textAlign: "center", marginBottom: 16 }}>Xigmad & Nabad Qalbiga</div>

      {/* Praying hands illustration */}
      <div style={{
        textAlign: "center", fontSize: 48, marginBottom: 16,
        filter: "drop-shadow(0 0 20px rgba(201,168,76,0.4))"
      }}>🤲</div>

      <div style={{ marginBottom: 16 }}>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 9, letterSpacing: 2, marginBottom: 8 }}>DUCOOYINKA MAALINLAHA</div>
        {azkarList.map((a, i) => (
          <div key={i} style={{
            background: checked[i] ? "rgba(26,107,58,0.2)" : "rgba(255,255,255,0.03)",
            border: `1px solid ${checked[i] ? "rgba(26,107,58,0.5)" : "rgba(255,255,255,0.07)"}`,
            borderRadius: 14, padding: "14px", marginBottom: 8,
            opacity: checked[i] ? 0.6 : 1, transition: "all 0.3s"
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ flex: 1 }}>
                <div style={{ textAlign: "right", direction: "rtl", color: "white", fontSize: 14, fontFamily: "serif", marginBottom: 6, lineHeight: 1.8 }}>
                  {a.dua}
                </div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 9, lineHeight: 1.6, marginBottom: 6 }}>
                  {a.meaning}
                </div>
                <div style={{
                  background: "rgba(201,168,76,0.1)", borderRadius: 20,
                  padding: "2px 8px", display: "inline-block",
                  color: "rgba(201,168,76,0.7)", fontSize: 8
                }}>{a.time}</div>
              </div>
              <button
                onClick={() => setChecked(p => ({ ...p, [i]: !p[i] }))}
                style={{
                  marginLeft: 10, width: 28, height: 28, borderRadius: "50%",
                  background: checked[i] ? "linear-gradient(135deg, #1a6b3a, #0d4a27)" : "rgba(255,255,255,0.08)",
                  border: `2px solid ${checked[i] ? "rgba(26,107,58,0.8)" : "rgba(255,255,255,0.15)"}`,
                  color: "white", cursor: "pointer", fontSize: 12, flexShrink: 0
                }}
              >{checked[i] ? "✓" : ""}</button>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.2)",
        borderRadius: 14, padding: "12px 14px", textAlign: "center"
      }}>
        <div style={{ color: "#C9A84C", fontSize: 10, marginBottom: 4 }}>
          {Object.keys(checked).filter(k => checked[k]).length} / {azkarList.length} La dhamaystiray
        </div>
        <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 4, height: 4 }}>
          <div style={{
            width: `${(Object.keys(checked).filter(k => checked[k]).length / azkarList.length) * 100}%`,
            height: "100%", background: "linear-gradient(90deg, #1a6b3a, #C9A84C)", borderRadius: 4, transition: "width 0.4s"
          }} />
        </div>
      </div>
    </div>
  );
}

function ExperienceScreen() {
  const [volume, setVolume] = useState(70);
  return (
    <div style={{ height: "100%", background: "linear-gradient(160deg, #0a1628 0%, #0f2040 100%)", padding: "20px 16px", overflowY: "auto" }}>
      <div style={{ color: "#C9A84C", fontSize: 9, letterSpacing: 3, textAlign: "center", marginBottom: 16 }}>DUGSI.COM</div>

      {/* User avatar */}
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%", margin: "0 auto 10px",
          background: "linear-gradient(135deg, #1a6b3a, #C9A84C)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36,
          border: "3px solid rgba(201,168,76,0.5)",
          boxShadow: "0 0 30px rgba(201,168,76,0.3)"
        }}>😊</div>
        <div style={{ color: "white", fontSize: 14, fontWeight: 700 }}>Maryam Xasan</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9 }}>Arday – Hargeysa, Somaliland</div>
      </div>

      {/* Now Playing */}
      <div style={{
        background: "linear-gradient(135deg, rgba(26,107,58,0.3), rgba(201,168,76,0.1))",
        border: "1px solid rgba(201,168,76,0.3)", borderRadius: 16, padding: "16px",
        marginBottom: 12, textAlign: "center"
      }}>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 8, letterSpacing: 2, marginBottom: 8 }}>HADDA DHAGEYSANAYA</div>
        <div style={{ color: "white", fontSize: 12, fontWeight: 700, marginBottom: 2 }}>Surah Ar-Raxmaan</div>
        <div style={{ color: "rgba(201,168,76,0.8)", fontSize: 9, marginBottom: 14 }}>Sheikh Maher Al-Mu'aiqly</div>

        {/* Waveform visualization */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 3, height: 30, marginBottom: 14 }}>
          {Array.from({length: 20}, (_, i) => (
            <div key={i} style={{
              width: 3, borderRadius: 2,
              height: `${Math.sin(i * 0.7) * 50 + 60}%`,
              background: i > 7 && i < 13 ? "#C9A84C" : "rgba(255,255,255,0.3)",
              transition: "height 0.3s"
            }} />
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 20, alignItems: "center" }}>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 18, cursor: "pointer" }}>⏮</span>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: "linear-gradient(135deg, #C9A84C, #e8c96a)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, color: "#0a1628", fontWeight: 700, cursor: "pointer"
          }}>⏸</div>
          <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 18, cursor: "pointer" }}>⏭</span>
        </div>
      </div>

      {/* Progress & Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
        <div style={{
          background: "rgba(26,107,58,0.15)", border: "1px solid rgba(26,107,58,0.3)",
          borderRadius: 12, padding: "12px"
        }}>
          <div style={{ color: "#C9A84C", fontSize: 20, fontWeight: 700, marginBottom: 2 }}>67%</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 8 }}>Qur'aanka La Dhammeeyay</div>
          <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: 4, height: 3, marginTop: 6 }}>
            <div style={{ width: "67%", height: "100%", background: "linear-gradient(90deg, #1a6b3a, #C9A84C)", borderRadius: 4 }} />
          </div>
        </div>
        <div style={{
          background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.2)",
          borderRadius: 12, padding: "12px"
        }}>
          <div style={{ color: "#C9A84C", fontSize: 20, fontWeight: 700, marginBottom: 2 }}>14</div>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 8 }}>Maalmood Joogta ah</div>
          <div style={{ display: "flex", gap: 2, marginTop: 6 }}>
            {Array.from({length: 7}).map((_, i) => (
              <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < 5 ? "#C9A84C" : "rgba(255,255,255,0.1)" }} />
            ))}
          </div>
        </div>
      </div>

      <div style={{
        background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12, padding: "12px", textAlign: "center"
      }}>
        <div style={{ fontSize: 16, marginBottom: 4 }}>😊</div>
        <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 9, lineHeight: 1.6 }}>
          "Dugsi.com ayaa ii fududeeyay barashada Qur'aanka – Af-Soomaali si cad!"
        </div>
        <div style={{ color: "rgba(201,168,76,0.6)", fontSize: 8, marginTop: 4 }}>⭐⭐⭐⭐⭐</div>
      </div>
    </div>
  );
}

export default function DugsiApp() {
  const [activeScreen, setActiveScreen] = useState(0);

  const screenComponents = [
    <HomeScreen />, <CulturalScreen />, <HadithScreen />, <AzkarScreen />, <ExperienceScreen />
  ];

  return (
    <div style={{
      minHeight: "100vh", background: "#060d1a",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "24px 16px", fontFamily: "'Georgia', serif"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,400;0,600;0,700;1,400&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 0; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(201,168,76,0.2)} 50%{box-shadow:0 0 40px rgba(201,168,76,0.5)} }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 28 }}>
        <div style={{ color: "#C9A84C", fontSize: 32, marginBottom: 6, filter: "drop-shadow(0 0 20px rgba(201,168,76,0.5))" }}>☽</div>
        <h1 style={{ color: "white", fontSize: 28, fontWeight: 700, margin: "0 0 6px", fontFamily: "'Crimson Pro', Georgia, serif", letterSpacing: 1 }}>
          Dugsi<span style={{ color: "#C9A84C" }}>.com</span>
        </h1>
        <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, margin: 0, letterSpacing: 2 }}>
          BARASHADA QUR'AANKA · XADIISKA · DUCOOYINKA
        </p>
      </div>

      {/* Screen tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap", justifyContent: "center" }}>
        {screens.map((s, i) => (
          <button key={i} onClick={() => setActiveScreen(i)} style={{
            padding: "6px 14px", borderRadius: 20, cursor: "pointer",
            background: activeScreen === i ? "linear-gradient(135deg, #1a6b3a, #0d4a27)" : "rgba(255,255,255,0.05)",
            border: `1px solid ${activeScreen === i ? "rgba(26,107,58,0.8)" : "rgba(255,255,255,0.1)"}`,
            color: activeScreen === i ? "white" : "rgba(255,255,255,0.4)",
            fontSize: 10, fontWeight: activeScreen === i ? 600 : 400, transition: "all 0.2s"
          }}>
            {s.id}. {s.title}
          </button>
        ))}
      </div>

      {/* Phone mockup */}
      <div style={{
        width: 300, position: "relative",
        animation: "glow 3s ease-in-out infinite"
      }}>
        {/* Phone frame */}
        <div style={{
          background: "linear-gradient(135deg, #1a1a2e, #16213e)",
          borderRadius: 44, padding: "12px 8px",
          border: "2px solid rgba(255,255,255,0.15)",
          boxShadow: "0 40px 80px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.1)"
        }}>
          {/* Notch */}
          <div style={{
            width: 80, height: 22, background: "#1a1a2e",
            borderRadius: 11, margin: "0 auto 8px",
            border: "1px solid rgba(255,255,255,0.08)"
          }} />

          {/* Screen */}
          <div style={{
            background: "#0a1628", borderRadius: 28, height: 520,
            overflow: "hidden", position: "relative"
          }}>
            {screenComponents[activeScreen]}

            {/* Bottom nav */}
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              background: "rgba(10,22,40,0.95)", backdropFilter: "blur(10px)",
              borderTop: "1px solid rgba(255,255,255,0.08)",
              padding: "8px 0 10px", display: "flex"
            }}>
              {[
                { icon: "📖", label: "Qur'aan", idx: 0 },
                { icon: "🕌", label: "Xadiis", idx: 2 },
                { icon: "🤲", label: "Ducada", idx: 3 },
                { icon: "👤", label: "Koontada", idx: 4 },
              ].map((nav) => (
                <button key={nav.idx} onClick={() => setActiveScreen(nav.idx)} style={{
                  flex: 1, background: "none", border: "none",
                  cursor: "pointer", padding: "2px 0",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 2
                }}>
                  <span style={{ fontSize: 16 }}>{nav.icon}</span>
                  <span style={{ fontSize: 7, color: activeScreen === nav.idx ? "#C9A84C" : "rgba(255,255,255,0.3)" }}>
                    {nav.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Home indicator */}
          <div style={{
            width: 80, height: 4, background: "rgba(255,255,255,0.2)",
            borderRadius: 2, margin: "10px auto 0"
          }} />
        </div>
      </div>

      {/* Screenshot label */}
      <div style={{
        marginTop: 20, background: "rgba(201,168,76,0.1)",
        border: "1px solid rgba(201,168,76,0.25)", borderRadius: 20,
        padding: "6px 16px", color: "#C9A84C", fontSize: 10, letterSpacing: 1
      }}>
        {screens[activeScreen].tag}
      </div>

      {/* Features */}
      <div style={{ marginTop: 32, width: "100%", maxWidth: 600 }}>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: 9, letterSpacing: 3, textAlign: "center", marginBottom: 16 }}>
          SIFOOYINKA MUHIIMKA AH
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {[
            { icon: "📖", title: "Qur'aanka Kareemka", desc: "114 Surah – Akhris & Maqal" },
            { icon: "🎙", title: "Culimada Adduunka", desc: "Culimada ugu caansan dhageysasho" },
            { icon: "🌍", title: "Af-Soomaali Oo Dhan", desc: "Turjumaad saafi ah" },
            { icon: "📵", title: "Offline Mode", desc: "Internet la'aantaba si fiican" },
          ].map((f, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14, padding: "14px 12px",
              display: "flex", alignItems: "flex-start", gap: 10
            }}>
              <span style={{ fontSize: 20 }}>{f.icon}</span>
              <div>
                <div style={{ color: "white", fontSize: 10, fontWeight: 600, marginBottom: 3 }}>{f.title}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, lineHeight: 1.5 }}>{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ marginTop: 28, textAlign: "center" }}>
        <div style={{
          display: "inline-flex", gap: 12, padding: "12px 28px",
          background: "linear-gradient(135deg, #1a6b3a, #0d4a27)",
          borderRadius: 30, border: "1px solid rgba(26,107,58,0.8)",
          boxShadow: "0 8px 30px rgba(26,107,58,0.4)"
        }}>
          <span style={{ fontSize: 16 }}>🍎</span>
          <span style={{ color: "white", fontSize: 11, fontWeight: 600 }}>App Store – Bilaash Soo Degso</span>
        </div>
        <div style={{ color: "rgba(255,255,255,0.2)", fontSize: 9, marginTop: 10 }}>
          iOS · Android · Offline Mode Leh
        </div>
      </div>
    </div>
  );
}
