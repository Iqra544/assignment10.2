import { getDictionary } from "@/lib/dictionaries";

export default async function LocaleHome({ params }) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <section className="space-y-10">
      {/* Hero Section */}
      <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900">{dict.title}</h1>
        <p className="mt-3 text-lg text-gray-600">{dict.tagline}</p>
        <p className="mt-5 text-gray-700">{dict.description}</p>
        <div className="mt-6">
          <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow hover:opacity-90">
            {dict.cta}
          </button>
        </div>
      </div>

      {/* Cards Section */}
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-blue-600">
              {locale === "ar" ? `بطاقة ${i}` : `Card ${i}`}
            </h3>
            <p className="mt-2 text-gray-600">
              {locale === "ar"
                ? "هذا نص تجريبي لعرض اتجاه الكتابة من اليمين إلى اليسار."
                : "This is sample text to demonstrate left-to-right content."}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
