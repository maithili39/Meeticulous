import { live } from "./shared";

const testimonials = {
  arjun: {
    name: "Arjun Ravi",
    role: "Performance marketer",
    quote:
      "Picked it because 0% commission — I charge for audits and Meeticulous doesn't take a cut of my work.",
    source: live + "/wall-of-love",
  },
};

export function Testimonial({ id }: { id: keyof typeof testimonials }) {
  const { name, role, quote, source } = testimonials[id];
  return (
    <figure className="host-quote">
      <blockquote>{quote}</blockquote>
      <figcaption>
        <strong>{name}</strong> · {role} <a href={source}>Wall of Love ↗</a>
      </figcaption>
    </figure>
  );
}
