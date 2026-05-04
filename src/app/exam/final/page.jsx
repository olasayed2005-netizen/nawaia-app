"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function Topic1() {
  const questions = [
    {
      question: "وصف حالة الجو خلال فترة زمنية قصيرة قد تكون يومًا أو أسبوعًا أو شهرًا ....؟",
      options: ["الاقليم المناخي", "الطقس", "المناخ"],
      answer: "الطقس"
    },
    {
      question: "وصف حالة الجو خلال فترة زمنية طويلة قد تكون فصلًا أو سنة ....؟",
      options: ["الاقليم المناخي", "الطقس", "المناخ"],
      answer: "المناخ"
    },
    {
      question: "هو السبب في وقوع معظم مساحة مصر في الإقليم الصحراوي الحار؟",
      options: ["البعد عن المسطحات المائية", "مظاهر السطح", "الموقع الفلكي "],
      answer: "الموقع الفلكي "
    },
    {
      question: "يتاثر مناخ مصر بعدة عوامل منها؟",
      options: ["المناخ والطقس", "الاقليم المناخي", "مظاهر السطح"],
      answer: "مظاهر السطح"
    },
    {
      question: "عدد فصول السنة ",
      options: ["3", "4", "5"],
      answer: "4"
    },
    {
      question: "زيادة الرطوبة أحيانًا في المناطق الساحلية من خصائص فصل ؟",
      options: ["الخريف", "الشتاء", "الربيع", "الصيف"],
      answer: "الشتاء"
    },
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
    {
      question: "مساحة من الأرض لها نفس الخصائص المناخية من حيث الحرارة والرياح والمطر؟",
      options: ["الاقليم المناخي", "الطقس", "المناخ"],
      answer: "الاقليم المناخي"
    },
    {
      question: "يحدث حينما تتعامد الشمس على دائرة الاستواء في فصلي الربيع و...؟",
      options: ["الصيف", "الشتاء", "الخريف"],
      answer: "الخريف"
    }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;
  const passingScore = 50;
  const isPassed = percentage >= passingScore;

  const handle = (opt) => {
    if (feedback) return;

    if (opt === questions[current].answer) {
      setScore(score + 1);
      setFeedback("correct");
    } else {
      setFeedback("wrong");
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
        setFeedback(null);
      } else {
        setDone(true);
      }
    }, 800);
  };

  // تنسيق الزر المطلوب
  const backButtonClass = "mt-8 px-8 py-3 rounded-xl font-bold transition inline-block cursor-pointer bg-[#283618] text-white hover:bg-[#dda15e] shadow-md";

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fefae0]" dir="rtl">
        <div className="bg-white p-10 rounded-3xl text-center shadow-lg w-full max-w-lg border-t-8 border-[#bc6c25]">
          
          <h1 className="text-3xl font-black text-[#283618] mb-6">
            النتيجة النهائية
          </h1>
          
          <div className="bg-[#fefae0] p-6 rounded-2xl mb-6 shadow-inner border border-[#bc6c25]/20">
            <p className="text-sm text-[#283618] font-bold">نسبة النجاح:</p>
            <p className={`text-7xl font-black mt-2 ${isPassed ? "text-green-600" : "text-red-600"}`}>
              {percentage}%
            </p>
            <p className="text-gray-500 mt-2">({score} إجابات صحيحة من {questions.length})</p>
          </div>

          <div className={`p-4 rounded-xl text-white font-black text-2xl ${isPassed ? "bg-green-500" : "bg-red-500"}`}>
            {isPassed ? "تهانينا! لقد نجحت 🎉" : "للأسف، لم تتجاوز الاختبار 😞"}
          </div>

          {/* التعديل المطلوب: زر العودة إلى unit1 */}
          <div className="flex flex-col gap-4 items-center">
            <Link href="/unit1" className={backButtonClass}>
              العودة إلى المحتوي
            </Link>
            
            {/* اختياري: زر صغير لإعادة المحاولة إذا رغب الطالب */}
            <button 
              onClick={() => window.location.reload()}
              className="text-[#bc6c25] font-bold text-sm underline mt-2 hover:text-[#283618]"
            >
              إعادة الاختبار مرة أخرى
            </button>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fefae0]" dir="rtl">
      <div className="bg-white p-8 rounded-3xl w-full max-w-2xl text-center shadow-xl border-r-8 border-[#bc6c25]">
        
        <div className="text-sm text-gray-500 mb-4">
          السؤال {current + 1} من {questions.length}
        </div>

        <h2 className="text-2xl font-bold mb-8 text-[#283618] leading-snug">
          {questions[current].question}
        </h2>

        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          {questions[current].options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handle(opt)}
              className="p-5 border-2 border-[#fefae0] rounded-xl text-lg font-medium text-[#283618] hover:bg-[#dda15e] hover:text-white transition shadow-sm"
            >
              {opt}
            </button>
          ))}
        </div>

        {feedback && (
          <div className={`mt-6 p-4 rounded-xl text-white font-black text-xl animate-pulse ${feedback === "correct" ? "bg-green-500" : "bg-red-500"}`}>
            {feedback === "correct" ? "إجابة صحيحة ✅" : `إجابة خاطئة ❌ (الإجابة هي: ${questions[current].answer})`}
          </div>
        )}
      </div>
    </div>
  );
}