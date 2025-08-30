import Link from "next/link";
import { getDictionary } from "@/lib/dictionaries";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params; // ✅ await params
  const dict = getDictionary(locale);

  return (
    <html lang={dict.langCode} dir={dict.dir}>
      <body className="bg-gradient-to-br from-gray-50 to-gray-200 text-gray-900 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur shadow-sm">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link href={`/${locale}`} className="text-2xl font-bold text-blue-600">
              🌍 {dict.title}
            </Link>
            <nav className="flex items-center gap-6">
              <Link
                href={`/${locale}`}
                className="text-sm font-medium text-gray-600 hover:text-blue-600"
              >
                {dict.home}
              </Link>
              <LanguageSwitcher />
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>

        {/* Footer */}
        <footer className="border-t bg-white/80 backdrop-blur mt-16">
          <div className="mx-auto max-w-6xl px-6 py-6 text-sm text-gray-500 text-center">
            © {new Date().getFullYear()} Multilingual Web App
          </div>
        </footer>
      </body>
    </html>
  );
}
