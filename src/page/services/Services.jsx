import React, { useState } from 'react'
import bugatti_img from "../../assets/bugatti_img.jpg"
import gelik_img from "../../assets/gelik_img.jpg"
import nissan_img from "../../assets/nissan_img.jpg"
import mesressades_img from "../../assets/mesressades_img.jpg"
import { Box, Button, Dialog, Stack, Typography } from "@mui/material"

export default function Services() {
  const [ochiq, setOchiq] = useState(false)
  const [tanlangan, setTanlangan] = useState(null)

  const chiroqlar = [
    "#ef4444", "#22c55e", "#3b82f6", "#f59e0b",
    "#ec4899", "#06b6d4", "#ef4444", "#22c55e",
    "#3b82f6", "#f59e0b", "#ec4899", "#06b6d4"
  ]

  const qorlar = [
    { left: "5%", delay: "0.1s", size: "16px", duration: "7.6s" },
    { left: "16%", delay: "1.3s", size: "21px", duration: "9.0s" },
    { left: "28%", delay: "0.8s", size: "15px", duration: "8.2s" },
    { left: "40%", delay: "2.0s", size: "22px", duration: "9.4s" },
    { left: "52%", delay: "1.1s", size: "18px", duration: "7.9s" },
    { left: "64%", delay: "2.5s", size: "20px", duration: "8.7s" },
    { left: "76%", delay: "0.6s", size: "17px", duration: "8.4s" },
    { left: "88%", delay: "1.7s", size: "22px", duration: "9.2s" }
  ]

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
  ]

  function modalOch(xizmat) {
    setTanlangan(xizmat)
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
          @keyframes qorYogishServices {
            0% {
              transform: translateY(-25px) rotate(0deg);
              opacity: 0.95;
            }
            100% {
              transform: translateY(105vh) rotate(180deg);
              opacity: 0.2;
            }
          }

          @keyframes chiroqMiltillashServices {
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
            animation: `qorYogishServices ${qor.duration} linear infinite`,
            animationDelay: qor.delay
          }}
        >
          ❄
        </span>
      ))}

      {/* KATTA BAYRAMONA SERVICES BANNERI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "960px",
          margin: "0 auto 24px",
          padding: "22px 18px",
          borderRadius: "16px",
          backgroundColor: "#ffffff",
          border: "3px solid #2563eb",
          boxShadow: "0 8px 24px rgba(37, 99, 235, 0.12)",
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
                animation: `chiroqMiltillashServices 1.4s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`
              }}
            />
          ))}
        </div>

        <h1 style={{ margin: 0, fontSize: "24px", color: "#dc2626" }}>
          🎁 XIZMATLAR — YANGI YIL BAYRAMI! 🎄
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: "14px", color: "#15803d", fontWeight: "600" }}>
          ❄️ Bayram shukuhida eng qulay va tezkor xizmatlar! ✨
        </p>
      </div>

      {/* BAYRAMONA XIZMATLAR KARTALARI */}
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
        {xizmatlar.map((item) => (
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
              alt={item.nomi}
              style={{
                width: "100%",
                height: "160px",
                objectFit: "cover",
                borderRadius: "10px",
                display: "block"
              }}
            />

            <h3 style={{ margin: "4px 0 0", fontSize: "16px", color: "#0f172a" }}>
              🎄 {item.nomi}
            </h3>

            <p style={{ margin: 0, fontSize: "13px", color: "#475569", lineHeight: "1.5" }}>
              {item.tavsif}
            </p>

            <div style={{ fontSize: "13px", fontWeight: "bold", color: "#dc2626" }}>
              {item.narx}
            </div>

            <Button
              variant="contained"
              onClick={() => modalOch(item)}
              style={{
                marginTop: "6px",
                width: "100%",
                backgroundColor: "#dc2626",
                fontWeight: "bold"
              }}
            >
              TANLASH 🎉
            </Button>
          </div>
        ))}
      </div>

      {/* MODAL OYNA */}
      <Dialog open={ochiq} onClose={() => setOchiq(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#ffffff", color: "#0f172a", border: "2px solid #dc2626" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "14px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#dc2626" }}>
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
            <Box style={{ color: "#334155", lineHeight: "1.6" }}>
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
              <div style={{ marginTop: "8px", fontWeight: "bold", color: "#15803d" }}>
                {tanlangan.narx}
              </div>
              <Button
                variant="contained"
                style={{
                  marginTop: "16px",
                  width: "100%",
                  backgroundColor: "#16a34a",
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
  )
}