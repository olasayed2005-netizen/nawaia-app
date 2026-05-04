import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "منصة نوعية التعليمية",
  description: "منصة تعليمية تابعة لكلية التربية النوعية",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen flex flex-col">

        {/* الهيدر */}
        <header
          className="flex justify-between items-center px-8 py-4 shadow-lg"
          style={{ background: "#bc6c25", color: "white" }}
        >
          <img src="/college-logo.png" className="h-24" alt="college" />
          <img src="/department-logo.png" className="h-24" alt="department" />
        </header>

        {/* Navbar */}
        <nav className="bg-[#283618] text-white px-6 py-4 shadow-md">
          <div className="flex justify-center gap-12 font-bold text-lg">

            <Link href="/" className="hover:text-[#dda15e] transition">
             الصفحة الرئيسية 
            </Link>

            <Link href="/unit1" className="hover:text-[#dda15e] transition">
              المحتوى
            </Link>

            <Link href="/exam" className="hover:text-[#dda15e] transition font-black">
              مركز الاختبارات
            </Link>

            <Link href="/about" className="hover:text-[#dda15e] transition font-black">
              البطاقة التعريفية
            </Link>

          </div>
        </nav>

        {/* الصفحات */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[#283618] text-white px-8 py-4 mt-10">
          <div className="flex justify-between items-center text-sm md:text-base font-bold">

            {/* الشمال */}
            <div>
              إعداد الطالبة: علا سيد
            </div>

            {/* اليمين */}
            <div>
             قسم تكنولوجيا التعليم
            </div>

          </div>
        </footer>

      </body>
    </html>
  );
}
