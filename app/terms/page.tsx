import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
  title: "Terms & Conditions - Cook&Eat",
  description: "Cook&Eat terms and conditions of service.",
};

export default function TermsPage() {
  return (
      <section className="mx-auto max-w-(--element-wide) px-4 pt-4 pb-8 md:px-6 md:pt-14 md:pb-14">
      <Breadcrumbs
        items={[
          { href: "/", label: "Startseite" },
          { label: "Terms & Conditions" },
        ]}
      />
      <h1 className="font-lora mb-6 text-4xl font-bold text-[#16231B]">
        Terms &amp; Conditions
      </h1>
      <p className="text-[#6d746f]">
        This page is coming soon. Our Terms &amp; Conditions will be published here shortly.
      </p>
      </section>
  );
}
