import LegalPage from "@/components/LegalPage";
import legalContent from "@/lib/legal-content.json";

export const metadata = {
  title: `${legalContent.terms.title} - Cook&Eat`,
  description: legalContent.terms.title + " von Cook&Eat.",
};

export default function TermsPage() {
  return <LegalPage document={legalContent.terms} />;
}
