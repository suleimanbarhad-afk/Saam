"use client";

import { FormEvent, useState } from "react";
import { validateContact } from "@/lib/contact-validation";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [notice, setNotice] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setNotice("Please correct the highlighted fields.");
      return;
    }

    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");
    const mailto = `mailto:placeholder@example.com?subject=${encodeURIComponent(
      values.subject.trim(),
    )}&body=${encodeURIComponent(body)}`;

    setNotice(
      "Your email application will open with the message prepared. Nothing is submitted by this website.",
    );
    window.location.href = mailto;
  }

  function updateField(field: keyof FormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  return (
    <form className="mt-10 max-w-2xl" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        {([
          ["name", "Full name", "text", "Your full name"],
          ["email", "Email address", "email", "you@example.com"],
        ] as const).map(([field, label, type, placeholder]) => (
          <div key={field}>
            <label
              htmlFor={field}
              className="mb-2 block text-sm font-medium text-zinc-300"
            >
              {label}
            </label>
            <input
              id={field}
              name={field}
              type={type}
              value={values[field]}
              onChange={(event) => updateField(field, event.target.value)}
              placeholder={placeholder}
              aria-invalid={Boolean(errors[field])}
              aria-describedby={errors[field] ? `${field}-error` : undefined}
              className="h-11 w-full rounded-md border border-white/8 bg-card px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-violet-400/50"
            />
            {errors[field] && (
              <p id={`${field}-error`} className="mt-2 text-xs text-red-400">
                {errors[field]}
              </p>
            )}
          </div>
        ))}
      </div>

      {(["subject", "message"] as const).map((field) => (
        <div key={field} className="mt-5">
          <label
            htmlFor={field}
            className="mb-2 block text-sm font-medium text-zinc-300"
          >
            {field === "subject" ? "Subject" : "Message"}
          </label>
          {field === "message" ? (
            <textarea
              id={field}
              name={field}
              rows={6}
              value={values[field]}
              onChange={(event) => updateField(field, event.target.value)}
              placeholder="Tell me about a project or opportunity."
              aria-invalid={Boolean(errors[field])}
              aria-describedby={errors[field] ? `${field}-error` : undefined}
              className="w-full resize-y rounded-md border border-white/8 bg-card px-3 py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-violet-400/50"
            />
          ) : (
            <input
              id={field}
              name={field}
              type="text"
              value={values[field]}
              onChange={(event) => updateField(field, event.target.value)}
              placeholder="Project, collaboration, or question"
              aria-invalid={Boolean(errors[field])}
              aria-describedby={errors[field] ? `${field}-error` : undefined}
              className="h-11 w-full rounded-md border border-white/8 bg-card px-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-violet-400/50"
            />
          )}
          {errors[field] && (
            <p id={`${field}-error`} className="mt-2 text-xs text-red-400">
              {errors[field]}
            </p>
          )}
        </div>
      ))}

      {notice && (
        <p
          role="status"
          className="mt-5 rounded-md border border-white/8 bg-card px-4 py-3 text-sm text-zinc-400"
        >
          {notice}
        </p>
      )}

      <button
        type="submit"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-md bg-violet-500 px-5 text-sm font-medium text-white transition-colors hover:bg-violet-400"
      >
        Prepare email
      </button>
    </form>
  );
}
