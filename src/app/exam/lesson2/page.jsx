"use client";
import React, { useState } from "react";
// التعديل: استيراد Link من next/link للانتقال بين الصفحات
import Link from "next/link";

export default function Topic1() {
  const questions = [
    {
      question: "هو السبب في وقوع معظم مساحة مصر في الإقليم الصحراوي الحار؟",
      options: ["البعد عن المسطحات المائية", "مظاهر السطح", "الموقع الفلكي "],
      answer: "الموقع الفلكي ",
    },
    {
      question: "يتاثر مناخ مصر بعدة عوامل منها؟",
      options: ["المناخ والطقس", "الاقليم المناخي", "مظاهر السطح"],
      answer: "مظاهر السطح",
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

    // زيادة الوقت قليلاً ليتسنى للمستخدم قراءة التغذية الراجعة والإجابة الصحيحة
    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setFeedback(null);
      } else {
        setDone(true);
      }
    }, 1500); // 1.5 ثانية بدلاً من 0.8 ليكون هناك وقت للقراءة
  };

  // واجهة النتيجة النهائية
  if (done) {
    const isPassed = score === questions.length; // حد النجاح هو النتيجة الكاملة (2/2)
    // حساب النسبة المئوية
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fefae0]" dir="rtl">
        <div className="bg-white p-10 rounded-3xl text-center shadow-lg w-full max-w-lg border border-[#bc6c25]/20">
          <h1 className="text-3xl font-black text-[#283618] mb-6">
            النتيجة النهائية
          </h1>
          
          {/* عرض النسبة المئوية والدرجة */}
          <div className="bg-[#fefae0] p-6 rounded-2xl mb-6 shadow-inner">
            <p className="text-sm text-[#283618] font-bold">نسبة نجاحك:</p>
            <p className={`text-7xl font-black mt-2 ${isPassed ? "text-green-600" : "text-red-600"}`}>
              {percentage}%
            </p>
            <p className="text-gray-500 mt-2">({score} إجابات صحيحة من {questions.length})</p>
          </div>

          {/* رسائل النهاية بناءً على النتيجة */}
          {isPassed ? (
            <div className="p-4 rounded-xl bg-green-100 text-green-900 font-bold text-xl border border-green-300">
              أحسنت، عمل رائع ومجهود مميز في هذا الاختبار 🎉
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-red-100 text-red-900 font-bold text-xl border border-red-300">
              ارجع للمحتوي لي مراجعة اخطائك 😞
            </div>
          )}

          {/* === التعديل هنا: أزرار الانتقال الديناميكية بناءً على النتيجة === */}
          {isPassed ? (
            // في حالة الاجتياز (2/2): زر أخضر ينقل للدرس التالي (lesson3)
            <Link href="/unit1/lesson3">
              <div className="mt-8 px-8 py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition inline-block cursor-pointer text-lg shadow">
                انتقل للدرس التالي
              </div>
            </Link>
          ) : (
            // في حالة عدم الاجتياز (أقل من 2): زر أحمر يعيد للدرس الحالي (lesson2) للمراجعة
            <Link href="/unit1/lesson2">
              <div className="mt-8 px-8 py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition inline-block cursor-pointer text-lg shadow">
                راجع الدرس الحالي
              </div>
            </Link>
          )}

        </div>
      </div>
    );
  }

  // واجهة الأسئلة (تم تحسين تصميم التغذية الراجعة الفورية)
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefae0]" dir="rtl">
      <div className="bg-white p-8 rounded-3xl w-full max-w-xl text-center shadow-xl border-r-8 border-[#bc6c25]">
        
        {/* شريط تقدم بسيط */}
        <div className="text-sm text-gray-500 mb-4">
          السؤال {current + 1} من {questions.length}
        </div>

        <h2 className="text-2xl font-bold mb-8 text-[#283618] leading-snug">
          {questions[current].question}
        </h2>

        <div className="grid gap-4">
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handle(opt)}
              // تحسين تنسيق الأزرار
              className="p-5 border-2 border-[#fefae0] rounded-xl text-lg font-medium text-[#283618] hover:bg-[#dda15e] hover:text-white transition shadow-sm"
            >
              {opt}
            </button>
          ))}
        </div>

        {/* منطقة التغذية الراجعة بعد الإجابة (تم تحسينها لتوضيح الإجابة الصحيحة) */}
        {feedback && (
          <div className={`mt-6 p-4 rounded-xl text-white font-black text-xl animate-pulse ${feedback === "correct" ? "bg-green-500" : "bg-red-500"}`}>
            {feedback === "correct" ? (
              "إجابة صحيحة ✅"
            ) : (
              // التعديل: إظهار الإجابة الصحيحة عند الخطأ
              `إجابة خاطئة ❌ الإجابة الصحيحة هي: ${questions[current].answer}`
            )}
          </div>
        )}
      </div>
    </div>
  );
}