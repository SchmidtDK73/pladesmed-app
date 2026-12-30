// Pladesmeden Bjergby – tager imod bestillinger fra appen og sender dem til værkstedets mail.
// Ligger i værkstedets egen Google-konto. Se VEJLEDNING.md.

const MODTAGER = "pladesmeden.bjergby@gmail.com";
const MAKS_BILLEDER = 6;
const MAKS_BYTES = 10 * 1024 * 1024;
const FELTER = ["Navn", "Firma", "CVR", "Telefon", "Mail", "Bil", "Nummerplade", "Opgave", "Ønsket dato", "Beskrivelse"];

// Kør denne én gang i editoren: den beder om tilladelse og sender en prøvemail.
function proev() {
  sendBestilling({ id: "", felter: { Navn: "Prøve", Telefon: "12345678", Opgave: "Prøve fra vejledningen" }, billeder: [] });
}

// Åbnes adressen i en browser, vises denne tekst.
function doGet() {
  return ContentService.createTextOutput("Bestilling virker.");
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.faelde) return svar({ ok: true }); // robot: lad som om, og send intet
    sendBestilling(data);
    return svar({ ok: true });
  } catch (fejl) {
    console.error(fejl);
    return svar({ ok: false });
  }
}

function sendBestilling(data) {
  // Trykker kunden Send igen efter et afbrudt svar, sendes den samme bestilling ikke to gange
  const cache = CacheService.getScriptCache();
  const id = String(data.id || "").slice(0, 60);
  if (id && cache.get(id)) return;

  const f = {};
  FELTER.forEach((navn) => {
    const v = String((data.felter || {})[navn] || "").trim().slice(0, 4000);
    if (v) f[navn] = v;
  });
  if (!f.Navn || !f.Telefon) throw new Error("Navn eller telefon mangler");

  let bytes = 0;
  const vedhaeftet = (data.billeder || []).slice(0, MAKS_BILLEDER).map((b, i) => {
    const type = String(b.type);
    if (!/^image\/[a-z0-9.+-]+$/i.test(type) || /svg/i.test(type)) throw new Error("Ikke et billede");
    const indhold = Utilities.base64Decode(b.data);
    bytes += indhold.length;
    if (bytes > MAKS_BYTES) throw new Error("Billederne fylder for meget");
    const endelse = type.split("/")[1].toLowerCase().replace("jpeg", "jpg");
    return Utilities.newBlob(indhold, type, `billede-${i + 1}.${endelse}`);
  });
  f.Billeder = vedhaeftet.length ? `${vedhaeftet.length} vedhæftet` : "Ingen";

  const html = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])).replace(/\n/g, "<br>");
  const mail = {
    to: MODTAGER,
    name: "Pladesmeden-appen",
    subject: `Tidsbestilling: ${f.Opgave || ""} – ${f.Navn}`.replace(/\s+/g, " ").slice(0, 200),
    body: Object.keys(f).map((k) => `${k}: ${f[k]}`).join("\n"),
    htmlBody: `<table cellpadding="8" style="border-collapse:collapse;font-family:sans-serif">${Object.keys(f)
      .map((k) => `<tr><td style="border:1px solid #ccc"><b>${k}</b></td><td style="border:1px solid #ccc">${html(f[k])}</td></tr>`).join("")}</table>`,
    attachments: vedhaeftet,
  };
  if (/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(f.Mail || "")) mail.replyTo = f.Mail; // "Svar" går til kunden
  MailApp.sendEmail(mail);
  if (id) cache.put(id, "1", 21600);
}

function svar(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
