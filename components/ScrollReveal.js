"use client";

import { useEffect } from "react";

// เอฟเฟกต์ตกแต่ง: ทำให้บล็อกเนื้อหาแต่ละ section ค่อย ๆ เลื่อน+จางขึ้นมาเมื่อเลื่อนหน้าจอมาเจอ
// (แปลงมาจาก <script> เดิมในเทมเพลตที่ใช้ IntersectionObserver แบบ vanilla JS)
// ต้องเป็น Client Component เพราะใช้ DOM API (IntersectionObserver, document.querySelectorAll)
// ซึ่งทำงานได้เฉพาะในเบราว์เซอร์ ไม่ใช่ตอน render บนเซิร์ฟเวอร์
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-10");
          }
        });
      },
      { threshold: 0.1 }
    );

    const targets = document.querySelectorAll("main section > div");
    targets.forEach((el) => {
      el.classList.add(
        "transition-all",
        "duration-700",
        "opacity-0",
        "translate-y-10"
      );
      observer.observe(el);
    });

    // เก็บกวาด observer เมื่อ component ถูกถอดออก ป้องกัน memory leak
    return () => observer.disconnect();
  }, []);

  // component นี้ไม่ render UI ใด ๆ ทำหน้าที่แค่แนบพฤติกรรมให้ DOM เท่านั้น
  return null;
}
