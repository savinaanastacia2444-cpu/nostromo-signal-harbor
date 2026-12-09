import { createContext, useContext, useState, type ReactNode } from "react";
import type { Language } from "@/lib/site-data";
const LanguageContext = createContext<{ lang: Language; setLang: (l: Language) => void }>({
  lang: "RU",
  setLang: () => {},
});
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("RU");
  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);
