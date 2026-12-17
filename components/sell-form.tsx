"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getWhatsAppUrl } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WhatsAppIcon } from "@/components/whatsapp-icon";

const sellSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  propertyType: z.string().min(1, "Please select a property type"),
  location: z.string().min(2, "Please enter sector / area"),
  expectedPrice: z.string().optional(),
  message: z.string().optional(),
});

type SellFormValues = z.infer<typeof sellSchema>;

/**
 * Structured handler: currently redirects to WhatsApp with a prefilled message.
 * Can be swapped to POST to an API endpoint later without changing the form UI.
 */
async function submitSellRequest(data: SellFormValues) {
  const lines = [
    `Assalam o Alaikum, I would like to list my property with WAM Builders & Realtors.`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Property Type: ${data.propertyType}`,
    `Location: ${data.location}`,
    data.expectedPrice ? `Expected Demand: ${data.expectedPrice}` : null,
    data.message ? `Details: ${data.message}` : null,
  ].filter(Boolean);

  const url = getWhatsAppUrl(lines.join("\n"));
  window.open(url, "_blank", "noopener,noreferrer");
}

export function SellForm() {
  const [submitted, setSubmitted] = React.useState(false);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SellFormValues>({
    resolver: zodResolver(sellSchema),
    defaultValues: {
      name: "",
      phone: "",
      propertyType: "House",
      location: "",
      expectedPrice: "",
      message: "",
    },
  });

  const onSubmit = async (values: SellFormValues) => {
    await submitSellRequest(values);
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-md border border-hairline bg-white p-6 sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="sell-name"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
          >
            Your Name *
          </label>
          <Input
            id="sell-name"
            placeholder="e.g. Tariq Mahmood"
            className="mt-1.5"
            {...register("name")}
          />
          {errors.name && (
            <p className="mt-1 text-xs text-red-700">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="sell-phone"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
          >
            Phone / WhatsApp *
          </label>
          <Input
            id="sell-phone"
            type="tel"
            placeholder="03XX XXXXXXX"
            className="mt-1.5"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-700">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="sell-type"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
          >
            Property Type *
          </label>
          <div className="mt-1.5">
            <Controller
              name="propertyType"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="sell-type">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="House">House</SelectItem>
                    <SelectItem value="Plot">Plot</SelectItem>
                    <SelectItem value="Commercial">Commercial</SelectItem>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                    <SelectItem value="Rental">Rental Property</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          {errors.propertyType && (
            <p className="mt-1 text-xs text-red-700">
              {errors.propertyType.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="sell-location"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
          >
            Location / Sector *
          </label>
          <Input
            id="sell-location"
            placeholder="e.g. Sector B, DHA Phase 2"
            className="mt-1.5"
            {...register("location")}
          />
          {errors.location && (
            <p className="mt-1 text-xs text-red-700">
              {errors.location.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="sell-price"
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
        >
          Expected Demand (Optional)
        </label>
        <Input
          id="sell-price"
          placeholder="e.g. PKR 12.5 Crore"
          className="mt-1.5"
          {...register("expectedPrice")}
        />
      </div>

      <div>
        <label
          htmlFor="sell-message"
          className="block text-xs font-medium uppercase tracking-[0.12em] text-ink"
        >
          Property Details (Optional)
        </label>
        <Textarea
          id="sell-message"
          placeholder="Size in Marla/Kanal, corner or park-facing, bedrooms, etc."
          className="mt-1.5"
          {...register("message")}
        />
      </div>

      <Button
        type="submit"
        variant="whatsapp"
        size="lg"
        disabled={isSubmitting}
        className="w-full"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Send Details via WhatsApp</span>
      </Button>

      {submitted && (
        <p className="text-center text-xs text-muted-warm">
          WhatsApp opened with your property details. You can also call{" "}
          0331 4111145 directly.
        </p>
      )}
    </form>
  );
}
