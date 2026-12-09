import type { APIRoute } from "astro";
import nodemailer from "nodemailer";

export const prerender = false;

const env = (k: string) => (process.env[k] ?? (import.meta.env as Record<string, string>)[k] ?? "").trim();
const limpia = (v: unknown, max: number) => String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Límite sencillo por IP: 5 envíos cada 10 minutos.
const intentos = new Map<string, number[]>();
function limitado(ip: string) {
  const ahora = Date.now();
  const l = (intentos.get(ip) ?? []).filter((t) => ahora - t < 600_000);
  l.push(ahora);
  intentos.set(ip, l);
  return l.length > 5;
}

const json = (o: object, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { "Content-Type": "application/json" } });

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let d: Record<string, unknown>;
  try { d = await request.json(); } catch { return json({ ok: false }, 400); }

  if (d._honey) return json({ ok: true }); // bot: se ignora en silencio
  if (limitado(clientAddress ?? "x")) return json({ ok: false }, 429);

  const nombre = limpia(d.nombre, 80), correo = limpia(d.correo, 120), whatsapp = limpia(d.whatsapp, 20);
  const negocio = limpia(d.negocio, 120), reto = String(d.reto ?? "").trim().slice(0, 1000);
  if (!nombre || !negocio || !reto || d.privacidad !== true) return json({ ok: false }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return json({ ok: false }, 400);
  if (whatsapp.replace(/\D/g, "").length !== 10) return json({ ok: false }, 400);

  const host = env("SMTP_HOST"), user = env("SMTP_USER"), pass = env("SMTP_PASS");
  if (!host || !user || !pass) { console.error("SMTP sin configurar"); return json({ ok: false }, 500); }
  const port = Number(env("SMTP_PORT") || 465);
  const destino = env("MAIL_TO") || "marketing@disenartemx.com";

  const filas: [string, string][] = [["Nombre", nombre], ["Correo", correo], ["WhatsApp", whatsapp], ["Negocio", negocio], ["Lo que más lo frena", reto], ["Aceptó aviso de privacidad", "Sí"]];
  try {
    const tr = nodemailer.createTransport({ host, port, secure: port === 465, auth: { user, pass } });
    await tr.sendMail({
      from: `"Punto de Quiebre (sitio web)" <${env("MAIL_FROM") || user}>`,
      to: destino,
      replyTo: `"${nombre.replace(/"/g, "")}" <${correo}>`,
      subject: `Nueva solicitud de diagnóstico · ${nombre}`,
      text: filas.map(([k, v]) => `${k}: ${v}`).join("\n"),
      html: `<table cellpadding="8" style="font-family:Arial,sans-serif;border-collapse:collapse">${filas.map(([k, v]) => `<tr><th align="left" style="border:1px solid #ddd;background:#f6f6f6">${k}</th><td style="border:1px solid #ddd">${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`,
    });
    return json({ ok: true });
  } catch (e) {
    console.error("Error SMTP:", e);
    return json({ ok: false }, 502);
  }
};
