"use client";
import React, { useState } from "react";
// استيراد المكون Link من next/link للانتقال بين الصفحات
import Link from "next/link";

export default function Topic1() {
  // === جلب الأسئلة الجديدة الخاصة بك هنا ===
  const questions = [
    {
      question: "إقليم مناخ البحر المتوسط يقع في ؟",
      options: ["شمال مصر ", "جنوب مصر", "شرق مصر"],
      answer: "شمال مصر",
    },
    {
      question: "مناطق جغرافية تتشابه في خصائص المناخ العامة مثل الحرارة، والأمطار، والضغط الجوي، والرياح على مدى فترة طويلة من الزمن ؟",
      options: ["اهمية الاقليم ", "الاقليم المناخي ", "الطقس", "المناخ"],
      answer: "الاقليم المناخي ",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  const handle = (opt) => {
    if (feedback) return; // منع الضغط المتكرر أثناء عرض التغذية الراجعة

    if (opt === questions[current].answer) {
      setScore(score + 1);
      setFeedback("correct");
    } else {
      setFeedback("wrong");
    }

    // وقت العرض 1.5 ثانية ليتمكن الطالب من قراءة التغذية الراجعة والإجابة الصحيحة
    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setFeedback(null);
      } else {
        setDone(true);
      }
    }, 1500); 
  };

  // === واجهة النتيجة النهائية (التصميم المحسّن) ===
  if (done) {
    const isPassed = score === questions.length; // حد النجاح هو النتيجة الكاملة (2/2)
    // حساب النسبة المئوية
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fefae0]" dir="rtl">
        {/* تصميم البطاقة النهائية مع النسبة المئوية والدرجة */}
        <div className="bg-white p-10 rounded-3xl text-center shadow-lg w-full max-w-lg border border-[#bc6c25]/20 relative">
          <h1 className="text-3xl font-black text-[#283618] mb-6">
            النتيجة النهائية
          </h1>
          
          {/* شريط النسبة المئوية الدائري المحسّن */}
          <div className="relative flex items-center justify-center w-40 h-40 mx-auto mb-6">
            <svg className="w-full h-full" viewBox="0 0 36 36">
              <path
                className="text-gray-200"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                className={`${isPassed ? "text-green-500" : "text-red-500"}`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={`${percentage}, 100`}
                strokeLinecap="round"
                transform="rotate(-90 18 18)"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <p className={`text-5xl font-black ${isPassed ? "text-green-600" : "text-red-600"}`}>
                {percentage}%
              </p>
              <p className="text-sm text-gray-500 font-medium">({score} / {questions.length})</p>
            </div>
          </div>

          {/* رسائل النهاية المخصصة */}
          {isPassed ? (
            <div className="p-4 rounded-xl bg-green-100 text-green-900 font-bold text-xl border border-green-300">
              أحسنت، عمل رائع ومجهود مميز في هذا الاختبار 🎉
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-red-100 text-red-900 font-bold text-xl border border-red-300">
              ارجع للمحتوي لي مراجعة اخطائك 😞
            </div>
          )}

          {/* === أزرار الانتقال الديناميكية بناءً على النتيجة === */}
          {isPassed ? (
            // في حالة الاجتياز (2/2): زر أخضر ينقل للاختبار النهائي (/exam/final)
            <Link href="/exam/final">
              <div className="mt-8 px-8 py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition inline-block cursor-pointer text-lg shadow hover:shadow-lg transform hover:-translate-y-0.5">
                انتقل للاختبار النهائي
              </div>
            </Link>
          ) : (
            // في حالة عدم الاجتياز (أقل من 2): زر أحمر يعيد للدرس الحالي للمراجعة (/unit1/lesson4)
            <Link href="/unit1/lesson4">
              <div className="mt-8 px-8 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition inline-block cursor-pointer text-lg shadow hover:shadow-lg transform hover:-translate-y-0.5">
                راجع الدرس الحالي
              </div>
            </Link>
          )}

        </div>
      </div>
    );
  }

  // === واجهة الأسئلة (التصميم المحسّن مع شريط تقدم وحدود جانبيةسميكة) ===
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefae0]" dir="rtl">
      {/* تصميم البطاقة مع الحدود الجانبية السميكة border-r-8 */}
      <div className="bg-white p-8 rounded-3xl w-full max-w-xl text-center shadow-xl border-r-8 border-[#bc6c25]">
        
        {/* شريط تقدم علوي بسيط وعصري */}
        <div className="w-full bg-gray-100 rounded-full h-1.5 mb-6">
          <div 
            className="bg-[#dda15e] h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
        <div className="text-sm text-gray-400 mb-6 font-medium">
          السؤال {current + 1} من {questions.length}
        </div>

        {/* نص السؤال بوزن خط سميكfont-bold ورائد مريحleading-snug */}
        <h2 className="text-2xl font-bold mb-10 text-[#283618] leading-snug">
          {questions[current].question}
        </h2>

        {/* تصميم شبكة الخياراتgrid gap-4 */}
        <div className="grid gap-4">
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handle(opt)}
              // تصميم الأزرار المحسّنborder-2 border-[#fefae0] والسميكfont-medium
              className="p-5 border-2 border-[#fefae0] rounded-xl text-lg font-medium text-[#283618] hover:bg-[#dda15e] hover:text-white hover:border-[#dda15e] transition duration-200 shadow-sm text-right flex items-center justify-between group"
            >
              <span>{opt}</span>
              <span className="w-6 h-6 border-2 border-[#fefae0] rounded-full group-hover:border-white/50 transition"></span>
            </button>
          ))}
        </div>

        {/* === منطقة التغذية الراجعة الفورية المحسّنة (تظهر الإجابة الصحيحة عند الخطأ) === */}
        {feedback && (
          <div className={`mt-8 p-5 rounded-xl text-white font-black text-xl shadow-inner ${feedback === "correct" ? "bg-green-500" : "bg-red-500"} transition-all duration-300`}>
            {feedback === "correct" ? (
              <div className="flex items-center justify-center gap-2">
                إجابة صحيحة
                <span>✅</span>
              </div>
            ) : (
              // إظهار الإجابة الصحيحة بوضوح
              <div className="flex flex-col gap-1 text-right">
                <div className="flex items-center gap-2 justify-center"> إجابة خاطئة <span>❌</span></div>
                <div className="text-sm font-medium bg-white/20 p-2 rounded-md mt-2 text-center">الإجابة الصحيحة هي: {questions[current].answer}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}