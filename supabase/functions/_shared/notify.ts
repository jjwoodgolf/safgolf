// Staff notification emails for the public forms (contact + program applications).
// Builders are pure so they can be tested without sending anything.

export const BREVO_API_URL = "https://api.brevo.com/v3";
export const STAFF_EMAIL = "admin@pgacoachonline.com";
// Active Brevo sender that is not the staff recipient's own address.
export const SENDER_EMAIL = "info@gpghouston.com";

export type BrevoEmail = {
  sender: { name: string; email: string };
  to: { email: string; name: string }[];
  replyTo?: { email: string; name?: string };
  subject: string;
  htmlContent: string;
};

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Escaped text with line breaks kept. */
export function escapeMultiline(value: unknown): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br>");
}

/** Removes control characters (incl. CR/LF) from subject and header values. */
export function headerSafe(value: unknown, max = 200): string {
  return String(value ?? "")
    // deno-lint-ignore no-control-regex
    .replace(/[\u0000-\u001F\u007F-\u009F\u2028\u2029]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function replyTo(email: string, name: string) {
  const cleanName = headerSafe(name, 100);
  return cleanName ? { email: headerSafe(email, 320), name: cleanName } : { email: headerSafe(email, 320) };
}

export type ContactSubmission = {
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
};

export function buildContactNotification(s: ContactSubmission): BrevoEmail {
  return {
    sender: { name: "SAF Website", email: SENDER_EMAIL },
    to: [{ email: STAFF_EMAIL, name: "SAF Admin" }],
    replyTo: replyTo(s.email, s.name),
    subject: headerSafe(`[SAF Contact] ${headerSafe(s.subject, 150)} from ${headerSafe(s.name, 100)}`, 300),
    htmlContent: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${escapeHtml(s.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(s.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(s.phone || "Not provided")}</p>
      <p><strong>Subject:</strong> ${escapeHtml(s.subject)}</p>
      <p><strong>Message:</strong></p>
      <p>${escapeMultiline(s.message)}</p>
    `,
  };
}

export const PROGRAM_TITLES: Record<string, string> = {
  scholarship: "Scholarship & Mentorship",
  veteran: "Veterans Clinic",
  junior_golf: "Junior Golf Program",
};

export function formatPayload(payload: Record<string, unknown>): string {
  return Object.entries(payload)
    .map(([k, v]) => {
      const label = k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      const text = v !== null && typeof v === "object" ? JSON.stringify(v) : String(v ?? "");
      return `<li><strong>${escapeHtml(label)}:</strong> ${escapeMultiline(text)}</li>`;
    })
    .join("");
}

export type Application = {
  program: string;
  applicant_name: string;
  applicant_email: string;
  applicant_phone?: string | null;
  payload: Record<string, unknown>;
};

export function buildApplicationAdminNotice(a: Application): BrevoEmail {
  const title = PROGRAM_TITLES[a.program] ?? "Program";
  return {
    sender: { name: "SAF Website", email: SENDER_EMAIL },
    to: [{ email: STAFF_EMAIL, name: "SAF Admin" }],
    replyTo: replyTo(a.applicant_email, a.applicant_name),
    subject: headerSafe(`[SAF Application] New ${title} Application from ${headerSafe(a.applicant_name, 100)}`, 300),
    htmlContent: `
      <h2>New Application Submission</h2>
      <p><strong>Program:</strong> ${escapeHtml(title)}</p>
      <p><strong>Name:</strong> ${escapeHtml(a.applicant_name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(a.applicant_email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(a.applicant_phone || "Not provided")}</p>
      <ul>${formatPayload(a.payload)}</ul>
    `,
  };
}

export function buildApplicantConfirmation(a: Application): BrevoEmail {
  const title = PROGRAM_TITLES[a.program] ?? "Program";
  const firstName = headerSafe(a.applicant_name, 200).split(" ")[0];
  return {
    sender: { name: "Student Athlete Foundation", email: SENDER_EMAIL },
    to: [{ email: a.applicant_email, name: headerSafe(a.applicant_name, 100) }],
    subject: `SAF Application Received — ${title}`,
    htmlContent: `
      <p>Hi ${escapeHtml(firstName)},</p>
      <p>We have received your application for the <strong>${escapeHtml(title)}</strong> program. A member of our team will review it and be in touch within 2-3 business days.</p>
      <p>Thank you for being part of the Student Athlete Foundation.</p>
      <p>— SAF Team</p>
    `,
  };
}

/**
 * Sends one email. Never throws; a failure is logged with the status and
 * provider error code only, never the visitor's details.
 */
export async function sendBrevoEmail(
  apiKey: string,
  email: BrevoEmail,
  label: string,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const res = await fetchImpl(`${BREVO_API_URL}/smtp/email`, {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(email),
    });
    if (res.ok) return true;
    let code = "unknown";
    try {
      const parsed = JSON.parse(await res.text());
      if (typeof parsed?.code === "string") code = headerSafe(parsed.code, 60);
    } catch (_) { /* body not JSON */ }
    console.error(`[${label}] email not sent: status ${res.status}, code ${code}`);
    return false;
  } catch (err) {
    console.error(`[${label}] email not sent: ${err instanceof Error ? err.name : "network error"}`);
    return false;
  }
}
