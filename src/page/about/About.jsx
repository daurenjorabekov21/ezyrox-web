import React, { useState } from 'react'
import img from "../../assets/img.jpg"
import gelik_img from "../../assets/gelik_img.jpg"
import bugatti_img from "../../assets/bugatti_img.jpg"
import { Box, Button, Dialog, Stack, Typography } from "@mui/material"

export default function About() {
  const [ochiq, setOchiq] = useState(false)
  const [tanlangan, setTanlangan] = useState(null)

  const chiroqlar = [
    "#ef4444", "#22c55e", "#3b82f6", "#f59e0b",
    "#ec4899", "#06b6d4", "#ef4444", "#22c55e",
    "#3b82f6", "#f59e0b", "#ec4899", "#06b6d4"
  ]

  const qorlar = [
    { left: "6%", delay: "0s", size: "16px", duration: "7.5s" },
    { left: "15%", delay: "1.4s", size: "21px", duration: "9.2s" },
    { left: "26%", delay: "0.7s", size: "15px", duration: "8.1s" },
    { left: "37%", delay: "2.2s", size: "22px", duration: "9.6s" },
    { left: "48%", delay: "1.1s", size: "18px", duration: "7.8s" },
    { left: "59%", delay: "2.7s", size: "20px", duration: "8.9s" },
    { left: "70%", delay: "0.5s", size: "16px", duration: "8.4s" },
    { left: "81%", delay: "1.8s", size: "23px", duration: "9.4s" },
    { left: "92%", delay: "2.5s", size: "15px", duration: "7.6s" }
  ]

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
  ]

  function modalOch(item) {
    setTanlangan(item)
    setOchiq(true)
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
          @keyframes qorYogishAbout {
            0% {
              transform: translateY(-25px) rotate(0deg);
              opacity: 0.95;
            }
            100% {
              transform: translateY(105vh) rotate(180deg);
              opacity: 0.2;
            }
          }

          @keyframes chiroqMiltillashAbout {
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
            animation: `qorYogishAbout ${qor.duration} linear infinite`,
            animationDelay: qor.delay
          }}
        >
          ❄
        </span>
      ))}

      {/* KATTA BAYRAMONA ABOUT BANNERI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "960px",
          margin: "0 auto 24px",
          padding: "22px 18px",
          borderRadius: "16px",
          backgroundColor: "#ffffff",
          border: "3px solid #16a34a",
          boxShadow: "0 8px 24px rgba(22, 163, 74, 0.12)",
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
                animation: `chiroqMiltillashAbout 1.4s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`
              }}
            />
          ))}
        </div>

        <h1 style={{ margin: 0, fontSize: "24px", color: "#dc2626" }}>
          🎄 BIZ HAQIMIZDA — YANGI YIL BAYRAMI! 🎆
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#15803d", fontWeight: "600" }}>
          ✨ Bayram shukuhida yaratilgan maxsus mashinalar sahifasi 🎁
        </p>
      </div>

      {/* 3 TA BAYRAMONA KARTA */}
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
        {bolimlar.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: "#ffffff",
              width: "290px",
              maxWidth: "100%",
              padding: "16px",
              borderRadius: "14px",
              border: "2px solid #e2e8f0",
              boxShadow: "0 4px 14px rgba(0,0,0,0.07)",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "10px"
            }}
          >
            <img
              src={item.rasm}
              alt={item.sarlavha}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "10px",
                display: "block"
              }}
            />

            <h3 style={{ margin: "4px 0 0", fontSize: "16px", color: "#0f172a" }}>
              🎄 {item.sarlavha}
            </h3>

            <p style={{ margin: 0, fontSize: "13px", color: "#dc2626", fontWeight: "600" }}>
              {item.qisqa}
            </p>

            <p style={{ margin: 0, fontSize: "13px", color: "#475569", lineHeight: "1.5" }}>
              {item.matn}
            </p>

            <Button
              variant="contained"
              onClick={() => modalOch(item)}
              style={{
                marginTop: "6px",
                width: "100%",
                backgroundColor: "#16a34a",
                fontWeight: "bold"
              }}
            >
              BATAFSIL 🎁
            </Button>
          </div>
        ))}
      </div>

      {/* MODAL OYNA */}
      <Dialog open={ochiq} onClose={() => setOchiq(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#ffffff", color: "#0f172a", border: "2px solid #16a34a" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "14px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#15803d" }}>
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
            <Box style={{ color: "#334155", lineHeight: "1.6" }}>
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
  )
}