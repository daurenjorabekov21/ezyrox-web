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
      nomi: "BUGATTI",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: bugatti_img,
      narxi: "$1 500 000 atrofida",
      tezlanish: "2.5 soniya",
      dvigatel: "8.0 litrli W16"
    },
    {
      id: 2,
      nomi: "LAMBORCHINI",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: about_img,
      narxi: "$250 000 atrofida",
      tezlanish: "2.9 soniya",
      dvigatel: "V12 kuchli dvigatel"
    },
    {
      id: 3,
      nomi: "GELIK",
      tavsif: "Kuchli sport sedani va zamonaviy",
      rasm: gelik_img,
      narxi: "$180 000 atrofida",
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
      narxi: "$120 000 atrofida",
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
    <div style={{ padding: "30px 16px", backgroundColor: "#f8fafc", maxWidth: "100%", boxSizing: "border-box" }}>
      
      {/* TEPADAGI KATTA RASM */}
      <div style={{ maxWidth: "1100px", margin: "0 auto 30px" }}>
        <img
          src={img}
          alt="bmw m5"
          style={{
            width: "100%",
            maxWidth: "100%",
            height: "320px",
            objectFit: "cover",
            borderRadius: "14px",
            display: "block"
          }}
        />
      </div>

      {/* MASHINALAR KARTALARI */}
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
            <h2 style={{ margin: "4px 0 0", color: "#0f172a", fontSize: "20px" }}>
              {item.nomi}
            </h2>
            <p style={{ margin: 0, color: "#475569", fontSize: "15px" }}>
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