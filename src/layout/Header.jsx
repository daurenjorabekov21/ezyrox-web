import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Box, Button, Drawer, Stack } from "@mui/material";

export default function Header() {
  const [menuOchiq, setMenuOchiq] = useState(false);

  const chiroqlar = ["#ef4444", "#22c55e", "#3b82f6", "#f59e0b", "#ec4899", "#06b6d4"];
  const qorlar = ["❄", "🎄", "🎁", "✨", "❄️", "🎆"];

  const sahifalar = [
    { nomi: "HOME", yol: "/" },
    { nomi: "ABOUT", yol: "/about" },
    { nomi: "CONTACT", yol: "/contact" },
    { nomi: "SERVICES", yol: "/services" }
  ];

  return (
    <header
      style={{
        position: "relative",
        backgroundColor: "#ffffff",
        borderBottom: "3px solid #dc2626",
        padding: "12px 16px",
        boxSizing: "border-box"
      }}
    >
      {/* YUQORI BAYRAM CHIROQLARI */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "10px"
        }}
      >
        {chiroqlar.map((rang, index) => (
          <span
            key={index}
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: rang,
              display: "inline-block"
            }}
          />
        ))}
      </div>

      {/* ASOSIY HEADER QATORI */}
      <div
        style={{
          maxWidth: "1360px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap"
        }}
      >
        <div style={{ fontWeight: "bold", fontSize: "20px", color: "#dc2626" }}>
          🎄 YANGI YIL BAYRAMI 🎁
        </div>

        {/* MENYU OCHISH TUGMASI */}
        <Button
          variant="outlined"
          onClick={() => setMenuOchiq(true)}
          style={{
            borderColor: "#16a34a",
            color: "#15803d",
            fontWeight: "bold"
          }}
        >
          MENYU ☰
        </Button>
      </div>

      {/* OCHILADIGAN BAYRAMONA MENYU */}
      <Drawer anchor="left" open={menuOchiq} onClose={() => setMenuOchiq(false)}>
        <Box sx={{ width: "260px", p: "20px", backgroundColor: "#ffffff" }}>
          <div style={{ fontWeight: "bold", fontSize: "18px", color: "#dc2626", marginBottom: "10px" }}>
            🎄 BAYRAM MENYU
          </div>

          <div style={{ display: "flex", gap: "8px", marginBottom: "16px", flexWrap: "wrap" }}>
            {qorlar.map((belgi, i) => (
              <span key={i} style={{ fontSize: "18px" }}>
                {belgi}
              </span>
            ))}
          </div>

          <Stack spacing={1.5}>
            {sahifalar.map((item) => (
              <Button
                key={item.nomi}
                component={Link}
                to={item.yol}
                onClick={() => setMenuOchiq(false)}
                variant="contained"
                style={{
                  backgroundColor: "#111827",
                  color: "#ffffff",
                  fontWeight: "bold",
                  justifyContent: "flex-start",
                  textDecoration: "none"
                }}
              >
                🎄 {item.nomi}
              </Button>
            ))}
          </Stack>
        </Box>
      </Drawer>
    </header>
  );
}