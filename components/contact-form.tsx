"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getWhatsAppUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  message: z.string().min(5, "Please enter a short message"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

async function submitContactRequest(data: ContactFormValues) {
  const text = `Assalam o Alaikum,\nName: ${data.name}\nPhone: ${data.phone}\nMessage: ${data.message}`;
  window.open(getWhatsAppUrl(text), "_blank", "noopener,noreferrer");
}

export function ContactForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", message: "" },
  });

  const onSubmit = async (values: ContactFormValues) => {
    await submitContactRequest(values);
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4 rounded-md border border-hairline bg-white p-6 sm:p-8"
      noValidate
    >
      <h2 className="font-serif text-2xl font-medium text-ink">
        Send an Enquiry
      </h2>
      <p className="text-sm text-muted-warm">
        Your message opens directly in WhatsApp with {`Syed Mubashar`}.
      </p>

      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
        >
          Your Name *
        </label>
        <Input
          id="contact-name"
          placeholder="Your full name"
          className="mt-1.5"
          {...register("name")}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-phone"
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
        >
          Phone / WhatsApp *
        </label>
        <Input
          id="contact-phone"
          type="tel"
          placeholder="03XX XXXXXXX"
          className="mt-1.5"
          {...register("phone")}
        />
        {errors.phone && (
          <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
        >
          Message *
        </label>
        <Textarea
          id="contact-message"
          placeholder="Tell us what you are looking to buy, rent, or sell in DHA..."
          className="mt-1.5"
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-700">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="whatsapp"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Message on WhatsApp</span>
      </Button>

      {submitted && (
        <p className="text-center text-xs text-muted-warm">
          WhatsApp opened with your enquiry.
        </p>
      )}
    </form>
  );
}
