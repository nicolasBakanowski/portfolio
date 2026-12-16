import Sections from "@/app/components/sections/Sections";
import { LanguageProvider } from "@/app/i18n/LanguageContext";

export default function Home() {
  return (
    <LanguageProvider>
      <main>
        <Sections />
      </main>
    </LanguageProvider>
  );
}
