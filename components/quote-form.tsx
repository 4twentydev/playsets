"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type ReactNode, useActionState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { quoteSchema } from "@/lib/validators";
import { type QuoteFormState, submitQuote } from "@/server/quote";

type QuoteValues = z.infer<typeof quoteSchema>;

const initialState: QuoteFormState = {
  ok: false,
  message: "",
};

export function QuoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction, pending] = useActionState(
    submitQuote,
    initialState,
  );
  const {
    register,
    formState: { errors },
    reset,
  } = useForm<QuoteValues>({
    resolver: zodResolver(quoteSchema),
  });

  useEffect(() => {
    if (state.ok) {
      reset();
      formRef.current?.reset();
    }
  }, [reset, state.ok]);

  const fieldError = (name: keyof QuoteValues) =>
    errors[name]?.message ?? state.errors?.[name]?.[0];

  return (
    <form
      ref={formRef}
      action={formAction}
      className="grid gap-5 rounded-2xl border border-border bg-card/75 p-6 shadow-xl"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={fieldError("name")}>
          <Input
            {...register("name")}
            id="name"
            name="name"
            placeholder="Your name"
          />
        </Field>
        <Field id="email" label="Email" error={fieldError("email")}>
          <Input
            {...register("email")}
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Phone" error={fieldError("phone")}>
          <Input
            {...register("phone")}
            id="phone"
            name="phone"
            placeholder="Optional"
          />
        </Field>
        <Field id="city" label="City" error={fieldError("city")}>
          <Input
            {...register("city")}
            id="city"
            name="city"
            placeholder="Denver"
          />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="service" label="Service" error={fieldError("service")}>
          <Select
            {...register("service")}
            id="service"
            name="service"
            defaultValue=""
          >
            <option value="" disabled>
              Choose a service
            </option>
            <option>Playset installation</option>
            <option>Yard-fit planning</option>
            <option>Playset repair</option>
            <option>Playset relocation</option>
            <option>Custom add-ons</option>
          </Select>
        </Field>
        <Field id="yardType" label="Yard type" error={fieldError("yardType")}>
          <Select
            {...register("yardType")}
            id="yardType"
            name="yardType"
            defaultValue=""
          >
            <option value="" disabled>
              Choose a yard type
            </option>
            <option>Small yard</option>
            <option>Sloped yard</option>
            <option>Narrow yard</option>
            <option>Odd-shaped yard</option>
            <option>Not sure yet</option>
          </Select>
        </Field>
      </div>
      <Field id="message" label="Project details" error={fieldError("message")}>
        <Textarea
          {...register("message")}
          id="message"
          name="message"
          placeholder="Tell us about slope, access, existing playset condition, measurements, and what you want to change."
        />
      </Field>
      {state.message ? (
        <p
          className={
            state.ok ? "text-sm text-emerald-300" : "text-sm text-destructive"
          }
        >
          {state.message}
        </p>
      ) : null}
      <Button type="submit" size="lg" disabled={pending}>
        {pending ? "Sending..." : "Get a Yard Fit Quote"}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-2 text-sm font-medium">
      <label htmlFor={id}>{label}</label>
      {children}
      {error ? (
        <span className="text-xs font-normal text-destructive">{error}</span>
      ) : null}
    </div>
  );
}
