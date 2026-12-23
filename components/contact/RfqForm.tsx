"use client";

import { useEffect, useState, type FormEvent } from "react";
import { site } from "@/lib/company";
import { categories, productsIn, products } from "@/lib/products";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Name = "name" | "company" | "email" | "phone" | "destination" | "product" | "quantity" | "message";
type Status = { state: "idle" | "sending" | "success" | "draft" | "error" };

const labels: Record<Name, string> = {
  name: "Full name", company: "Company name", email: "Business email", phone: "Phone / WhatsApp",
  destination: "Destination country / port", product: "Product of interest", quantity: "Estimated quantity", message: "Message / packaging requirements",
};
const required: Name[] = ["name", "company", "email", "destination", "product", "message"];

function validate(values: Record<Name, string>) {
  const errors: Partial<Record<Name, string>> = {};
  for (const n of required) if (!values[n].trim()) errors[n] = `Enter ${labels[n].toLowerCase()}.`;
  if (errors.product) errors.product = "Choose a product.";
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) errors.email = "Enter an email address like name@company.com.";
  return errors;
}

const empty: Record<Name, string> = { name: "", company: "", email: "", phone: "", destination: "", product: "", quantity: "", message: "" };

export default function RfqForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (slug && (slug === "other" || products.some((p) => p.slug === slug))) setValues((v) => ({ ...v, product: slug }));
  }, []);

  const set = (n: Name, value: string) => {
    setValues((v) => ({ ...v, [n]: value }));
    setErrors((e) => ({ ...e, [n]: undefined }));
    if (status.state !== "sending") setStatus({ state: "idle" });
  };

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.state === "sending") return;
    const form = e.currentTarget;
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(labels).find((n) => found[n as Name]);
    if (first) return (form.elements.namedItem(first) as HTMLElement).focus();
    if (new FormData(form).get("_gotcha")) return;

    const productName = products.find((p) => p.slug === values.product)?.name ?? "Other";
    const entries = (Object.keys(labels) as Name[]).map((n) => [labels[n], n === "product" ? productName : values[n].trim()]);

    if (!endpoint) {
      const body = entries.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Quote request: ${productName}`)}&body=${encodeURIComponent(body)}`;
      return setStatus({ state: "draft" });
    }

    setStatus({ state: "sending" });
    const data = new FormData();
    for (const [k, v] of entries) data.append(k, v);
    data.append("_replyto", values.email.trim());
    try {
      const res = await fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(20000) });
      if (!res.ok) throw new Error(String(res.status));
      setValues(empty);
      setStatus({ state: "success" });
    } catch {
      setStatus({ state: "error" });
    }
  }

  const props = (n: Name) => ({
    id: n, name: n, value: values[n], className: "control",
    required: required.includes(n), "aria-invalid": Boolean(errors[n]), "aria-describedby": errors[n] ? `${n}-error` : undefined,
    onChange: (e: { target: { value: string } }) => set(n, e.target.value),
  });

  const field = (n: Name, control: React.ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={n} className="text-sm font-semibold">{labels[n]}{!required.includes(n) && <span className="font-normal text-muted"> (optional)</span>}</label>
      {control}
      {errors[n] && <p id={`${n}-error`} className="mt-1 text-sm font-semibold text-[#a12612]">{errors[n]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {field("name", <input {...props("name")} autoComplete="name" />)}
      {field("company", <input {...props("company")} autoComplete="organization" />)}
      {field("email", <input {...props("email")} type="email" autoComplete="email" />)}
      {field("phone", <input {...props("phone")} type="tel" autoComplete="tel" />)}
      {field("destination", <input {...props("destination")} />)}
      {field("product", (
        <select {...props("product")}>
          <option value="">Choose a product</option>
          {categories.map((c) => <optgroup key={c.id} label={c.name}>{productsIn(c.id).map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}</optgroup>)}
          <option value="other">Other</option>
        </select>
      ))}
      {field("quantity", <input {...props("quantity")} />, true)}
      {field("message", <textarea {...props("message")} rows={6} />, true)}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full disabled:opacity-60 sm:w-auto" disabled={status.state === "sending"}>
          {status.state === "sending" ? "Sending…" : endpoint ? "Send enquiry" : "Prepare email enquiry"}
        </button>
        {!endpoint && <p className="mt-3 text-sm text-muted">This opens a draft in your email app. Nothing is sent until you send it there.</p>}
        <div role="status" className="mt-4 font-semibold">
          {status.state === "success" && <p>Your enquiry has been sent.</p>}
          {status.state === "draft" && <p>We asked your email app to open a draft. It has not been sent yet. If nothing opened, write to {site.email}.</p>}
          {status.state === "error" && <p className="text-[#a12612]">Your enquiry was not sent. Try again, or email {site.email}. Your entries are still here.</p>}
        </div>
        <noscript><p>The form needs JavaScript. Email {site.email} instead.</p></noscript>
      </div>
    </form>
  );
}
