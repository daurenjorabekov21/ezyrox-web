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

  const mashinalar = [
    {
      id: 1,
      nomi: "BUGATTI CHIRON",
      tavsif: "Superkar va zamonaviy tezlik",
      rasm: bugatti_img,
      narxi: "$2 900 000 atrofida",
      tezlanish: "2.4 soniya",
      dvigatel: "8.0 litrli W16 Quad-Turbo"
    },
    {
      id: 2,
      nomi: "LAMBORGHINI AVENTADOR",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: about_img,
      narxi: "$420 000 atrofida",
      tezlanish: "2.9 soniya",
      dvigatel: "6.5 litrli V12"
    },
    {
      id: 3,
      nomi: "MERCEDES G-CLASS (GELIK)",
      tavsif: "Yo‘ltanlamas va hashamatli",
      rasm: gelik_img,
      narxi: "$185 000 atrofida",
      tezlanish: "4.5 soniya",
      dvigatel: "4.0 litrli V8 Biturbo"
    },
    {
      id: 4,
      nomi: "BMW M5 COMPETITION",
      tavsif: "Tezkor sport sedan",
      rasm: img,
      narxi: "$113,000 – $141,000 atrofida",
      tezlanish: "3.3 soniya",
      dvigatel: "4.4 litrli V8 Twin-Turbo"
    },
    {
      id: 5,
      nomi: "NISSAN GT-R",
      tavsif: "Yapon sport afsonasi",
      rasm: nissan_img,
      narxi: "$121 000 atrofida",
      tezlanish: "2.8 soniya",
      dvigatel: "3.8 litrli V6 Twin-Turbo"
    },
    {
      id: 6,
      nomi: "MERCEDES-AMG GT",
      tavsif: "Zamonaviy sport kupe",
      rasm: mesressades_img,
      narxi: "$150 000 atrofida",
      tezlanish: "3.6 soniya",
      dvigatel: "4.0 litrli V8"
    },
    {
      id: 7,
      nomi: "PORSCHE 911 TURBO",
      tavsif: "Klassik va juda chaqqon sportkar",
      rasm: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800",
      narxi: "$197 000 atrofida",
      tezlanish: "2.6 soniya",
      dvigatel: "3.7 litrli Boxer 6"
    },
    {
      id: 8,
      nomi: "AUDI R8 V10",
      tavsif: "Kundalik superkar",
      rasm: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
      narxi: "$160 000 atrofida",
      tezlanish: "3.2 soniya",
      dvigatel: "5.2 litrli V10"
    },
    {
      id: 9,
      nomi: "FERRARI 488 GTB",
      tavsif: "Italyan tezkor sportkari",
      rasm: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=800",
      narxi: "$262 000 atrofida",
      tezlanish: "3.0 soniya",
      dvigatel: "3.9 litrli V8 Twin-Turbo"
    },
    {
      id: 10,
      nomi: "FORD MUSTANG GT",
      tavsif: "Amerikacha kuchli muskul-kar",
      rasm: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800",
      narxi: "$55 000 atrofida",
      tezlanish: "4.1 soniya",
      dvigatel: "5.0 litrli V8"
    },
    {
      id: 11,
      nomi: "CHEVROLET CORVETTE Z06",
      tavsif: "O‘tkir boshqaruvli sportkar",
      rasm: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800",
      narxi: "$112 000 atrofida",
      tezlanish: "2.6 soniya",
      dvigatel: "5.5 litrli V8"
    },
    {
      id: 12,
      nomi: "MCLAREN 720S",
      tavsif: "Yengil va juda tez superkar",
      rasm: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=800",
      narxi: "$310 000 atrofida",
      tezlanish: "2.8 soniya",
      dvigatel: "4.0 litrli V8 Twin-Turbo"
    }
  ]

  const tepaRasmlar = [
    { id: 1, rasm: img, nom: "BMW M5" },
    { id: 2, rasm: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800", nom: "Sport avto" },
    { id: 3, rasm: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800", nom: "Tezkor mashina" },
    { id: 4, rasm: "https://images.unsplash.com/photo-1542362567-891b3e24d6c8?w=800", nom: "Zamonaviy avto" }
  ]

  function modalOchish(moshina) {
    setTanlangan(moshina)
    setopendialog(true)
  }

  return (
    <div style={{ padding: "30px 16px", backgroundColor: "#f8fafc", maxWidth: "100%", boxSizing: "border-box" }}>

      {/* TEPADAGI HAR XIL MASHINA RASMLARI */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto 30px",
          display: "flex",
          flexWrap: "wrap",
          gap: "16px",
          justifyContent: "center"
        }}
      >
        {tepaRasmlar.map((r) => (
          <img
            key={r.id}
            src={r.nom === "BMW M5" ? img : r.rasm}
            alt={r.nom}
            style={{
              width: "250px",
              maxWidth: "100%",
              height: "165px",
              objectFit: "cover",
              borderRadius: "14px",
              display: "block",
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)"
            }}
          />
        ))}
      </div>

      {/* KO‘P MASHINA KARTALARI */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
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
              width: "300px",
              maxWidth: "100%",
              padding: "16px",
              borderRadius: "14px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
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
                height: "180px",
                objectFit: "cover",
                borderRadius: "10px",
                display: "block"
              }}
            />
            <h2 style={{ margin: "4px 0 0", color: "#0f172a", fontSize: "19px" }}>
              {item.nomi}
            </h2>
            <p style={{ margin: 0, color: "#475569", fontSize: "14px" }}>
              {item.tavsif}
            </p>
            <Button
              variant="contained"
              onClick={() => modalOchish(item)}
              style={{ marginTop: "6px" }}
            >
              KORISH
            </Button>
          </div>
        ))}
      </div>

      {/* MODAL OYNA */}
      <Dialog open={opendialog} onClose={() => setopendialog(false)} fullWidth maxWidth="xs">
        <Box sx={{ p: "24px", backgroundColor: "#ffffff", color: "#0f172a" }}>
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: "20px" }}>
            <Typography variant="h6" style={{ fontWeight: "bold" }}>
              {tanlangan ? tanlangan.nomi : "MODAL"}
            </Typography>
            <Button
              onClick={() => setopendialog(false)}
              sx={{ p: "8px 14px", background: "red", color: "#fff" }}
            >
              CHIQISH
            </Button>
          </Stack>

          {tanlangan && (
            <Typography variant="subtitle1" component="div" style={{ color: "#334155", lineHeight: "1.6" }}>
              <img
                src={tanlangan.rasm}
                alt={tanlangan.nomi}
                style={{
                  width: "100%",
                  height: "190px",
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginBottom: "14px",
                  display: "block"
                }}
              />
              <div><strong>Narxi:</strong> {tanlangan.narxi}</div>
              <div><strong>0–100 km/soat tezlanish:</strong> {tanlangan.tezlanish}</div>
              <div><strong>Dvigatel:</strong> {tanlangan.dvigatel}</div>

              <Button variant="contained" style={{ marginTop: "18px", width: "100%" }}>
                SOTIB OLISH
              </Button>
            </Typography>
          )}
        </Box>
      </Dialog>

    </div>
  )
}