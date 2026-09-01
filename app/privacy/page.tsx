import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Privacy Policy - Cook&Eat",
  description: "Cook&Eat privacy policy and data protection information.",
};

export default function PrivacyPage() {
  return (
      <section className="mx-auto max-w-(--element-wide) px-4 pt-4 pb-8 md:px-6 md:pt-14 md:pb-14">
    <Breadcrumbs
      items={[
        { href: "/", label: "Startseite" },
        { label: "Privacy Policy" },
      ]}
    />
      <h1 className="font-lora mb-6 text-4xl font-bold text-[#16231B]">
        Privacy Policy
      </h1>
      <p className="text-[#6d746f]">
        This page is coming soon. Our Privacy Policy will be published here shortly.
      </p>
      </section>
  );
}
