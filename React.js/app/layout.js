import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata = { title: "QuizPlatform", description: "National Exam Practice Platform" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-50 via-violet-50 to-fuchsia-50 min-h-screen overflow-x-hidden">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
