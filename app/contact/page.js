import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="Questions, feedback or ideas? Send us a message."
      />
      <div className="mx-auto max-w-2xl px-4 py-8">
        <ContactForm />
      </div>
    </div>
  );
}