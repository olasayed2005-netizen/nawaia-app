"use client";
import Link from "next/link";

export default function ExamCenter() {
  return (
    <div className="min-h-screen bg-[#fefae0] p-6" dir="rtl">

      <header className="text-center mb-12">
        <h1 className="text-4xl font-black text-[#283618]">
          مركز الاختبارات
        </h1>
      </header>

      {/* حاوية البطاقات */}
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* === بطاقة الموضوع الأول: يدوياً === */}
        {/* التعديل: الربط هنا لـ lesson1 في قسم الاختبارات */}
        <Link href="/exam/lesson1">
          <div
            // التعديل: إضافة hover:-translate-y-2 لرفع البطاقة للأعلى عند التمرير
            // إضافة hover:scale-[1.03] لتكبيرها قليلاً
            // إضافة transition-all duration-300 لجعل التأثير ناعماً
            // إضافة cursor-pointer
            className="bg-white p-6 rounded-3xl shadow-lg flex justify-between items-center transform hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
            // التعديل: وضع اللون يدوياً من المصفوفة الأصلية
            style={{ borderTop: "6px solid #bc6c25" }}
          >
            <span className="font-bold text-xl text-[#283618]">اختبار الموضوع الأول</span>
            <span className="text-[#dda15e] font-bold">ابدأ الآن ←</span>
          </div>
        </Link>

        {/* === بطاقة الموضوع الثاني: يدوياً === */}
        {/* التعديل: الربط هنا لـ lesson2 في قسم الاختبارات */}
        <Link href="/exam/lesson2">
          <div
            className="bg-white p-6 rounded-3xl shadow-lg flex justify-between items-center transform hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
            // التعديل: وضع اللون يدوياً من المصفوفة الأصلية
            style={{ borderTop: "6px solid #606c38" }}
          >
            <span className="font-bold text-xl text-[#283618]">اختبار الموضوع الثاني</span>
            <span className="text-[#dda15e] font-bold">ابدأ الآن ←</span>
          </div>
        </Link>

        {/* === بطاقة الموضوع الثالث: يدوياً === */}
        {/* التعديل: الربط هنا لـ lesson3 في قسم الاختبارات */}
        <Link href="/exam/lesson3">
          <div
            className="bg-white p-6 rounded-3xl shadow-lg flex justify-between items-center transform hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
            // التعديل: وضع اللون يدوياً من المصفوفة الأصلية
            style={{ borderTop: "6px solid #dda15e" }}
          >
            <span className="font-bold text-xl text-[#283618]">اختبار الموضوع الثالث</span>
            <span className="text-[#bc6c25] font-bold">ابدأ الآن ←</span>
          </div>
        </Link>

        {/* === بطاقة الموضوع الرابع: يدوياً === */}
        {/* التعديل: الربط هنا لـ lesson4 في قسم الاختبارات */}
        <Link href="/exam/lesson4">
          <div
            className="bg-white p-6 rounded-3xl shadow-lg flex justify-between items-center transform hover:-translate-y-2 hover:scale-[1.03] transition-all duration-300 cursor-pointer"
            // التعديل: وضع اللون يدوياً من المصفوفة الأصلية
            style={{ borderTop: "6px solid #283618" }}
          >
            <span className="font-bold text-xl text-[#283618]">اختبار الموضوع الرابع</span>
            <span className="text-[#bc6c25] font-bold">ابدأ الآن ←</span>
          </div>
        </Link>

        {/* الاختبار الشامل (بقي كما هو ولكنه مكتوب بعد البطاقات اليدوية) */}
        <Link href="/exam/final">
          <div className="bg-[#283618] text-white p-8 rounded-3xl text-center font-black text-2xl mt-10 transform hover:scale-[1.03] transition-all duration-300 cursor-pointer">
            الاختبار الشامل
          </div>
        </Link>
      </div>
    </div>
  );
}