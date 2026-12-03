import React, { useState } from 'react'
import nissan_img from "../../assets/nissan_img.jpg"
import { Box, Button, Dialog, Stack, TextField, Typography } from "@mui/material"

export default function Contact() {
  const [ism, setIsm] = useState("")
  const [telefon, setTelefon] = useState("")
  const [xabar, setXabar] = useState("")
  const [yuborildi, setYuborildi] = useState(false)

  const chiroqlar = [
    "#ef4444", "#22c55e", "#3b82f6", "#f59e0b",
    "#ec4899", "#06b6d4", "#ef4444", "#22c55e",
    "#3b82f6", "#f59e0b", "#ec4899", "#06b6d4"
  ]

  const qorlar = [
    { left: "7%", delay: "0.2s", size: "16px", duration: "7.8s" },
    { left: "19%", delay: "1.6s", size: "21px", duration: "9.1s" },
    { left: "31%", delay: "0.9s", size: "15px", duration: "8.2s" },
    { left: "44%", delay: "2.1s", size: "22px", duration: "9.5s" },
    { left: "57%", delay: "1.2s", size: "18px", duration: "7.9s" },
    { left: "69%", delay: "2.6s", size: "20px", duration: "8.8s" },
    { left: "82%", delay: "0.6s", size: "17px", duration: "8.5s" },
    { left: "93%", delay: "1.9s", size: "15px", duration: "7.5s" }
  ]

  function yuborish(e) {
    e.preventDefault()
    setYuborildi(true)
  }

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "20px 16px 48px",
        backgroundColor: "#f8fafc",
        maxWidth: "100%",
        boxSizing: "border-box"
      }}
    >
      <style>
        {`
          @keyframes qorYogishContact {
            0% {
              transform: translateY(-25px) rotate(0deg);
              opacity: 0.95;
            }
            100% {
              transform: translateY(105vh) rotate(180deg);
              opacity: 0.2;
            }
          }

          @keyframes chiroqMiltillashContact {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.25);
              opacity: 0.55;
            }
          }
        `}
      </style>

      {/* QOR YOG‘ISHI */}
      {qorlar.map((qor, index) => (
        <span
          key={index}
          style={{
            position: "fixed",
            top: "-25px",
            left: qor.left,
            fontSize: qor.size,
            color: "#38bdf8",
            pointerEvents: "none",
            zIndex: 1,
            animation: `qorYogishContact ${qor.duration} linear infinite`,
            animationDelay: qor.delay
          }}
        >
          ❄
        </span>
      ))}

      {/* BAYRAMONA CONTACT BANNERI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "960px",
          margin: "0 auto 24px",
          padding: "22px 18px",
          borderRadius: "16px",
          backgroundColor: "#ffffff",
          border: "3px solid #dc2626",
          boxShadow: "0 8px 24px rgba(220, 38, 38, 0.12)",
          textAlign: "center",
          boxSizing: "border-box"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "14px"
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
                animation: `chiroqMiltillashContact 1.4s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`
              }}
            />
          ))}
        </div>

        <h1 style={{ margin: 0, fontSize: "24px", color: "#dc2626" }}>
          🎁 ALOQA VA YANGI YIL TABRIGI! 🎄
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#15803d", fontWeight: "600" }}>
          ❄️ Bizga yozing yoki bayramona murojaat qoldiring! ✨
        </p>
      </div>

      {/* ASOSIY KONTEYNER */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "960px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center"
        }}
      >
        {/* CHAP KARTA: RASM VA MA'LUMOT */}
        <div
          style={{
            backgroundColor: "#ffffff",
            width: "360px",
            maxWidth: "100%",
            padding: "18px",
            borderRadius: "14px",
            border: "2px solid #e2e8f0",
            boxShadow: "0 4px 14px rgba(0,0,0,0.07)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "10px"
          }}
        >
          <img
            src={nissan_img}
            alt="Bayramona aloqa mashinasi"
            style={{
              width: "100%",
              height: "170px",
              objectFit: "cover",
              borderRadius: "10px",
              display: "block"
            }}
          />
          <h3 style={{ margin: "4px 0 0", color: "#0f172a" }}>🎄 Bayram aloqa markazi</h3>
          <p style={{ margin: 0, fontSize: "13px", color: "#475569" }}>
            <strong>Telefon:</strong> +998 90 000 00 00
          </p>
          <p style={{ margin: 0, fontSize: "13px", color: "#475569" }}>
            <strong>Ish vaqti:</strong> Bayram kunlari ham faol ✨
          </p>
          <p style={{ margin: 0, fontSize: "13px", color: "#15803d", fontWeight: "600" }}>
            🎁 Yangi yilingiz quvonch va barakaga to‘la bo‘lsin!
          </p>
        </div>

        {/* O‘NG KARTA: FORMA */}
        <form
          onSubmit={yuborish}
          style={{
            backgroundColor: "#ffffff",
            width: "420px",
            maxWidth: "100%",
            padding: "18px",
            borderRadius: "14px",
            border: "2px solid #e2e8f0",
            boxShadow: "0 4px 14px rgba(0,0,0,0.07)",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: "14px"
          }}
        >
          <h3 style={{ margin: 0, color: "#dc2626" }}>🎉 Xabar yoki tabrik yuborish</h3>

          <TextField
            label="Ismingiz"
            value={ism}
            onChange={(e) => setIsm(e.target.value)}
            fullWidth
            required
          />

          <TextField
            label="Telefon raqamingiz"
            value={telefon}
            onChange={(e) => setTelefon(e.target.value)}
            fullWidth
            required
          />

          <TextField
            label="Xabaringiz yoki Yangi yil tilagi"
            value={xabar}
            onChange={(e) => setXabar(e.target.value)}
            multiline
            rows={3}
            fullWidth
            required
          />

          <Button
            type="submit"
            variant="contained"
            style={{
              backgroundColor: "#dc2626",
              fontWeight: "bold",
              padding: "10px"
            }}
          >
            BAYRAMONA YUBORISH 🎁
          </Button>
        </form>
      </div>

      {/* TASDIQLASH MODALI */}
      <Dialog open={yuborildi} onClose={() => setYuborildi(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#ffffff", color: "#0f172a", border: "2px solid #16a34a" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "12px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#15803d" }}>
              🎄 Tabrik qabul qilindi!
            </Typography>
            <Button
              onClick={() => setYuborildi(false)}
              sx={{ p: "6px 12px", backgroundColor: "#ef4444", color: "#ffffff" }}
            >
              CHIQISH
            </Button>
          </Stack>
          <p style={{ margin: 0, color: "#334155", lineHeight: "1.6" }}>
            Rahmat, <strong>{ism || "do‘stim"}</strong>! Yangi yil kayfiyatingiz doim baland bo‘lsin! 🎆🎁
          </p>
        </Box>
      </Dialog>
    </div>
  )
}