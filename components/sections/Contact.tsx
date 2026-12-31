"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { categories, contact, Inquiry } from "@/lib/schema";
import { profile as p } from "@/data/portfolio";
import { Resume, Github } from "../ui/Common";
import { Button } from "../ui/button";
import { Copy, Mail, Phone, SquareArrowOutUpRight } from "lucide-react";
const labels = {
  name: "Full name",
  email: "Email address",
  subject: "Subject",
  project: "Project type",
  message: "Message",
};
export default function Contact({
  ready,
  service,
}: {
  ready: boolean;
  service: string;
}) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<Inquiry>({ resolver: zodResolver(contact) });
  const [message, notify] = useState("");
  const [copyFeedback, setCopyFeedback] = useState("");
  useEffect(() => {
    if (service) setValue("project", service);
  }, [service, setValue]);
  async function submit(d: Inquiry) {
    notify("");
    if (!ready) {
      const url = URL.createObjectURL(
        new Blob(
          [[d.name, d.email, d.subject, d.project, d.message].join("\n\n")],
          { type: "text/plain" },
        ),
      );
      const a = document.createElement("a");
      a.href = url;
      a.download = "inquiry.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      notify("Draft saved locally. No email was sent.");
      return;
    }
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      notify((await res.json()).message);
      if (res.ok) reset();
    } catch {
      notify("Connection failed. Please retry.");
    }
  }
  return (
    <div className="contact">
      <div className="flex flex-col items-start gap-5">
        <a href={p.github} className="flex items-center gap-2">
          <Github /> GitHub ↗
        </a>
        {p.linkedin ? (
          <a href={p.linkedin}>
            <SquareArrowOutUpRight size={20} /> LinkedIn
          </a>
        ) : (
          <span>LinkedIn · Pending</span>
        )}
        {p.email ? (
          <>
            <a href={"mailto:" + p.email}>
              <Mail size={20} />
              {p.email}
            </a>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(p.email);
                  setCopyFeedback("Email copied.");
                } catch {
                  setCopyFeedback("Select the address to copy manually.");
                }
              }}
            >
              <Copy size={19} /> Copy email
            </button>
            <span role="status">{copyFeedback}</span>
          </>
        ) : (
          <span>Email · Pending</span>
        )}
        {p.phone && (
          <a href={"tel:" + p.phone}>
            <Phone size={20} />
            {p.phone}
          </a>
        )}
        <Resume />
      </div>
      <form
        className="panel grid gap-5"
        onSubmit={handleSubmit(submit, () =>
          requestAnimationFrame(() =>
            document.getElementById("contact-errors")?.focus(),
          ),
        )}
        noValidate
      >
        {Object.keys(errors).length > 1 && (
          <div id="contact-errors" tabIndex={-1}>
            Check these fields
            <div className="flex flex-wrap gap-x-4">
              {Object.entries(labels)
                .filter(([key]) => errors[key as keyof Inquiry])
                .map(([key, label]) => (
                  <a
                    className="underline py-2"
                    key={key}
                    href={"#field-" + key}
                  >
                    {label}
                  </a>
                ))}
            </div>
          </div>
        )}
        {(["name", "email", "subject", "project", "message"] as const).map(
          (k) => {
            const attrs = {
              id: "field-" + k,
              "aria-invalid": Boolean(errors[k]),
              "aria-describedby": errors[k] ? "error-" + k : undefined,
            };
            return (
              <label key={k} htmlFor={attrs.id}>
                {labels[k]}
                {k === "project" ? (
                  <select {...attrs} {...register(k)} required defaultValue="">
                    <option value="">Choose a project type</option>
                    {categories.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : k === "message" ? (
                  <textarea {...attrs} rows={5} required {...register(k)} />
                ) : (
                  <input
                    {...attrs}
                    autoComplete={k === "subject" ? "off" : k}
                    required
                    type={k === "email" ? "email" : "text"}
                    {...register(k)}
                  />
                )}
                {errors[k] && (
                  <span id={"error-" + k} role="alert">
                    {errors[k]?.message}
                  </span>
                )}
              </label>
            );
          },
        )}
        <input
          hidden
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
        {!ready && (
          <p>
            Save a draft and send it from your email app to {p.email}.
          </p>
        )}
        <Button disabled={isSubmitting}>
          {isSubmitting
            ? "Sending…"
            : ready
              ? "Send message"
              : "Download draft"}
        </Button>
        <div role="status">{message}</div>
      </form>
    </div>
  );
}
