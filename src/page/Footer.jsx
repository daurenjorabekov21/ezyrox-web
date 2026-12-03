import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Box, Button, Dialog, Stack, Typography } from "@mui/material";

export default function Footer({ onNavigate }) {
  const [tabrikOchiq, setTabrikOchiq] = useState(false);

  const chiroqlar = [
    "#ff2a5f", "#00e676", "#00b0ff", "#ffea00",
    "#ff4081", "#18ffff", "#ff2a5f", "#00e676",
    "#00b0ff", "#ffea00", "#ff4081", "#18ffff",
    "#ff2a5f", "#00e676", "#00b0ff", "#ffea00"
  ];

  const belgilar = ["❄", "🎄", "🎁", "✨", "🎆", "❄️", "🎉", "⭐"];

  const zarralar = Array.from({ length: 48 }, (_, index) => {
    const left = (index * 2.05) % 98.5;
    const delay = ((index * 0.29) % 5).toFixed(2);
    const duration = (3.6 + (index % 5) * 0.75).toFixed(1);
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

  const havolalar = [
    { nomi: "🎄 HOME", yol: "/" },
    { nomi: "❄️ ABOUT", yol: "/about" },
    { nomi: "🎁 CONTACT", yol: "/contact" },
    { nomi: "✨ SERVICES", yol: "/services" }
  ];

  function sahifagaOtish(e, yol) {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(yol);
    }
  }

  return (
    <footer
      style={{
        position: "relative",
        overflow: "hidden",
        width: "100%",
        marginTop: "40px",
        padding: "40px 24px 32px",
        background: "linear-gradient(180deg, #0f172a 0%, #1e1b4b 55%, #090d16 100%)",
        color: "#ffffff",
        borderTop: "3px solid #facc15",
        boxSizing: "border-box"
      }}
    >
      <style>
        {`
          @keyframes footerYogish {
            0% {
              transform: translateY(-25px) rotate(0deg);
              opacity: 0.95;
            }
            50% {
              transform: translateY(50%) translateX(16px) rotate(180deg);
            }
            100% {
              transform: translateY(130px) translateX(-12px) rotate(360deg);
              opacity: 0.2;
            }
          }

          @keyframes footerChiroq {
            0%, 100% {
              transform: scale(1) translateY(0px);
              opacity: 1;
            }
            50% {
              transform: scale(1.35) translateY(-3px);
              opacity: 0.5;
            }
          }

          @keyframes footerSuzish {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-6px);
            }
          }

          @keyframes footerAylanish {
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(360deg);
            }
          }

          @keyframes footerYuguruvchi {
            0% {
              transform: translateX(100%);
            }
            100% {
              transform: translateX(-100%);
            }
          }

          .footer-tugma {
            transition: transform 0.25s ease, box-shadow 0.25s ease;
          }

          .footer-tugma:hover {
            transform: translateY(-4px) scale(1.04);
            box-shadow: 0 10px 20px rgba(250, 204, 21, 0.25);
          }
        `}
      </style>

      {/* BAYRAM ZARRALARI */}
      {zarralar.map((item) => (
        <span
          key={item.id}
          style={{
            position: "absolute",
            top: "-25px",
            left: item.left,
            fontSize: item.size,
            color: item.rang,
            pointerEvents: "none",
            zIndex: 1,
            animation: `footerYogish ${item.duration} linear infinite`,
            animationDelay: item.delay
          }}
        >
          {item.belgi}
        </span>
      ))}

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "24px"
        }}
      >
        {/* YUQORI BAYRAM CHIROQLARI */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px"
          }}
        >
          {chiroqlar.map((rang, i) => (
            <span
              key={i}
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                backgroundColor: rang,
                display: "inline-block",
                animation: `footerChiroq 1.15s ease-in-out infinite`,
                animationDelay: `${i * 0.12}s`
              }}
            />
          ))}
        </div>

        {/* YUGURUVCHI BAYRAM SATRI */}
        <div
          style={{
            padding: "10px 16px",
            borderRadius: "12px",
            backgroundColor: "rgba(30, 41, 59, 0.9)",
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
              animation: "footerYuguruvchi 14s linear infinite"
            }}
          >
            🎄 YANGI YIL BAYRAMI MUBORAK! • 🎁 BAYRAM SOVG‘ALARI • 🚗 ENG SARA MASHINALAR • ✨ YAXSHI KAYFIYAT TILAYMIZ • 🎆
          </div>
        </div>

        {/* ASOSIY FOOTER BLOKI */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
            padding: "24px",
            borderRadius: "20px",
            backgroundColor: "rgba(30, 41, 59, 0.88)",
            border: "2px solid #334155",
            animation: "footerSuzish 4.5s ease-in-out infinite"
          }}
        >
          {/* CHAP TOMON: TABRIK VA LOGO */}
          <div style={{ maxWidth: "460px" }}>
            <div style={{ fontSize: "24px", fontWeight: "bold", color: "#facc15" }}>
              <span style={{ display: "inline-block", animation: "footerAylanish 6s linear infinite" }}>
                ❄
              </span>{" "}
              YANGI YIL SHOU PORTALI{" "}
              <span style={{ display: "inline-block", animation: "footerAylanish 6s linear infinite" }}>
                🎄
              </span>
            </div>
            <p style={{ margin: "8px 0 0", color: "#cbd5e1", fontSize: "14px", lineHeight: "1.6" }}>
              Bayram shukuhi, chiroqlar, qor yog‘ishi, mini-o‘yin va eng sara mashinalar bir joyda.
            </p>
          </div>

          {/* O‘RTA: SAHIFA TUGMALARI */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px"
            }}
          >
            {havolalar.map((item) => (
              <Button
                key={item.nomi}
                component={Link}
                to={item.yol}
                onClick={(e) => sahifagaOtish(e, item.yol)}
                variant="contained"
                className="footer-tugma"
                style={{
                  backgroundColor: "#dc2626",
                  color: "#ffffff",
                  fontWeight: "bold",
                  textDecoration: "none"
                }}
              >
                {item.nomi}
              </Button>
            ))}
          </div>

          {/* O‘NG TOMON: BAYRAM TUGMALARI */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px"
            }}
          >
            <Button
              variant="contained"
              className="footer-tugma"
              onClick={() => setTabrikOchiq(true)}
              style={{
                background: "linear-gradient(90deg, #16a34a, #22c55e)",
                color: "#0f172a",
                fontWeight: "bold"
              }}
            >
              BAYRAM TABRIGI 🎁
            </Button>

            <Button
              variant="outlined"
              className="footer-tugma"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              style={{
                borderColor: "#facc15",
                color: "#facc15",
                fontWeight: "bold"
              }}
            >
              TEPAGACHA ⬆️
            </Button>
          </div>
        </div>

        {/* ENG PASTKI YAKUNIY SATR */}
        <div
          style={{
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "13px",
            paddingTop: "4px"
          }}
        >
          🎄 Yangi yil muborak bo‘lsin! • Barcha sahifalar bayram rejimida ishlamoqda ✨
        </div>
      </div>

      {/* BAYRAM TABRIGI MODALI */}
      <Dialog open={tabrikOchiq} onClose={() => setTabrikOchiq(false)} fullWidth maxWidth="xs">
        <Box
          sx={{
            p: "22px",
            backgroundColor: "#1e293b",
            color: "#ffffff",
            border: "3px solid #facc15",
            textAlign: "center"
          }}
        >
          <div style={{ fontSize: "30px", marginBottom: "10px" }}>🎆🎄🎁✨🎉</div>
          <Stack spacing={1}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#facc15" }}>
              YANGI YIL TABRIGI!
            </Typography>
            <p style={{ margin: 0, color: "#e2e8f0", lineHeight: "1.6" }}>
              Yangi yilda sizga mustahkam sog‘lik, quvonch, omad va yangi zafarlar tilaymiz!
            </p>
          </Stack>
          <Button
            variant="contained"
            onClick={() => setTabrikOchiq(false)}
            style={{
              marginTop: "16px",
              width: "100%",
              backgroundColor: "#22c55e",
              color: "#0f172a",
              fontWeight: "bold"
            }}
          >
            RAHMAT! 🎉
          </Button>
        </Box>
      </Dialog>
    </footer>
  );
}