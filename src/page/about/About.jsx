import { Button } from "@mui/material";
import React from "react";

function About() {
    return (
        <div >

            <div style={{ maxWidth: "1000px", margin: "0 auto", textAlign: "center", marginBottom: "50px" }}>
                <h1 style={{ fontSize: "42px", color: "#38bdf8", marginBottom: "15px" }}>
                    Biz Haqimizda
                </h1>
                <p style={{ fontSize: "18px", color: "#1f1f1f", lineHeight: "1.6", maxWidth: "700px", margin: "0 auto 25px" }}>
                    Assalomu alaykum! Bizning platformamizga xush kelibsiz. Biz foydalanuvchilar uchun eng zamonaviy, qulay va ishonchli xizmatlarni yaratish ustida ishlaymiz.
                </p>
                <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900"
                    alt="Bizning jamoa"
                    style={{ width: "100%", maxHeight: "400px", objectFit: "cover", borderRadius: "15px", border: "2px solid #374151" }}
                />
            </div>

            {/* 2. STATISTIKA RAQAMLARI */}
            <div style={{ maxWidth: "1000px", margin: "0 auto 50px", display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
                <div style={{ backgroundColor: "#1f2937", padding: "25px", borderRadius: "12px", width: "280px", textAlign: "center", border: "1px solid #374151" }}>
                    <h2 style={{ fontSize: "36px", color: "#38bdf8", margin: "0 0 10px" }}>1000+</h2>
                    <p style={{ color: "#9ca3af", margin: 0 }}>Mamnun foydalanuvchilar</p>
                </div>

                <div style={{ backgroundColor: "#1f2937", padding: "25px", borderRadius: "12px", width: "280px", textAlign: "center", border: "1px solid #374151" }}>
                    <h2 style={{ fontSize: "36px", color: "#34d399", margin: "0 0 10px" }}>500+</h2>
                    <p style={{ color: "#9ca3af", margin: 0 }}>Sifatli mahsulotlar</p>
                </div>

                <div style={{ backgroundColor: "#1f2937", padding: "25px", borderRadius: "12px", width: "280px", textAlign: "center", border: "1px solid #374151" }}>
                    <h2 style={{ fontSize: "36px", color: "#fbbf24", margin: "0 0 10px" }}>24/7</h2>
                    <p style={{ color: "#9ca3af", margin: 0 }}>Doimiy qo‘llab-quvvatlash</p>
                </div>
            </div>

            {/* 3. NEGA AYNAN BIZ? (AFZALLIKLAR) */}
            <div style={{ maxWidth: "1000px", margin: "0 auto 50px" }}>
                <h2 style={{ textAlign: "center", fontSize: "30px", marginBottom: "30px" }}>
                    Nega aynan bizni tanlashadi?
                </h2>

                <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", justifyContent: "center" }}>
                    <div style={{ backgroundColor: "#1f2937", padding: "25px", borderRadius: "12px", width: "280px" }}>
                        <h3 style={{ color: "#38bdf8", marginTop: 0 }}>🚀 Tez va qulay</h3>
                        <p style={{ color: "#d1d5db", lineHeight: "1.5" }}>
                            Saytimiz juda tez ishlaydi va barcha qurilmalarda oson ochiladi.
                        </p>
                    </div>

                    <div style={{ backgroundColor: "#1f2937", padding: "25px", borderRadius: "12px", width: "280px" }}>
                        <h3 style={{ color: "#34d399", marginTop: 0 }}>🛡️ Yuqori sifat</h3>
                        <p style={{ color: "#d1d5db", lineHeight: "1.5" }}>
                            Har bir mahsulot va ma'lumot tekshirilgan hamda ishonchli.
                        </p>
                    </div>

                    <div style={{ backgroundColor: "#1f2937", padding: "25px", borderRadius: "12px", width: "280px" }}>
                        <h3 style={{ color: "#fbbf24", marginTop: 0 }}>💬 Doimiy aloqa</h3>
                        <p style={{ color: "#d1d5db", lineHeight: "1.5" }}>
                            Savollaringiz bo‘lsa, istalgan vaqtda biz bilan bog‘lanishingiz mumkin.
                        </p>
                    </div>
                </div>
            </div>

            <div style={{ maxWidth: "1000px", margin: "0 auto", backgroundColor: "#1f2937", padding: "35px", borderRadius: "15px", textAlign: "center", border: "1px solid #38bdf8" }}>
                <h2 style={{ marginTop: 0 }}>Savollaringiz bormi?</h2>
                <p style={{ color: "#d1d5db", marginBottom: "20px" }}>
                    Bizga xabar yozing, tez orada javob beramiz!
                </p>
                <Button variant="contained">
                    Biz bilan bog‘lanish
                </Button>
            </div>

        </div>
    );
}

export default About;