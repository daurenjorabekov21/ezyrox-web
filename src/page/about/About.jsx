import React, { useState } from "react";
import img from "../../assets/img.jpg";
import gelik_img from "../../assets/gelik_img.jpg";
import bugatti_img from "../../assets/bugatti_img.jpg";
import { Box, Button, Dialog, Stack, Typography } from "@mui/material";

export default function About() {
  const [ochiq, setOchiq] = useState(false);
  const [tanlangan, setTanlangan] = useState(null);

  const chiroqlar = [
    "#ff2a5f", "#00e676", "#00b0ff", "#ffea00",
    "#ff4081", "#18ffff", "#ff2a5f", "#00e676",
    "#00b0ff", "#ffea00", "#ff4081", "#18ffff"
  ];

  const belgilar = ["❄", "🎄", "🎁", "✨", "🎆", "❄️", "⭐"];

  const tushadiganlar = Array.from({ length: 48 }, (_, index) => {
    const left = (index * 2.05) % 98.5;
    const delay = ((index * 0.32) % 5).toFixed(2);
    const duration = (3.8 + (index % 5) * 0.8).toFixed(1);
    const size = 14 + (index % 4) * 3;
    const belgi = belgilar[index % belgilar.length];
    const rang = belgi === "❄" || belgi === "❄️" ? "#38bdf8" : "#facc15";

    return {
      id: index,
      left: `${left}%`,
      delay: `${delay}s`,
      duration: `${duration}s`,
      size: `${size}px`,
      belgi,
      rang
    };
  });

  const bolimlar = [
    {
      id: 1,
      sarlavha: "BAYRAMONA AVTO TANLOV",
      qisqa: "🎄 Yangi yilga eng kuchli mashinalar",
      matn: "Bayram kunlari tezlik, qulaylik va zamonaviy ko‘rinishni yaxshi ko‘radiganlar uchun sara mashinalar jamlandi.",
      rasm: bugatti_img
    },
    {
      id: 2,
      sarlavha: "QISHKI ISHONCH VA KUCH",
      qisqa: "❄️ Har qanday ob-havoga tayyor",
      matn: "Qishki kayfiyat va bayram sayohatlari uchun mustahkam, chiroyli va yuqori darajadagi mashinalar.",
      rasm: gelik_img
    },
    {
      id: 3,
      sarlavha: "YANGI YIL KAYFIYATI",
      qisqa: "🎁 Orzular sari yangi qadam",
      matn: "Yangi yilda har bir foydalanuvchiga ajoyib kayfiyat, omad va yangi imkoniyatlar tilaymiz!",
      rasm: img
    }
  ];

  function modalOch(item) {
    setTanlangan(item);
    setOchiq(true);
  }

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        width: "100%",
        minHeight: "100vh",
        padding: "32px 24px 80px",
        background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 45%, #0f172a 100%)",
        color: "#ffffff",
        maxWidth: "100%",
        boxSizing: "border-box"
      }}
    >
      <style>
        {`
          @keyframes aboutYogish {
            0% {
              transform: translateY(-30px) rotate(0deg);
              opacity: 0.95;
            }
            50% {
              transform: translateY(50vh) translateX(18px) rotate(180deg);
            }
            100% {
              transform: translateY(108vh) translateX(-12px) rotate(360deg);
              opacity: 0.2;
            }
          }

          @keyframes aboutChiroq {
            0%, 100% {
              transform: scale(1) translateY(0px);
              opacity: 1;
            }
            50% {
              transform: scale(1.35) translateY(-3px);
              opacity: 0.5;
            }
          }

          @keyframes aboutSuzish {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          @keyframes aboutAylanish {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @keyframes aboutYuguruvchi {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }

          .about-karta {
            transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
            animation: aboutSuzish 4.2s ease-in-out infinite;
          }

          .about-karta:hover {
            transform: translateY(-10px) scale(1.03);
            border-color: #facc15 !important;
            box-shadow: 0 16px 32px rgba(250, 204, 21, 0.24);
          }

          .about-rasm {
            transition: transform 0.35s ease;
          }

          .about-karta:hover .about-rasm {
            transform: scale(1.08);
          }
        `}
      </style>

      {/* TUSHADIGAN ZARRALAR */}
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
            animation: `aboutYogish ${item.duration} linear infinite`,
            animationDelay: item.delay
          }}
        >
          {item.belgi}
        </span>
      ))}

      {/* BANNER */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 24px",
          padding: "32px 24px",
          borderRadius: "22px",
          background: "linear-gradient(135deg, #1e293b 0%, #312e81 100%)",
          border: "2px solid #22c55e",
          textAlign: "center",
          animation: "aboutSuzish 5s ease-in-out infinite"
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px", marginBottom: "16px" }}>
          {chiroqlar.map((rang, i) => (
            <span
              key={i}
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: rang,
                display: "inline-block",
                animation: `aboutChiroq 1.2s ease-in-out infinite`,
                animationDelay: `${i * 0.12}s`
              }}
            />
          ))}
        </div>

        <h1 style={{ margin: 0, fontSize: "32px", color: "#facc15" }}>
          <span style={{ display: "inline-block", animation: "aboutAylanish 6s linear infinite" }}>❄</span>{" "}
          BIZ HAQIMIZDA — YANGI YIL BAYRAMI!{" "}
          <span style={{ display: "inline-block", animation: "aboutAylanish 6s linear infinite" }}>🎄</span>
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: "16px", color: "#4ade80", fontWeight: "bold" }}>
          ✨ Bayram shukuhida yaratilgan maxsus mashinalar sahifasi 🎁
        </p>
      </div>

      {/* YUGURUVCHI SATR */}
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
            animation: "aboutYuguruvchi 14s linear infinite"
          }}
        >
          🎄 BIZ HAQIMIZDA • ❄️ QISHKI KAYFIYAT • 🎁 BAYRAM AKSIYALARI • ✨ YANGI YIL MUBORAK •
        </div>
      </div>

      {/* KARTALAR */}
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
        {bolimlar.map((item, idx) => (
          <div
            key={item.id}
            className="about-karta"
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
            <div style={{ overflow: "hidden", borderRadius: "12px" }}>
              <img
                src={item.rasm}
                alt={item.sarlavha}
                className="about-rasm"
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  display: "block"
                }}
              />
            </div>

            <h3 style={{ margin: "4px 0 0", fontSize: "19px", color: "#ffffff" }}>
              🎄 {item.sarlavha}
            </h3>

            <p style={{ margin: 0, fontSize: "14px", color: "#facc15", fontWeight: "bold" }}>
              {item.qisqa}
            </p>

            <p style={{ margin: 0, fontSize: "14px", color: "#cbd5e1", lineHeight: "1.5" }}>
              {item.matn}
            </p>

            <Button
              variant="contained"
              onClick={() => modalOch(item)}
              style={{
                marginTop: "6px",
                width: "100%",
                padding: "10px",
                background: "linear-gradient(90deg, #16a34a, #22c55e)",
                color: "#0f172a",
                fontWeight: "bold"
              }}
            >
              BATAFSIL 🎁
            </Button>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <Dialog open={ochiq} onClose={() => setOchiq(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#1e293b", color: "#ffffff", border: "2px solid #facc15" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "14px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#facc15" }}>
              {tanlangan ? `🎄 ${tanlangan.sarlavha}` : "BAYRAM"}
            </Typography>
            <Button
              onClick={() => setOchiq(false)}
              sx={{ p: "6px 12px", backgroundColor: "#ef4444", color: "#ffffff" }}
            >
              CHIQISH
            </Button>
          </Stack>

          {tanlangan && (
            <Box style={{ color: "#e2e8f0", lineHeight: "1.6" }}>
              <img
                src={tanlangan.rasm}
                alt={tanlangan.sarlavha}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  marginBottom: "12px",
                  display: "block"
                }}
              />
              <div>{tanlangan.matn}</div>
            </Box>
          )}
        </Box>
      </Dialog>
    </div>
  );
}