import React, { useState } from "react";

function Services() {
  const [tanlangan, setTanlangan] = useState("");

  const xizmatlar = [
    {
      id: 1,
      nomi: "Veb-sayt yaratish",
      narx: "1 500 000 so‘m",
      izoh: "Zamonaviy, tezkor va barcha qurilmalarga mos sayt tayyorlab beramiz."
    },
    {
      id: 2,
      nomi: "Dizayn (UI/UX)",
      narx: "800 000 so‘m",
      izoh: "Sayt va ilovalar uchun chiroyli, qulay va ko‘zga yoqimli ko‘rinish."
    },
    {
      id: 3,
      nomi: "Saytni ulash va joylash",
      narx: "400 000 so‘m",
      izoh: "Tayyor saytni internetga chiqarish, domen va xostingni sozlash."
    },
    {
      id: 4,
      nomi: "Texnik yordam",
      narx: "300 000 so‘m",
      izoh: "Saytdagi xatolarni tuzatish, yangilash va doimiy qo‘llab-quvvatlash."
    }
  ];

  return (
    <div style={{ padding: "40px 20px", fontFamily: "sans-serif", backgroundColor: "#f8fafc" }}>
      
      {/* SARLAVHA */}
      <div style={{ textAlign: "center", marginBottom: "35px" }}>
        <h1 style={{ fontSize: "36px", color: "#1e293b", margin: "0 0 10px" }}>
          Bizning Xizmatlar
        </h1>
        <p style={{ fontSize: "17px", color: "#64748b", margin: 0 }}>
          O‘zingizga mos xizmatni tanlang va buyurtma bering
        </p>
      </div>

      {/* TANLANGAN XIZMAT XABARI */}
      {tanlangan && (
        <div
          style={{
            maxWidth: "600px",
            margin: "0 auto 25px",
            backgroundColor: "#dbeafe",
            color: "#1e40af",
            padding: "14px",
            borderRadius: "10px",
            textAlign: "center",
            fontWeight: "bold"
          }}
        >
          Tanlangan xizmat: {tanlangan}
        </div>
      )}

      {/* KARTALAR QATORI */}
      <div
        style={{
          maxWidth: "1000px",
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
              backgroundColor: "white",
              width: "260px",
              padding: "24px",
              borderRadius: "14px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.06)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "12px",
              boxSizing: "border-box"
            }}
          >
            <div>
              <h3 style={{ margin: "0 0 8px", color: "#0f172a", fontSize: "20px" }}>
                {item.nomi}
              </h3>
              <p style={{ margin: "0 0 12px", color: "#2563eb", fontWeight: "bold", fontSize: "17px" }}>
                {item.narx}
              </p>
              <p style={{ margin: 0, color: "#475569", fontSize: "14px", lineHeight: "1.5" }}>
                {item.izoh}
              </p>
            </div>

            <button
              onClick={() => setTanlangan(item.nomi + " (" + item.narx + ")")}
              style={{
                padding: "11px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: "#2563eb",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer",
                marginTop: "8px"
              }}
            >
              Tanlash
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Services;