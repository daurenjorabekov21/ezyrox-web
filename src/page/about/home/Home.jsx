import React, { useState } from "react";
import img from "../../../assets/img.jpg";
import about_img from "../../../assets/about_img.jpg";
import gelik_img from "../../../assets/gelik_img.jpg";
import bugatti_img from "../../../assets/bugatti_img.jpg";
import nissan_img from "../../../assets/nissan_img.jpg";
import mesressades_img from "../../../assets/mesressades_img.jpg";
import { Box, Button, Dialog, Stack, Typography } from "@mui/material";

export default function Home() {
  const [opendialog, setopendialog] = useState(false);
  const [tanlangan, setTanlangan] = useState(null);
  const [savatSoni, setSavatSoni] = useState(0);
  const [turFilter, setTurFilter] = useState("HAMMASI");
  const [salyutOchiq, setSalyutOchiq] = useState(false);
  const [ball, setBall] = useState(0);
  const [qutiXabar, setQutiXabar] = useState("🎁 3 ta qutidan birini tanla — omadingni sina!");
  const [qidiruv, setQidiruv] = useState("");
  const [savolRaqami, setSavolRaqami] = useState(1);
  const [tanlov1, setTanlov1] = useState("");
  const [natija, setNatija] = useState("");

  const chiroqlar = [
    "#ff2a5f", "#00e676", "#00b0ff", "#ffea00",
    "#ff4081", "#18ffff", "#ff2a5f", "#00e676",
    "#00b0ff", "#ffea00", "#ff4081", "#18ffff",
    "#ff2a5f", "#00e676", "#00b0ff", "#ffea00"
  ];

  const belgilar = ["❄", "🎄", "🎁", "✨", "🎆", "❄️", "🎉", "⭐"];

  const tushadiganlar = Array.from({ length: 72 }, (_, index) => {
    const left = (index * 1.38) % 98.8;
    const delay = ((index * 0.27) % 5).toFixed(2);
    const duration = (3.4 + (index % 6) * 0.8).toFixed(1);
    const size = 14 + (index % 5) * 3;
    const belgi = belgilar[index % belgilar.length];
    const rang = belgi === "❄" || belgi === "❄️" ? "#38bdf8" : "#facc15";
    const animNomi = index % 2 === 0 ? "bayramYogishChap" : "bayramYogishOng";

    return {
      id: index,
      left: `${left}%`,
      delay: `${delay}s`,
      duration: `${duration}s`,
      size: `${size}px`,
      belgi,
      rang,
      animNomi
    };
  });

  const mashinalar = [
    {
      id: 1,
      nomi: "BUGATTI",
      tur: "SPORT",
      tavsif: "🎄 Yangi yil katta bayram superkari — yashin tezligi",
      rasm: bugatti_img,
      narxi: "$2 900 000",
      tezlanish: "2.4 soniya",
      dvigatel: "8.0 litrli W16 Quad-Turbo"
    },
    {
      id: 2,
      nomi: "LAMBORGHINI",
      tur: "SPORT",
      tavsif: "🎆 Bayramona yirtqich sport avto — keskin uslub",
      rasm: about_img,
      narxi: "$420 000",
      tezlanish: "2.9 soniya",
      dvigatel: "6.5 litrli V12"
    },
    {
      id: 3,
      nomi: "GELIK",
      tur: "QISHKI",
      tavsif: "❄️ Qishki yo‘llar qiroli — qorga ham, bayramga ham tayyor",
      rasm: gelik_img,
      narxi: "$185 000",
      tezlanish: "4.5 soniya",
      dvigatel: "4.0 litrli V8 Biturbo"
    },
    {
      id: 4,
      nomi: "BMW M5",
      tur: "SPORT",
      tavsif: "🎁 Bayram maxsus sport sedani — kuch va qulaylik",
      rasm: img,
      narxi: "$125 000",
      tezlanish: "3.3 soniya",
      dvigatel: "4.4 litrli V8 Twin-Turbo"
    },
    {
      id: 5,
      nomi: "NISSAN",
      tur: "QISHKI",
      tavsif: "✨ Bayram kayfiyatidagi tezkor kupe — aniq burilish",
      rasm: nissan_img,
      narxi: "$121 000",
      tezlanish: "2.8 soniya",
      dvigatel: "3.8 litrli V6 Twin-Turbo"
    },
    {
      id: 6,
      nomi: "MERSEDES",
      tur: "QISHKI",
      tavsif: "🎄 Hashamatli bayram tanlovi — yumshoq yurish",
      rasm: mesressades_img,
      narxi: "$150 000",
      tezlanish: "3.6 soniya",
      dvigatel: "4.0 litrli V8"
    }
  ];

  function qutiBosish(raqam) {
    const omadliQuti = (ball % 3) + 1;
    if (raqam === omadliQuti) {
      setBall(ball + 10);
      setQutiXabar(`🎉 TOPDING! ${raqam}-qutida KATTA SOVG‘A bor ekan! +10 BALL!`);
    } else {
      setQutiXabar(`❄️ ${raqam}-quti bo‘sh chiqdi — yana bitta qutini bosib ko‘r!`);
    }
  }

  function javobBerish(javob) {
    if (savolRaqami === 1) {
      setTanlov1(javob);
      setSavolRaqami(2);
    } else {
      if (tanlov1 === "TEZLIK" && javob === "BAYRAM") {
        setNatija("🏆 Senga BUGATTI yoki LAMBORGHINI mos! Yangi yilda yashin tezligida omad kelsin!");
      } else if (javob === "QISH") {
        setNatija("❄️ Senga GELIK mos! Har qanday qor va qishki yo‘llarda ishonchli hamroh!");
      } else {
        setNatija("🎁 Senga BMW M5 yoki MERSEDES mos! Bayramda qulaylik va kuch birga!");
      }
      setSavolRaqami(1);
    }
  }

  const korinadiganMashinalar = mashinalar.filter((m) => {
    const turMos = turFilter === "HAMMASI" || m.tur === turFilter;
    const nomMos = m.nomi.toLowerCase().includes(qidiruv.toLowerCase());
    return turMos && nomMos;
  });

  function modalOchish(moshina) {
    setTanlangan(moshina);
    setopendialog(true);
  }

  function bayramgaQoshish() {
    setSavatSoni(savatSoni + 1);
    setopendialog(false);
  }

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        width: "100%",
        minHeight: "100vh",
        padding: "32px 24px 60px",
        background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 45%, #0f172a 100%)",
        color: "#ffffff",
        maxWidth: "100%",
        boxSizing: "border-box"
      }}
    >
      <style>
        {`
          @keyframes bayramYogishChap {
            0% {
              transform: translateY(-30px) translateX(0px) rotate(0deg);
              opacity: 0.95;
            }
            50% {
              transform: translateY(50vh) translateX(-22px) rotate(180deg);
            }
            100% {
              transform: translateY(108vh) translateX(10px) rotate(360deg);
              opacity: 0.2;
            }
          }

          @keyframes bayramYogishOng {
            0% {
              transform: translateY(-30px) translateX(0px) rotate(0deg);
              opacity: 0.95;
            }
            50% {
              transform: translateY(50vh) translateX(22px) rotate(-180deg);
            }
            100% {
              transform: translateY(108vh) translateX(-10px) rotate(-360deg);
              opacity: 0.2;
            }
          }

          @keyframes chiroqMiltillash {
            0%, 100% {
              transform: scale(1) translateY(0px);
              opacity: 1;
            }
            50% {
              transform: scale(1.4) translateY(-3px);
              opacity: 0.45;
            }
          }

          @keyframes suzishAnim {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          @keyframes tebranishAnim {
            0%, 100% {
              transform: rotate(0deg) scale(1);
            }
            25% {
              transform: rotate(-2deg) scale(1.02);
            }
            75% {
              transform: rotate(2deg) scale(1.02);
            }
          }

          @keyframes aylanishAnim {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @keyframes yuguruvchiMatn {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }

          .bayram-karta {
            transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
            animation: suzishAnim 4s ease-in-out infinite;
          }

          .bayram-karta:hover {
            transform: translateY(-12px) scale(1.03) rotate(1deg);
            box-shadow: 0 18px 36px rgba(250, 204, 21, 0.28);
            border-color: #facc15 !important;
          }

          .karta-rasm {
            transition: transform 0.35s ease;
          }

          .bayram-karta:hover .karta-rasm {
            transform: scale(1.08);
          }

          .quti-tugma {
            animation: tebranishAnim 2.2s ease-in-out infinite;
            transition: transform 0.2s ease;
          }

          .quti-tugma:hover {
            transform: scale(1.12) !important;
          }
        `}
      </style>

      {/* TEPADAN TUSHADIGAN 72 TA ZARRA */}
      {tushadiganlar.map((item) => (
        <span
          key={item.id}
          style={{
            position: "fixed",
            top: "-30px",
            left: item.left,
            fontSize: item.size,
            color: item.rang,
            pointerEvents: "none",
            zIndex: 1,
            animation: `${item.animNomi} ${item.duration} linear infinite`,
            animationDelay: item.delay
          }}
        >
          {item.belgi}
        </span>
      ))}

      {/* BAYRAM BANNERI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 24px",
          padding: "36px 24px",
          borderRadius: "24px",
          background: "linear-gradient(135deg, #1e293b 0%, #312e81 100%)",
          border: "2px solid #facc15",
          boxShadow: "0 12px 35px rgba(0, 0, 0, 0.45)",
          textAlign: "center",
          boxSizing: "border-box",
          animation: "suzishAnim 5s ease-in-out infinite"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "18px"
          }}
        >
          {chiroqlar.map((rang, i) => (
            <span
              key={i}
              style={{
                width: "15px",
                height: "15px",
                borderRadius: "50%",
                backgroundColor: rang,
                display: "inline-block",
                animation: `chiroqMiltillash 1.1s ease-in-out infinite`,
                animationDelay: `${i * 0.12}s`
              }}
            />
          ))}
        </div>

        <div
          style={{
            fontSize: "34px",
            fontWeight: "bold",
            color: "#facc15",
            animation: "tebranishAnim 3s ease-in-out infinite"
          }}
        >
          <span style={{ display: "inline-block", animation: "aylanishAnim 6s linear infinite" }}>
            ❄
          </span>{" "}
          YANGI YIL — SUPER BAYRAM SHOU!{" "}
          <span style={{ display: "inline-block", animation: "aylanishAnim 6s linear infinite" }}>
            🎄
          </span>
        </div>

        <p style={{ fontSize: "17px", color: "#e2e8f0", marginTop: "10px" }}>
          🎁 Savatdagi mashinalar: <strong style={{ color: "#4ade80" }}>{savatSoni} ta</strong> •
          🏆 O‘yin ballaring: <strong style={{ color: "#facc15" }}>{ball} ball</strong>
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "14px", marginTop: "18px" }}>
          <Button
            variant="contained"
            onClick={() => setSalyutOchiq(true)}
            style={{
              background: "linear-gradient(90deg, #ef4444, #f97316)",
              fontWeight: "bold",
              padding: "11px 24px",
              animation: "tebranishAnim 2.4s ease-in-out infinite"
            }}
          >
            SALYUT OTISH 🎆
          </Button>
        </div>
      </div>

      {/* YUGURUVCHI BAYRAM SATRI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 28px",
          padding: "10px 16px",
          borderRadius: "12px",
          backgroundColor: "#1e293b",
          border: "1px solid #facc15",
          overflow: "hidden",
          whiteSpace: "nowrap"
        }}
      >
        <div
          style={{
            display: "inline-block",
            fontWeight: "bold",
            color: "#facc15",
            fontSize: "15px",
            animation: "yuguruvchiMatn 14s linear infinite"
          }}
        >
          🎄 YANGI YIL MUBORAK! • 🎁 SOVG‘A QUTILARINI OCH • 🚗 SUPER MASHINALARNI KO‘R • 🎯 VIKTORINADA QATNASH • 🎆
        </div>
      </div>

      {/* KATTA RASM */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 32px",
          padding: "10px",
          borderRadius: "24px",
          backgroundColor: "#1e293b",
          border: "2px solid #38bdf8",
          boxSizing: "border-box",
          animation: "suzishAnim 6s ease-in-out infinite"
        }}
      >
        <img
          src={img}
          alt="Yangi yil mashina banneri"
          style={{
            width: "100%",
            height: "420px",
            maxWidth: "100%",
            objectFit: "cover",
            borderRadius: "18px",
            display: "block"
          }}
        />
      </div>

      {/* MINI-O‘YIN: SOVG‘A QUTISINI TOP */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 36px",
          padding: "28px 20px",
          borderRadius: "22px",
          backgroundColor: "#1e293b",
          border: "2px solid #22c55e",
          textAlign: "center",
          boxSizing: "border-box"
        }}
      >
        <h2 style={{ margin: "0 0 8px", color: "#4ade80", fontSize: "24px", animation: "suzishAnim 3s ease-in-out infinite" }}>
          🎮 MINI-O‘YIN: YANGI YIL SOVG‘ASINI TOP!
        </h2>
        <p style={{ margin: "0 0 18px", color: "#facc15", fontSize: "16px", fontWeight: "bold" }}>
          {qutiXabar}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px" }}>
          {[1, 2, 3].map((quti) => (
            <Button
              key={quti}
              className="quti-tugma"
              variant="contained"
              onClick={() => qutiBosish(quti)}
              style={{
                backgroundColor: "#2563eb",
                fontWeight: "bold",
                fontSize: "16px",
                padding: "14px 28px",
                borderRadius: "14px",
                animationDelay: `${quti * 0.3}s`
              }}
            >
              🎁 {quti}-QUTI
            </Button>
          ))}
        </div>
      </div>

      {/* QIDIRUV VA FILTR */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 28px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "12px"
        }}
      >
        <input
          type="text"
          placeholder="Mashina nomini yoz (masalan: BUGATTI)..."
          value={qidiruv}
          onChange={(e) => setQidiruv(e.target.value)}
          style={{
            padding: "10px 16px",
            borderRadius: "10px",
            border: "2px solid #38bdf8",
            backgroundColor: "#0f172a",
            color: "#ffffff",
            fontSize: "14px",
            minWidth: "250px"
          }}
        />

        {["HAMMASI", "SPORT", "QISHKI"].map((turNomi) => (
          <Button
            key={turNomi}
            variant={turFilter === turNomi ? "contained" : "outlined"}
            onClick={() => setTurFilter(turNomi)}
            style={{
              fontWeight: "bold",
              borderColor: "#facc15",
              backgroundColor: turFilter === turNomi ? "#facc15" : "transparent",
              color: turFilter === turNomi ? "#0f172a" : "#facc15"
            }}
          >
            {turNomi}
          </Button>
        ))}
      </div>

      {/* MASHINA KARTALARI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "center"
        }}
      >
        {korinadiganMashinalar.map((item, idx) => (
          <div
            key={item.id}
            className="bayram-karta"
            style={{
              backgroundColor: "#1e293b",
              width: "340px",
              maxWidth: "100%",
              padding: "20px",
              borderRadius: "18px",
              border: "2px solid #334155",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "12px",
              overflow: "hidden",
              animationDelay: `${idx * 0.35}s`
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: "bold",
                color: "#0f172a",
                backgroundColor: "#facc15",
                padding: "5px 12px",
                borderRadius: "999px",
                alignSelf: "flex-start"
              }}
            >
              🎄 {item.tur}
            </div>

            <div style={{ overflow: "hidden", borderRadius: "12px" }}>
              <img
                src={item.rasm}
                alt={item.nomi}
                className="karta-rasm"
                style={{
                  width: "100%",
                  height: "205px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  display: "block"
                }}
              />
            </div>

            <h3 style={{ margin: "4px 0 0", color: "#ffffff", fontSize: "20px" }}>
              🚀 {item.nomi}
            </h3>

            <p style={{ margin: 0, color: "#cbd5e1", fontSize: "14px", lineHeight: "1.5" }}>
              {item.tavsif}
            </p>

            <div style={{ fontSize: "16px", fontWeight: "bold", color: "#4ade80" }}>
              {item.narxi}
            </div>

            <Button
              variant="contained"
              onClick={() => modalOchish(item)}
              style={{
                marginTop: "6px",
                width: "100%",
                padding: "10px",
                background: "linear-gradient(90deg, #ef4444, #ec4899)",
                fontWeight: "bold"
              }}
            >
              KORISH 🎉
            </Button>
          </div>
        ))}
      </div>

      {/* BAYRAM VIKTORINASI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "36px auto 0",
          padding: "28px 20px",
          borderRadius: "22px",
          backgroundColor: "#1e293b",
          border: "2px solid #f43f5e",
          textAlign: "center",
          boxSizing: "border-box"
        }}
      >
        <h2 style={{ margin: "0 0 8px", color: "#fda4af", fontSize: "24px" }}>
          🎯 BAYRAM VIKTORINASI: SENGA QAYSI MASHINA MOS?
        </h2>

        <p style={{ margin: "0 0 16px", color: "#e2e8f0", fontSize: "15px" }}>
          {savolRaqami === 1
            ? "1-savol: Senga nima muhimroq — yuqori TEZLIKmi yoki QULAYLIK?"
            : "2-savol: Qaysi muhitni ko‘proq yoqtirasan — QORLI QISHmi yoki BAYRAM SHOU?"}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
          {savolRaqami === 1 ? (
            <>
              <Button
                variant="contained"
                onClick={() => javobBerish("TEZLIK")}
                style={{ backgroundColor: "#ef4444", fontWeight: "bold" }}
              >
                ⚡ TEZLIK
              </Button>
              <Button
                variant="contained"
                onClick={() => javobBerish("QULAYLIK")}
                style={{ backgroundColor: "#3b82f6", fontWeight: "bold" }}
              >
                🛋️ QULAYLIK
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="contained"
                onClick={() => javobBerish("QISH")}
                style={{ backgroundColor: "#06b6d4", color: "#0f172a", fontWeight: "bold" }}
              >
                ❄️ QORLI QISH
              </Button>
              <Button
                variant="contained"
                onClick={() => javobBerish("BAYRAM")}
                style={{ backgroundColor: "#facc15", color: "#0f172a", fontWeight: "bold" }}
              >
                🎆 BAYRAM SHOU
              </Button>
            </>
          )}
        </div>

        {natija && (
          <div
            style={{
              marginTop: "18px",
              padding: "14px",
              borderRadius: "12px",
              backgroundColor: "#0f172a",
              border: "1px solid #4ade80",
              color: "#4ade80",
              fontWeight: "bold",
              fontSize: "15px"
            }}
          >
            {natija}
          </div>
        )}
      </div>

      {/* PASTKI BAYRAMONA YAKUNIY BLOK */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "32px auto 0",
          padding: "24px",
          borderRadius: "20px",
          backgroundColor: "#1e293b",
          border: "2px solid #facc15",
          textAlign: "center",
          boxSizing: "border-box"
        }}
      >
        <div style={{ fontSize: "20px", fontWeight: "bold", color: "#facc15" }}>
          🎄 YANGI YIL BAYRAMI MUBORAK BO‘LSIN! 🎆
        </div>
        <p style={{ margin: "6px 0 14px", color: "#cbd5e1", fontSize: "14px" }}>
          Saytni ko‘rib chiqding — endi bemalol GitHub va Vercelga joylasak ham bo‘ladi!
        </p>
        <Button
          variant="outlined"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{ borderColor: "#facc15", color: "#facc15", fontWeight: "bold" }}
        >
          TEPAGACHA ⬆️
        </Button>
      </div>

      {/* MASHINA MODAL */}
      <Dialog open={opendialog} onClose={() => setopendialog(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#1e293b", color: "#ffffff", border: "2px solid #facc15" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "16px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#facc15" }}>
              {tanlangan ? `🎄 ${tanlangan.nomi}` : "MODAL"}
            </Typography>
            <Button
              onClick={() => setopendialog(false)}
              sx={{ p: "6px 12px", backgroundColor: "#ef4444", color: "#ffffff" }}
            >
              CHIQISH
            </Button>
          </Stack>

          {tanlangan && (
            <Box style={{ color: "#e2e8f0", lineHeight: "1.6" }}>
              <img
                src={tanlangan.rasm}
                alt={tanlangan.nomi}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "12px",
                  display: "block"
                }}
              />
              <div><strong>Narxi:</strong> {tanlangan.narxi}</div>
              <div><strong>0–100 km/soat tezlanish:</strong> {tanlangan.tezlanish}</div>
              <div><strong>Dvigatel:</strong> {tanlangan.dvigatel}</div>

              <Button
                variant="contained"
                onClick={bayramgaQoshish}
                style={{
                  marginTop: "16px",
                  width: "100%",
                  backgroundColor: "#22c55e",
                  color: "#0f172a",
                  fontWeight: "bold"
                }}
              >
                BAYRAM SAVATIGA QO‘SHISH 🎁
              </Button>
            </Box>
          )}
        </Box>
      </Dialog>

      {/* SALYUT MODAL */}
      <Dialog open={salyutOchiq} onClose={() => setSalyutOchiq(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "22px", backgroundColor: "#1e293b", color: "#ffffff", border: "3px solid #facc15", textAlign: "center" }}>
          <div style={{ fontSize: "30px", marginBottom: "10px", animation: "tebranishAnim 1.5s ease-in-out infinite" }}>
            🎆🎄🎁✨🎉
          </div>
          <Typography variant="h6" style={{ fontWeight: "bold", color: "#facc15", marginBottom: "8px" }}>
            YANGI YIL BAYRAMI MUBORAK!
          </Typography>
          <p style={{ margin: 0, color: "#e2e8f0", lineHeight: "1.6" }}>
            Sovg‘a qutilarini och, mashinalarni ko‘r va bayram kayfiyatini tut!
          </p>
          <Button
            variant="contained"
            onClick={() => setSalyutOchiq(false)}
            style={{ marginTop: "16px", width: "100%", backgroundColor: "#22c55e", color: "#0f172a", fontWeight: "bold" }}
          >
            DAVOM ETTIRISH 🎉
          </Button>
        </Box>
      </Dialog>
    </div>
  );
}   