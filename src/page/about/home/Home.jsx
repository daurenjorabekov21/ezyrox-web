import React, { useState } from 'react'
import img from "../../../assets/img.jpg"
import about_img from "../../../assets/about_img.jpg"
import gelik_img from "../../../assets/gelik_img.jpg"
import bugatti_img from "../../../assets/bugatti_img.jpg"
import nissan_img from "../../../assets/nissan_img.jpg"
import mesressades_img from "../../../assets/mesressades_img.jpg"
import { Box, Button, Dialog, Stack, Typography } from "@mui/material"

export default function Home() {
  const [opendialog, setopendialog] = useState(false)
  const [tanlangan, setTanlangan] = useState(null)
  const [savatSoni, setSavatSoni] = useState(0)
  const [turFilter, setTurFilter] = useState("HAMMASI")
  const [salyutOchiq, setSalyutOchiq] = useState(false)

  const chiroqlar = [
    "#ef4444", "#22c55e", "#3b82f6", "#f59e0b",
    "#ec4899", "#06b6d4", "#ef4444", "#22c55e",
    "#3b82f6", "#f59e0b", "#ec4899", "#06b6d4",
    "#ef4444", "#22c55e", "#3b82f6", "#f59e0b"
  ]

  const belgilar = ["❄", "🎄", "🎁", "✨", "🎆", "❄️"]

  const tushadiganlar = Array.from({ length: 56 }, (_, index) => {
    const left = (index * 1.78) % 98.5
    const delay = ((index * 0.35) % 5).toFixed(2)
    const duration = (4.5 + (index % 6) * 0.9).toFixed(1)
    const size = 14 + (index % 5) * 3
    const belgi = belgilar[index % belgilar.length]
    const rang = belgi === "❄" || belgi === "❄️" ? "#0284c7" : "#dc2626"

    return {
      id: index,
      left: `${left}%`,
      delay: `${delay}s`,
      duration: `${duration}s`,
      size: `${size}px`,
      belgi,
      rang
    }
  })

  const mashinalar = [
    {
      id: 1,
      nomi: "BUGATTI",
      tur: "SPORT",
      tavsif: "🎄 Yangi yil katta bayram superkari — yuqori tezlik va nafislik",
      rasm: bugatti_img,
      narxi: "$2 900 000 atrofida",
      tezlanish: "2.4 soniya",
      dvigatel: "8.0 litrli W16 Quad-Turbo"
    },
    {
      id: 2,
      nomi: "LAMBORGHINI",
      tur: "SPORT",
      tavsif: "🎆 Bayramona kuchli sport avto — keskin dizayn va quvvat",
      rasm: about_img,
      narxi: "$420 000 atrofida",
      tezlanish: "2.9 soniya",
      dvigatel: "6.5 litrli V12"
    },
    {
      id: 3,
      nomi: "GELIK",
      tur: "QISHKI",
      tavsif: "❄️ Qishki bayram qiroli — mustahkam yo‘ltanlamas",
      rasm: gelik_img,
      narxi: "$185 000 atrofida",
      tezlanish: "4.5 soniya",
      dvigatel: "4.0 litrli V8 Biturbo"
    },
    {
      id: 4,
      nomi: "BMW M5",
      tur: "SPORT",
      tavsif: "🎁 Yangi yil maxsus sport sedani — qulaylik va tezlik",
      rasm: img,
      narxi: "$113,000 – $141,000 atrofida",
      tezlanish: "3.3 soniya",
      dvigatel: "4.4 litrli V8 Twin-Turbo"
    },
    {
      id: 5,
      nomi: "NISSAN",
      tur: "QISHKI",
      tavsif: "✨ Bayram kayfiyatidagi tezkor kupe — ishonchli boshqaruv",
      rasm: nissan_img,
      narxi: "$121 000 atrofida",
      tezlanish: "2.8 soniya",
      dvigatel: "3.8 litrli V6 Twin-Turbo"
    },
    {
      id: 6,
      nomi: "MERSEDES",
      tur: "QISHKI",
      tavsif: "🎄 Hashamatli va keng bayram tanlovi — yuqori qulaylik",
      rasm: mesressades_img,
      narxi: "$150 000 atrofida",
      tezlanish: "3.6 soniya",
      dvigatel: "4.0 litrli V8"
    }
  ]

  const korinadiganMashinalar =
    turFilter === "HAMMASI"
      ? mashinalar
      : mashinalar.filter((m) => m.tur === turFilter)

  function modalOchish(moshina) {
    setTanlangan(moshina)
    setopendialog(true)
  }

  function bayramgaQoshish() {
    setSavatSoni(savatSoni + 1)
    setopendialog(false)
  }

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        width: "100%",
        minHeight: "100vh",
        padding: "32px 24px 72px",
        backgroundColor: "#f8fafc",
        maxWidth: "100%",
        boxSizing: "border-box"
      }}
    >
      <style>
        {`
          @keyframes bayramYogish {
            0% {
              transform: translateY(-30px) rotate(0deg);
              opacity: 0.95;
            }
            100% {
              transform: translateY(108vh) rotate(240deg);
              opacity: 0.25;
            }
          }

          @keyframes chiroqMiltillash {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.25);
              opacity: 0.55;
            }
          }

          @keyframes bayramSakrash {
            0%, 100% {
              transform: translateY(0px);
            }
            50% {
              transform: translateY(-5px);
            }
          }
        `}
      </style>

      {/* TEPADAN TUSHADIGAN BAYRAM ZARRALARI */}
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
            animation: `bayramYogish ${item.duration} linear infinite`,
            animationDelay: item.delay
          }}
        >
          {item.belgi}
        </span>
      ))}

      {/* KATTA YANGI YIL BAYRAM BANNERI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 32px",
          padding: "36px 28px",
          borderRadius: "20px",
          backgroundColor: "#ffffff",
          border: "3px solid #ef4444",
          boxShadow: "0 10px 30px rgba(239, 68, 68, 0.12)",
          textAlign: "center",
          boxSizing: "border-box"
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "14px",
            marginBottom: "18px"
          }}
        >
          {chiroqlar.map((rang, i) => (
            <span
              key={i}
              style={{
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                backgroundColor: rang,
                display: "inline-block",
                animation: `chiroqMiltillash 1.4s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`
              }}
            />
          ))}
        </div>

        <div
          style={{
            fontSize: "34px",
            fontWeight: "bold",
            color: "#dc2626",
            animation: "bayramSakrash 2s ease-in-out infinite"
          }}
        >
          🎄 YANGI YIL — KATTA BAYRAM! 🎆🎁
        </div>

        <div
          style={{
            fontSize: "18px",
            fontWeight: "600",
            color: "#15803d",
            marginTop: "10px"
          }}
        >
          ❄️ Bayram shukuhi, ajoyib kayfiyat va super mashinalar! ✨
        </div>

        <div
          style={{
            fontSize: "15px",
            color: "#475569",
            marginTop: "10px"
          }}
        >
          🎁 Bayram aksiyasi faol • Tanlangan mashinalar: <strong>{savatSoni} ta</strong>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "14px",
            marginTop: "20px"
          }}
        >
          <Button
            variant="contained"
            onClick={() => setSalyutOchiq(true)}
            style={{
              backgroundColor: "#dc2626",
              fontWeight: "bold",
              padding: "10px 22px",
              fontSize: "14px"
            }}
          >
            BAYRAM SALYUTI 🎆
          </Button>
        </div>
      </div>

      {/* YUQORI JUDA KATTA BAYRAMONA RASM */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 32px",
          padding: "12px",
          borderRadius: "20px",
          backgroundColor: "#ffffff",
          border: "2px solid #22c55e",
          boxSizing: "border-box"
        }}
      >
        <img
          src={img}
          alt="Yangi yil katta bayram mashina banneri"
          style={{
            width: "100%",
            height: "420px",
            maxWidth: "100%",
            objectFit: "cover",
            borderRadius: "14px",
            display: "block"
          }}
        />
      </div>

      {/* SARALASH TUGMALARI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 28px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "14px"
        }}
      >
        {["HAMMASI", "SPORT", "QISHKI"].map((turNomi) => (
          <Button
            key={turNomi}
            variant={turFilter === turNomi ? "contained" : "outlined"}
            onClick={() => setTurFilter(turNomi)}
            style={{
              fontWeight: "bold",
              padding: "9px 20px",
              borderColor: "#dc2626",
              backgroundColor: turFilter === turNomi ? "#dc2626" : "#ffffff",
              color: turFilter === turNomi ? "#ffffff" : "#dc2626"
            }}
          >
            {turNomi}
          </Button>
        ))}
      </div>

      {/* KATTA MASHINA KARTALARI */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto 40px",
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "center"
        }}
      >
        {korinadiganMashinalar.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: "#ffffff",
              width: "340px",
              maxWidth: "100%",
              padding: "20px",
              borderRadius: "16px",
              border: "2px solid #e2e8f0",
              boxShadow: "0 6px 18px rgba(0,0,0,0.07)",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "12px"
            }}
          >
            <div
              style={{
                fontSize: "12px",
                fontWeight: "bold",
                color: "#dc2626",
                backgroundColor: "#fef2f2",
                padding: "5px 12px",
                borderRadius: "999px",
                alignSelf: "flex-start"
              }}
            >
              🎁 {item.tur} • YANGI YIL TAKLIFI
            </div>

            <img
              src={item.rasm}
              alt={item.nomi}
              style={{
                width: "100%",
                height: "205px",
                objectFit: "cover",
                borderRadius: "12px",
                display: "block"
              }}
            />

            <h3 style={{ margin: "4px 0 0", color: "#0f172a", fontSize: "20px" }}>
              🎄 {item.nomi}
            </h3>

            <p style={{ margin: 0, color: "#475569", fontSize: "14px", lineHeight: "1.5" }}>
              {item.tavsif}
            </p>

            <div style={{ fontSize: "14px", fontWeight: "bold", color: "#15803d" }}>
              {item.narxi}
            </div>

            <Button
              variant="contained"
              onClick={() => modalOchish(item)}
              style={{
                marginTop: "6px",
                width: "100%",
                padding: "10px",
                backgroundColor: "#dc2626",
                fontWeight: "bold"
              }}
            >
              KORISH 🎉
            </Button>
          </div>
        ))}
      </div>

      {/* PASTKI KATTA BAYRAMONA BLOK */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1360px",
          margin: "0 auto",
          padding: "32px 24px",
          borderRadius: "20px",
          backgroundColor: "#ffffff",
          border: "2px solid #e2e8f0",
          boxSizing: "border-box",
          display: "flex",
          flexWrap: "wrap",
          gap: "24px",
          justifyContent: "space-around"
        }}
      >
        <div style={{ width: "360px", maxWidth: "100%" }}>
          <h3 style={{ margin: "0 0 8px", color: "#dc2626", fontSize: "20px" }}>
            🎄 Yangi yil shukuhi
          </h3>
          <p style={{ margin: 0, color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
            Eng kuchli sport va qishki mashinalar bilan bayram kayfiyatini yanada oshiring.
          </p>
        </div>

        <div style={{ width: "360px", maxWidth: "100%" }}>
          <h3 style={{ margin: "0 0 8px", color: "#15803d", fontSize: "20px" }}>
            🎁 Maxsus bayram takliflari
          </h3>
          <p style={{ margin: 0, color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
            Har bir mashinani bosib batafsil ma’lumotini ko‘ring va bayram ro‘yxatiga qo‘shing.
          </p>
        </div>

        <div style={{ width: "360px", maxWidth: "100%" }}>
          <h3 style={{ margin: "0 0 8px", color: "#2563eb", fontSize: "20px" }}>
            ✨ Quvonch va omad
          </h3>
          <p style={{ margin: 0, color: "#475569", fontSize: "14px", lineHeight: "1.6" }}>
            Yangi yil har bir kunga baraka, tezlik va ajoyib taassurotlar olib kelsin!
          </p>
        </div>
      </div>

      {/* MASHINA MODAL OYNASI */}
      <Dialog open={opendialog} onClose={() => setopendialog(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#ffffff", color: "#0f172a", border: "2px solid #dc2626" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "16px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold", color: "#dc2626" }}>
              {tanlangan ? `🎄 ${tanlangan.nomi}` : "BAYRAM MODAL"}
            </Typography>
            <Button
              onClick={() => setopendialog(false)}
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
              <div><strong>Turi:</strong> {tanlangan.tur}</div>
              <div><strong>Narxi:</strong> {tanlangan.narxi}</div>
              <div><strong>0–100 km/soat tezlanish:</strong> {tanlangan.tezlanish}</div>
              <div><strong>Dvigatel:</strong> {tanlangan.dvigatel}</div>

              <Button
                variant="contained"
                onClick={bayramgaQoshish}
                style={{
                  marginTop: "16px",
                  width: "100%",
                  backgroundColor: "#16a34a",
                  fontWeight: "bold"
                }}
              >
                BAYRAMONA SOTIB OLISH 🎁
              </Button>
            </Box>
          )}
        </Box>
      </Dialog>

      {/* BAYRAM SALYUTI MODALI */}
      <Dialog open={salyutOchiq} onClose={() => setSalyutOchiq(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "22px", backgroundColor: "#ffffff", color: "#0f172a", border: "3px solid #16a34a", textAlign: "center" }}>
          <div style={{ fontSize: "28px", marginBottom: "8px" }}>🎆🎄🎁✨❄️</div>
          <Typography variant="h6" style={{ fontWeight: "bold", color: "#dc2626", marginBottom: "8px" }}>
            YANGI YIL BAYRAMI MUBORAK!
          </Typography>
          <p style={{ margin: 0, color: "#334155", lineHeight: "1.6" }}>
            Sog‘lik, quvonch, omad va yangi yutuqlar tilaymiz! Sayting bayramona kayfiyat bilan ishlamoqda! 🎉
          </p>
          <Button
            variant="contained"
            onClick={() => setSalyutOchiq(false)}
            style={{ marginTop: "16px", width: "100%", backgroundColor: "#16a34a", fontWeight: "bold" }}
          >
            RAHMAT! 🎉
          </Button>
        </Box>
      </Dialog>
    </div>
  )
}