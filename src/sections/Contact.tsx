import { useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { z } from "zod";
import { Send } from "lucide-react";
import SectionHeading, { Reveal } from "../components/SectionHeading";
import SocialLinks from "../components/SocialLinks";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10, "Write at least 10 characters."),
});

type Status = "idle" | "sending" | "sent" | "error";
const field = "w-full rounded-md border-[3px] border-ink bg-bg px-3 py-2 font-body outline-offset-2";

export default function Contact() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = schema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      parsed.error.issues.forEach((i) => { errs[String(i.path[0])] = i.message; });
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        { 
          name: parsed.data.name,
          email: parsed.data.email,
          message: parsed.data.message,
          title: "Portfolio Contact Form",
          time: new Date().toLocaleString(),
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      <SectionHeading num="05" lines={["Let's build", "something."]} />
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal>
          <p className="mb-6 max-w-sm text-lg text-muted">Got an internship, a project idea or just want to say hi? Send a message or use a link below.</p>
          <SocialLinks />
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="nb-card flex flex-col gap-4 p-6">
            {(["name", "email"] as const).map((n) => (
              <label key={n} className="font-mono text-sm font-bold capitalize">{n}
                <input name={n} type={n === "email" ? "email" : "text"} className={`${field} mt-1`} aria-invalid={!!errors[n]} />
                {errors[n] && <span role="alert" className="mt-1 block text-sm font-normal text-red-600">{errors[n]}</span>}
              </label>
            ))}
            <label className="font-mono text-sm font-bold">Message
              <textarea name="message" rows={5} className={`${field} mt-1`} aria-invalid={!!errors.message} />
              {errors.message && <span role="alert" className="mt-1 block text-sm font-normal text-red-600">{errors.message}</span>}
            </label>
            <button type="submit" disabled={status === "sending"} className="nb-btn self-start bg-brand text-white disabled:opacity-60">
              <Send size={16} /> {status === "sending" ? "Sending..." : "Send message"}
            </button>
            <p aria-live="polite" className="font-mono text-sm">
              {status === "sent" && "Message sent. I'll reply soon."}
              {status === "error" && "Couldn't send."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
