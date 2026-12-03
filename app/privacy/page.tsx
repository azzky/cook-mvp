import LegalPage from "@/components/LegalPage";
import legalContent from "@/lib/legal-content.json";

export const metadata = {
  title: `${legalContent.privacy.title} - Cook&Eat`,
  description: "Informationen zur Bearbeitung von Personendaten bei Cook&Eat.",
};

export default function PrivacyPage() {
  return <LegalPage document={legalContent.privacy} />;
}
