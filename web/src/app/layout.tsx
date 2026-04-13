import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Freelance Aggregator AI",
  description: "AI-powered job hunting",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-white min-h-screen">
        <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-4xl mx-auto px-8 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Freelance AI
            </Link>
            <div className="flex gap-6 items-center">
              <Link href="/" className="hover:text-purple-400 transition-colors font-medium">Job Feed</Link>
              <Link href="/login" className="hover:text-purple-400 transition-colors font-medium">Log In</Link>
              <Link href="/register" className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-full font-semibold transition-colors">
                Sign Up
              </Link>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
