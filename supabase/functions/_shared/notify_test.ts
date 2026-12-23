import { assert, assertEquals } from "https://deno.land/std@0.224.0/assert/mod.ts";
import {
  buildApplicantConfirmation,
  buildApplicationAdminNotice,
  buildContactNotification,
  sendBrevoEmail,
  SENDER_EMAIL,
  STAFF_EMAIL,
} from "./notify.ts";

const visitor = {
  name: "Ann <b>Lee</b>\r\nBcc: x@evil.test",
  email: "ann@example.com",
  phone: "555 <script>",
  subject: "Hello\nX-Injected: 1 <i>",
  message: "Line 1\n<img src=x onerror=alert(1)> & \"quotes\"",
};

Deno.test("contact notice: staff recipient, non-recipient sender, reply-to visitor, no cc/bcc", () => {
  const e = buildContactNotification(visitor) as Record<string, unknown> & ReturnType<typeof buildContactNotification>;
  assertEquals(e.to, [{ email: STAFF_EMAIL, name: "SAF Admin" }]);
  assertEquals(STAFF_EMAIL, "admin@pgacoachonline.com");
  assertEquals(e.sender, { name: "SAF Website", email: "info@gpghouston.com" });
  assert((SENDER_EMAIL as string) !== (STAFF_EMAIL as string));
  assert(e.sender.email !== visitor.email);
  assertEquals(e.replyTo?.email, "ann@example.com");
  assertEquals(e.cc, undefined);
  assertEquals(e.bcc, undefined);
});

Deno.test("contact notice: subject format and control characters stripped", () => {
  const e = buildContactNotification(visitor);
  assert(e.subject.startsWith("[SAF Contact] Hello X-Injected: 1 <i> from Ann "));
  // deno-lint-ignore no-control-regex
  assert(!/[\u0000-\u001F\u007F]/.test(e.subject));
  // deno-lint-ignore no-control-regex
  assert(!/[\u0000-\u001F\u007F]/.test(e.replyTo?.name ?? ""));
  assertEquals(buildContactNotification({ ...visitor, name: "Ann Lee", subject: "Scholarships" }).subject,
    "[SAF Contact] Scholarships from Ann Lee");
});

Deno.test("contact notice: every visitor field is HTML-escaped", () => {
  const html = buildContactNotification(visitor).htmlContent;
  assert(!html.includes("<b>Lee</b>"));
  assert(!html.includes("<script>"));
  assert(!html.includes("<img"));
  assert(!html.includes("<i>"));
  assert(html.includes("&lt;img src=x onerror=alert(1)&gt; &amp; &quot;quotes&quot;"));
  assert(html.includes("Line 1<br>"));
});

const app = {
  program: "scholarship",
  applicant_name: "Sam <u>Roe</u>",
  applicant_email: "sam@example.com",
  applicant_phone: "<b>1</b>",
  payload: { "school_<x>": "Rice <script>alert(1)</script>\nline2", list: ["<a>"], gpa: 3.5 },
};

Deno.test("application admin notice: recipient, sender, reply-to, subject, escaping", () => {
  const e = buildApplicationAdminNotice(app) as Record<string, unknown> & ReturnType<typeof buildApplicationAdminNotice>;
  assertEquals(e.to, [{ email: STAFF_EMAIL, name: "SAF Admin" }]);
  assertEquals(e.sender, { name: "SAF Website", email: SENDER_EMAIL });
  assertEquals(e.replyTo?.email, "sam@example.com");
  assertEquals(e.cc, undefined);
  assertEquals(e.bcc, undefined);
  assertEquals(e.subject, "[SAF Application] New Scholarship & Mentorship Application from Sam <u>Roe</u>");
  assert(!e.htmlContent.includes("<script>"));
  assert(!e.htmlContent.includes("<u>"));
  assert(!e.htmlContent.includes("<b>1</b>"));
  assert(!e.htmlContent.includes("<x>"));
  assert(!e.htmlContent.includes("<a>"));
  assert(e.htmlContent.includes("&lt;script&gt;alert(1)&lt;/script&gt;<br>line2"));
  assert(e.htmlContent.includes("3.5"));
});

Deno.test("applicant confirmation: goes to applicant from the SAF sender, no reply-to change", () => {
  const e = buildApplicantConfirmation(app);
  assertEquals(e.to[0].email, "sam@example.com");
  assertEquals(e.sender, { name: "Student Athlete Foundation", email: SENDER_EMAIL });
  assertEquals(e.replyTo, undefined);
  assertEquals(e.subject, "SAF Application Received — Scholarship & Mentorship");
});

Deno.test("send failure never throws and logs no visitor data", async () => {
  const logged: string[] = [];
  const orig = console.error;
  console.error = (...a: unknown[]) => { logged.push(a.map(String).join(" ")); };
  try {
    const failing = (() => Promise.resolve(new Response(
      JSON.stringify({ code: "invalid_parameter", message: "bad ann@example.com Ann Lee" }), { status: 400 },
    ))) as typeof fetch;
    const throwing = (() => Promise.reject(new TypeError("fetch failed for ann@example.com"))) as typeof fetch;
    const e = buildContactNotification({ ...visitor, name: "Ann Lee" });
    assertEquals(await sendBrevoEmail("k", e, "submit-contact", failing), false);
    assertEquals(await sendBrevoEmail("k", e, "submit-contact", throwing), false);
  } finally {
    console.error = orig;
  }
  assertEquals(logged.length, 2);
  for (const line of logged) {
    assert(!line.includes("ann@example.com"));
    assert(!line.includes("Ann"));
  }
  assert(logged[0].includes("status 400") && logged[0].includes("invalid_parameter"));
});

Deno.test("send success posts the built email once", async () => {
  const calls: { url: string; body: Record<string, unknown> }[] = [];
  const ok = ((url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(String(init.body)) });
    return Promise.resolve(new Response("{}", { status: 201 }));
  }) as unknown as typeof fetch;
  assertEquals(await sendBrevoEmail("k", buildContactNotification(visitor), "submit-contact", ok), true);
  assertEquals(calls.length, 1);
  assert(calls[0].url.endsWith("/smtp/email"));
  assertEquals((calls[0].body.replyTo as { email: string }).email, "ann@example.com");
});
