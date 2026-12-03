import React, { useState } from 'react'
import img from "../../assets/img.jpg"
import about_img from "../../assets/about_img.jpg"
import gelik_img from "../../assets/gelik_img.jpg"
import bugatti_img from "../../assets/bugatti_img.jpg"
import nissan_img from "../../assets/nissan_img.jpg"
import mesressades_img from "../../assets/mesressades_img.jpg"
import { Box, Button, Dialog, Stack, Typography } from "@mui/material"

export default function Home() {
  const [opendialog, setopendialog] = useState(false)
  const [tanlangan, setTanlangan] = useState(null)

  const qoshimchaRasmlar = [
    { id: 1, rasm: bugatti_img, nom: "Bugatti" },
    { id: 2, rasm: about_img, nom: "Sport avto" },
    { id: 3, rasm: gelik_img, nom: "Gelik" },
    { id: 4, rasm: nissan_img, nom: "Nissan" },
    { id: 5, rasm: mesressades_img, nom: "Mersedes" },
    { id: 6, rasm: img, nom: "BMW M5" }
  ]

  const mashinalar = [
    {
      id: 1,
      nomi: "BUGATTI",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: bugatti_img,
      narxi: "$2 900 000 atrofida",
      tezlanish: "2.4 soniya",
      dvigatel: "8.0 litrli W16 Quad-Turbo"
    },
    {
      id: 2,
      nomi: "LAMBORGHINI",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: about_img,
      narxi: "$420 000 atrofida",
      tezlanish: "2.9 soniya",
      dvigatel: "6.5 litrli V12"
    },
    {
      id: 3,
      nomi: "GELIK",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: gelik_img,
      narxi: "$185 000 atrofida",
      tezlanish: "4.5 soniya",
      dvigatel: "4.0 litrli V8 Biturbo"
    },
    {
      id: 4,
      nomi: "BMW M5",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: img,
      narxi: "$113,000 – $141,000 atrofida",
      tezlanish: "3.3 soniya",
      dvigatel: "4.4 litrli V8 Twin-Turbo"
    },
    {
      id: 5,
      nomi: "NISSAN",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: nissan_img,
      narxi: "$121 000 atrofida",
      tezlanish: "2.8 soniya",
      dvigatel: "3.8 litrli V6 Twin-Turbo"
    },
    {
      id: 6,
      nomi: "MERSEDES",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: mesressades_img,
      narxi: "$150 000 atrofida",
      tezlanish: "3.6 soniya",
      dvigatel: "4.0 litrli V8"
    }
  ]

  function modalOchish(moshina) {
    setTanlangan(moshina)
    setopendialog(true)
  }

  return (
    <div
      style={{
        padding: "24px 16px 40px",
        backgroundColor: "#f8fafc",
        maxWidth: "100%",
        boxSizing: "border-box"
      }}
    >
      {/* YUQORI KATTA RASM */}
      <div style={{ maxWidth: "960px", margin: "0 auto 24px" }}>
        <img
          src={img}
          alt="Asosiy mashina rasmi"
          style={{
            width: "100%",
            height: "280px",
            maxWidth: "100%",
            objectFit: "cover",
            borderRadius: "12px",
            display: "block"
          }}
        />
      </div>

      {/* 6 TA MASHINA KARTASI */}
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto 32px",
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center"
        }}
      >
        {mashinalar.map((item) => (
          <div
            key={item.id}
            style={{
              backgroundColor: "#ffffff",
              width: "290px",
              maxWidth: "100%",
              padding: "16px",
              borderRadius: "12px",
              boxShadow: "0 2px 10px rgba(0,0,0,0.06)",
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
                borderRadius: "8px",
                display: "block"
              }}
            />

            <h3 style={{ margin: "4px 0 0", color: "#0f172a", fontSize: "16px" }}>
              {item.nomi}
            </h3>

            <p style={{ margin: 0, color: "#64748b", fontSize: "13px" }}>
              {item.tavsif}
            </p>

            <Button
              variant="contained"
              onClick={() => modalOchish(item)}
              style={{ marginTop: "6px", width: "100%" }}
            >
              KORISH
            </Button>
          </div>
        ))}
      </div>

      {/* PASTDAGI BO‘SH JOY UCHUN QO‘SHIMCHA RASMLAR */}
      <div
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          justifyContent: "center"
        }}
      >
        {qoshimchaRasmlar.map((r) => (
          <img
            key={r.id}
            src={r.rasm}
            alt={r.nom}
            style={{
              width: "290px",
              maxWidth: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "10px",
              display: "block",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
            }}
          />
        ))}
      </div>

      {/* MODAL OYNA */}
      <Dialog open={opendialog} onClose={() => setopendialog(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "20px", backgroundColor: "#ffffff", color: "#0f172a" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "16px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold" }}>
              {tanlangan ? tanlangan.nomi : "MODAL"}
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
              <div><strong>Narxi:</strong> {tanlangan.narxi}</div>
              <div><strong>0–100 km/soat tezlanish:</strong> {tanlangan.tezlanish}</div>
              <div><strong>Dvigatel:</strong> {tanlangan.dvigatel}</div>

              <Button variant="contained" style={{ marginTop: "16px", width: "100%" }}>
                SOTIB OLISH
              </Button>
            </Box>
          )}
        </Box>
      </Dialog>
    </div>
  )
}