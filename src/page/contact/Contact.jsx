import React, { useState } from "react";

function Contact() {
  const [ism, setIsm] = useState("");
  const [telefon, setTelefon] = useState("");
  const [mavzu, setMavzu] = useState("Savol berish");
  const [xabar, setXabar] = useState("");
  const [natija, setNatija] = useState("");

  function yuborish() {
    if (ism === "" || telefon === "" || xabar === "") {
      setNatija("⚠️ Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }
    setNatija("✅ Rahmat, " + ism + "! Xabaringiz yuborildi.");
    setIsm("");
    setTelefon("");
    setXabar("");
  }

  return (
    <div style={{ fontFamily: "sans-serif", backgroundColor: "#f1f5f9", paddingBottom: "50px" }}>
      
      {/* 1. TEPADAGI BANNER */}
      <div
        style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "40px 20px",
          textAlign: "center"
        }}
      >
        <h1 style={{ fontSize: "34px", margin: "0 0 10px" }}>Biz Bilan Bog‘laning</h1>
        <p style={{ fontSize: "16px", color: "#dbeafe", maxWidth: "600px", margin: "0 auto" }}>
          Savollaringiz yoki takliflaringiz bo‘lsa, bizga yozib qoldiring!
        </p>
      </div>

      {/* 2. ASOSIY QISM */}
      <div
        style={{
          maxWidth: "1000px",
          margin: "30px auto 0",
          padding: "0 20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "25px",
          justifyContent: "center",
          alignItems: "flex-start"
        }}
      >
        
        {/* CHAP TOMON: MA'LUMOTLAR */}
        <div
          style={{
            flex: "1",
            minWidth: "280px",
            backgroundColor: "#1e293b",
            color: "white",
            padding: "28px",
            borderRadius: "14px",
            boxSizing: "border-box"
          }}
        >
          <h2 style={{ margin: "0 0 10px", fontSize: "24px" }}>Aloqa ma’lumotlari</h2>
          <p style={{ color: "#94a3b8", marginBottom: "20px", fontSize: "14px" }}>
            Quyidagi ma’lumotlar orqali biz bilan bog‘lanishingiz mumkin.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px", fontSize: "15px" }}>
            <div>
              <strong style={{ color: "#38bdf8" }}>📞 Telefon:</strong>
              <div>+998 90 123 45 67</div>
            </div>

            <div>
              <strong style={{ color: "#34d399" }}>📍 Manzil:</strong>
              <div>Toshkent viloyati, Parkent tumani</div>
            </div>

            <div>
              <strong style={{ color: "#fbbf24" }}>✉️ Email:</strong>
              <div>info@elnursayt.uz</div>
            </div>

            <div>
              <strong style={{ color: "#c084fc" }}>⏰ Ish vaqti:</strong>
              <div>Har kuni: 09:00 – 20:00</div>
            </div>
          </div>

          <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid #334155" }}>
            <div style={{ marginBottom: "10px", fontSize: "13px", color: "#cbd5e1" }}>
              Ijtimoiy tarmoqlar:
            </div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>

              <a
                href="https://www.youtube.com/@ElnurXudayberganov"
                target="_blank"
                rel="noreferrer"
                style={{
                  backgroundColor: "#dc2626",
                  color: "white",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontSize: "13px",
                  fontWeight: "bold"
                }}
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        {/* O‘NG TOMON: FORMA */}
        <div
          style={{
            flex: "1.3",
            minWidth: "300px",
            backgroundColor: "white",
            padding: "28px",
            borderRadius: "14px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            boxSizing: "border-box"
          }}
        >
          <h2 style={{ margin: "0 0 4px", color: "#0f172a", fontSize: "24px" }}>
            Xabar qoldiring
          </h2>

          <input
            type="text"
            placeholder="Ismingiz"
            value={ism}
            onChange={(e) => setIsm(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "15px",
              boxSizing: "border-box"
            }}
          />

          <input
            type="text"
            placeholder="Telefon raqamingiz"
            value={telefon}
            onChange={(e) => setTelefon(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "15px",
              boxSizing: "border-box"
            }}
          />

          <select
            value={mavzu}
            onChange={(e) => setMavzu(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "15px",
              backgroundColor: "white",
              boxSizing: "border-box"
            }}
          >
            <option>Savol berish</option>
            <option>Buyurtma berish</option>
            <option>Taklif va shikoyatlar</option>
            <option>Hamkorlik qilish</option>
          </select>

          <textarea
            rows="4"
            placeholder="Xabaringizni yozing..."
            value={xabar}
            onChange={(e) => setXabar(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "15px",
              fontFamily: "sans-serif",
              boxSizing: "border-box"
            }}
          />

          <button
            onClick={yuborish}
            style={{
              width: "100%",
              padding: "13px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#2563eb",
              color: "white",
              fontSize: "16px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Xabarni yuborish 🚀
          </button>

          {natija && (
            <div
              style={{
                backgroundColor: "#dcfce7",
                color: "#166534",
                padding: "12px",
                borderRadius: "8px",
                textAlign: "center",
                fontWeight: "bold"
              }}
            >
              {natija}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;