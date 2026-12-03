import React, { useState } from "react";
import bugatti_img from "../../assets/bugatti_img.jpg";
import gelik_img from "../../assets/gelik_img.jpg";
import nissan_img from "../../assets/nissan_img.jpg";
import mesressades_img from "../../assets/mesressades_img.jpg";
import { Box, Button, Dialog, Stack, Typography } from "@mui/material";

export default function Services() {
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
    const delay = ((index * 0.33) % 5).toFixed(2);
    const duration = (3.6 + (index % 5) * 0.8).toFixed(1);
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

  const xizmatlar = [
    {
      id: 1,
      nomi: "BAYRAMONA YETKAZIB BERISH",
      tavsif: "🎄 Tanlangan mashinani bayramona bezak bilan manzilga yetkazish.",
      narx: "Maxsus bayram taklifi",
      rasm: bugatti_img
    },
    {
      id: 2,
      nomi: "QISHKI TEXNIK KO‘RIK",
      tavsif: "❄️ Qish va bayram safarlariga to‘liq tayyorlash va tekshiruv.",
      narx: "Bayramona paket",
      rasm: gelik_img
    },
    {
      id: 3,
      nomi: "SOVG‘A QILISH XIZMATI",
      tavsif: "🎁 Yaqinlaringiz uchun bayramona tabrik va maxsus rasmiylashtirish.",
      narx: "Bayramona sovg‘a",
      rasm: nissan_img
    },
    {
      id: 4,
      nomi: "VIP BAYRAM SAYRI",
      tavsif: "✨ Bayram oqshomlarida qulay va yuqori darajadagi xizmat.",
      narx: "Yangi yil aksiyasi",
      rasm: mesressades_img
    }
  ];

  function modalOch(xizmat) {
    setTanlangan(xizmat);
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
          @keyframes servicesYogish {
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

          @keyframes servicesChiroq {
            0%, 100% {
              transform: scale(1) translateY(0px);
              opacity: 1;
            }
            50% {
              transform: scale(1.35) translateY(-3px);
              opacity: 0.5;
            }
          }

          @keyframes servicesSuzish {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          @keyframes servicesYuguruvchi {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }

          .services-karta {
            transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
            animation: servicesSuzish 4s ease-in-out infinite;
          }

          .services-karta:hover {
            transform: translateY(-10px) scale(1.03) rotate(1deg);
            border-color: #facc15 !important;
            box-shadow: 0 16px 32px rgba(250, 204, 21, 0.24);
          }

          .services-rasm {
            transition: transform 0.35s ease;
          }

          .services-karta:hover .services-rasm {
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
            animation: `servicesYogish ${item.duration} linear infinite`,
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
          border: "2px solid #3b82f6",
          textAlign: "center",
          animation: "servicesSuzish 5s ease-in-out infinite"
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
                animation: `servicesChiroq 1.2s ease-in-out infinite`,
                animationDelay: `${i * 0.12}s`
              }}
            />
          ))}
        </div>

        <h1 style={{ margin: 0, fontSize: "32px", color: "#facc15" }}>
          🎁 XIZMATLAR — YANGI YIL BAYRAMI! 🎄
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: "16px", color: "#4ade80", fontWeight: "bold" }}>
          ❄️ Bayram shukuhida eng qulay va tezkor xizmatlar! ✨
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
            animation: "servicesYuguruvchi 14s linear infinite"
          }}
        >
          🎁 BAYRAM XIZMATLARI • 🚗 YETKAZIB BERISH • 🛠️ QISHKI KO‘RIK • ✨ VIP BAYRAM SAYRI •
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
        {xizmatlar.map((item, idx) => (
          <div
            key={item.id}
            className="services-karta"
            style={{
              backgroundColor: "#1e293b",
              width: "320px",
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
                alt={item.nomi}
                className="services-rasm"
                style={{
                  width: "100%",
                  height: "190px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  display: "block"
                }}
              />
            </div>

            <h3 style={{ margin: "4px 0 0", fontSize: "18px", color: "#ffffff" }}>
              🎄 {item.nomi}
            </h3>

            <p style={{ margin: 0, fontSize: "14px", color: "#cbd5e1", lineHeight: "1.5" }}>
              {item.tavsif}
            </p>

            <div style={{ fontSize: "14px", fontWeight: "bold", color: "#facc15" }}>
              {item.narx}
            </div>

            <Button
              variant="contained"
              onClick={() => modalOch(item)}
              style={{
                marginTop: "6px",
                width: "100%",
                padding: "10px",
                background: "linear-gradient(90deg, #ef4444, #ec4899)",
                fontWeight: "bold"
              }}
            >
              TANLASH 🎉
            </Button>
          </div>
        ))}
      </div>

      {/* MODAL */}
      <Dialog open={ochiq} onClose={() => setOchiq(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#1e293b", color: "#ffffff", border: "2px solid #facc15" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "14px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#facc15" }}>
              {tanlangan ? `🎄 ${tanlangan.nomi}` : "BAYRAM XIZMATI"}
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
              <div>{tanlangan.tavsif}</div>
              <div style={{ marginTop: "8px", fontWeight: "bold", color: "#4ade80" }}>
                {tanlangan.narx}
              </div>
              <Button
                variant="contained"
                onClick={() => setOchiq(false)}
                style={{
                  marginTop: "16px",
                  width: "100%",
                  backgroundColor: "#22c55e",
                  color: "#0f172a",
                  fontWeight: "bold"
                }}
              >
                BAYRAMGA BUYURTMA BERISH 🎁
              </Button>
            </Box>
          )}
        </Box>
      </Dialog>
    </div>
  );
}