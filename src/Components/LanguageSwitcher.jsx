"use client";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

export default function LanguageSwitcher() {
  const params = useParams();
  const pathname = usePathname();

  const swapLocale = (target) => {
    const parts = pathname.split("/");
    parts[1] = target;
    return parts.join("/");
  };

  const active = params?.locale || "eng";

  return (
    <div className="flex gap-2">
      <Link
        href={swapLocale("eng")}
        className={`px-4 py-2 rounded-lg text-sm font-medium border shadow-sm ${
          active === "eng"
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        English
      </Link>
      <Link
        href={swapLocale("ar")}
        className={`px-4 py-2 rounded-lg text-sm font-medium border shadow-sm ${
          active === "ar"
            ? "bg-blue-600 text-white border-blue-600"
            : "bg-white text-gray-700 hover:bg-gray-50"
        }`}
      >
        العربية
      </Link>
    </div>
  );
}
