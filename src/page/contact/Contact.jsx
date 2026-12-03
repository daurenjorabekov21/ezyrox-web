import React, { useState } from "react";
import nissan_img from "../../assets/nissan_img.jpg";
import { Box, Button, Dialog, Stack, TextField, Typography } from "@mui/material";

export default function Contact() {
  const [ism, setIsm] = useState("");
  const [telefon, setTelefon] = useState("");
  const [xabar, setXabar] = useState("");
  const [yuborildi, setYuborildi] = useState(false);

  const chiroqlar = [
    "#ff2a5f", "#00e676", "#00b0ff", "#ffea00",
    "#ff4081", "#18ffff", "#ff2a5f", "#00e676",
    "#00b0ff", "#ffea00", "#ff4081", "#18ffff"
  ];

  const belgilar = ["❄", "🎄", "🎁", "✨", "🎆", "❄️", "🎉"];

  const tushadiganlar = Array.from({ length: 48 }, (_, index) => {
    const left = (index * 2.05) % 98.5;
    const delay = ((index * 0.34) % 5).toFixed(2);
    const duration = (3.7 + (index % 5) * 0.8).toFixed(1);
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

  function yuborish(e) {
    e.preventDefault();
    setYuborildi(true);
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
          @keyframes contactYogish {
            0% {
              transform: translateY(-30px) rotate(0deg);
              opacity: 0.95;
            }
            50% {
              transform: translateY(50vh) translateX(-18px) rotate(180deg);
            }
            100% {
              transform: translateY(108vh) translateX(12px) rotate(360deg);
              opacity: 0.2;
            }
          }

          @keyframes contactChiroq {
            0%, 100% {
              transform: scale(1) translateY(0px);
              opacity: 1;
            }
            50% {
              transform: scale(1.35) translateY(-3px);
              opacity: 0.5;
            }
          }

          @keyframes contactSuzish {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-8px);
            }
          }

          @keyframes contactTebranish {
            0%, 100% {
              transform: rotate(0deg);
            }
            25% {
              transform: rotate(-2deg);
            }
            75% {
              transform: rotate(2deg);
            }
          }

          .contact-blok {
            transition: transform 0.3s ease, border-color 0.3s ease;
            animation: contactSuzish 4.5s ease-in-out infinite;
          }

          .contact-blok:hover {
            transform: translateY(-8px) scale(1.02);
            border-color: #facc15 !important;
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
            animation: `contactYogish ${item.duration} linear infinite`,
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
          margin: "0 auto 28px",
          padding: "32px 24px",
          borderRadius: "22px",
          background: "linear-gradient(135deg, #1e293b 0%, #312e81 100%)",
          border: "2px solid #ef4444",
          textAlign: "center",
          animation: "contactSuzish 5s ease-in-out infinite"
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
                animation: `contactChiroq 1.2s ease-in-out infinite`,
                animationDelay: `${i * 0.12}s`
              }}
            />
          ))}
        </div>

        <h1 style={{ margin: 0, fontSize: "32px", color: "#facc15", animation: "contactTebranish 3s ease-in-out infinite" }}>
          🎁 ALOQA VA YANGI YIL TABRIGI! 🎄
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: "16px", color: "#4ade80", fontWeight: "bold" }}>
          ❄️ Bizga yozing yoki bayramona murojaat qoldiring! ✨
        </p>
      </div>

      {/* KONTEYNER */}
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
        <div
          className="contact-blok"
          style={{
            backgroundColor: "#1e293b",
            width: "400px",
            maxWidth: "100%",
            padding: "22px",
            borderRadius: "18px",
            border: "2px solid #334155",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "12px"
          }}
        >
          <img
            src={nissan_img}
            alt="Bayramona aloqa mashinasi"
            style={{
              width: "100%",
              height: "200px",
              objectFit: "cover",
              borderRadius: "12px",
              display: "block"
            }}
          />
          <h3 style={{ margin: "4px 0 0", color: "#facc15", fontSize: "20px" }}>🎄 Bayram aloqa markazi</h3>
          <p style={{ margin: 0, fontSize: "14px", color: "#e2e8f0" }}>
            <strong>Telefon:</strong> +998 90 000 00 00
          </p>
          <p style={{ margin: 0, fontSize: "14px", color: "#e2e8f0" }}>
            <strong>Ish vaqti:</strong> Bayram kunlari ham faol ✨
          </p>
          <p style={{ margin: 0, fontSize: "14px", color: "#4ade80", fontWeight: "bold" }}>
            🎁 Yangi yilingiz quvonch va barakaga to‘la bo‘lsin!
          </p>
        </div>

        <form
          onSubmit={yuborish}
          className="contact-blok"
          style={{
            backgroundColor: "#1e293b",
            width: "460px",
            maxWidth: "100%",
            padding: "22px",
            borderRadius: "18px",
            border: "2px solid #334155",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            animationDelay: "0.4s"
          }}
        >
          <h3 style={{ margin: 0, color: "#facc15", fontSize: "20px" }}>🎉 Xabar yoki tabrik yuborish</h3>

          <TextField
            label="Ismingiz"
            value={ism}
            onChange={(e) => setIsm(e.target.value)}
            fullWidth
            required
            sx={{ input: { color: "#fff" }, label: { color: "#cbd5e1" }, "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#64748b" } } }}
          />

          <TextField
            label="Telefon raqamingiz"
            value={telefon}
            onChange={(e) => setTelefon(e.target.value)}
            fullWidth
            required
            sx={{ input: { color: "#fff" }, label: { color: "#cbd5e1" }, "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#64748b" } } }}
          />

          <TextField
            label="Xabaringiz yoki Yangi yil tilagi"
            value={xabar}
            onChange={(e) => setXabar(e.target.value)}
            multiline
            rows={3}
            fullWidth
            required
            sx={{ textarea: { color: "#fff" }, label: { color: "#cbd5e1" }, "& .MuiOutlinedInput-root": { "& fieldset": { borderColor: "#64748b" } } }}
          />

          <Button
            type="submit"
            variant="contained"
            style={{
              background: "linear-gradient(90deg, #ef4444, #ec4899)",
              fontWeight: "bold",
              padding: "11px"
            }}
          >
            BAYRAMONA YUBORISH 🎁
          </Button>
        </form>
      </div>

      {/* TASDIQLASH MODALI */}
      <Dialog open={yuborildi} onClose={() => setYuborildi(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "22px", backgroundColor: "#1e293b", color: "#ffffff", border: "2px solid #facc15", textAlign: "center" }}>
          <div style={{ fontSize: "28px", marginBottom: "8px" }}>🎆🎄🎁✨</div>
          <Typography variant="h6" style={{ fontWeight: "bold", color: "#4ade80", marginBottom: "8px" }}>
            Tabrik qabul qilindi!
          </Typography>
          <p style={{ margin: 0, color: "#e2e8f0", lineHeight: "1.6" }}>
            Rahmat, <strong>{ism || "do‘stim"}</strong>! Yangi yil kayfiyatingiz doim baland bo‘lsin! 🎉
          </p>
          <Button
            variant="contained"
            onClick={() => setYuborildi(false)}
            style={{ marginTop: "16px", width: "100%", backgroundColor: "#22c55e", color: "#0f172a", fontWeight: "bold" }}
          >
            YOPISH
          </Button>
        </Box>
      </Dialog>
    </div>
  );
}