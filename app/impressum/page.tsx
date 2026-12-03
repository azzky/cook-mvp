import LegalPage from "@/components/LegalPage";
import legalContent from "@/lib/legal-content.json";

export const metadata = {
  title: `${legalContent.impressum.title} - Cook&Eat`,
  description: "Anbieterin, Kontakt und rechtliche Hinweise zu Cook&Eat.",
};

export default function ImpressumPage() {
  return <LegalPage document={legalContent.impressum} />;
}