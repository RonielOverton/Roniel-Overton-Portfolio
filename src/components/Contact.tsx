import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="bg-back">
      <div className="wrap grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
      <div>
        <h2 className="text-4xl sm:text-5xl">Contact</h2>
        <p className="mt-4 max-w-sm text-lg">
          Have a role or a project in mind? Send me a message, or write to{" "}
          <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>
      <ContactForm />
      </div>
    </section>
  );
}
