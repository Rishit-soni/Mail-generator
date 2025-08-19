function $(id) {
  return document.getElementById(id);
}
const toastEl = $("toast");
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.className = "toast show";
  setTimeout(() => (toastEl.className = "toast"), 2000);
}

function extractCompany(email) {
  const m = String(email || "")
    .trim()
    .match(/@([a-z0-9-]+)\./i);
  if (!m) return "Your Company";
  const raw = m[1].replace(/[-_]/g, " ");
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

function build({
  role,
  recipientEmail,
  mentionCompany,
  companyOverride,
  jobTitle,
  yourName,
  yourEmail,
  yourPhone,
}) {
  const company =
    (companyOverride && companyOverride.trim()) ||
    extractCompany(recipientEmail);
  const isAngular = role.toLowerCase() === "angular";
  const finalJob =
    jobTitle?.trim() ||
    (isAngular ? "Angular Developer" : "MEAN Stack Developer");

  const subject = mentionCompany
    ? `Application for ${finalJob} at ${company} – ${yourName}`
    : `Application for ${finalJob} – ${yourName}`;

  const bodyRole = isAngular
    ? `With 2 years of experience in frontend development using Angular, TypeScript, and modern UI frameworks, I am excited about the opportunity to contribute to your team.`
    : `With 2 years of experience in full-stack development using MongoDB, Express.js, Angular, and Node.js, I am excited about the opportunity to contribute to your team.`;

  const body = `Dear Hiring Team,

I hope you are doing well.

I am writing to express my interest in the ${finalJob} position ${
    mentionCompany ? "at " + company : ""
  }. ${bodyRole}

I have attached my resume for your review. I would welcome the opportunity to discuss how my skills and experience align with the role and your goals.

Thank you for your time and consideration. I look forward to hearing from you.

Warm regards,
${yourName}
${yourPhone}
${yourEmail}
https://www.linkedin.com/in/rishit-rajpara/`;

  const wa = `Hi ${company} Team,
This is ${yourName}. I came across your job posting for ${finalJob}.
I have 2 years of experience in ${
    isAngular ? "Angular" : "MEAN stack"
  } development.
Could you please share more details about this role?
Thanks!`;

  return { subject, body, wa };
}

function generate(mode) {
  const role = [...document.querySelectorAll("input[name='role']")].find(
    (r) => r.checked
  ).value;
  const mentionCompany = $("mentionCompany").checked;
  const data = {
    role,
    recipientEmail: $("recipientEmail").value,
    mentionCompany,
    companyOverride: $("companyOverride").value,
    jobTitle: $("jobTitle").value,
    yourName: $("yourName").value,
    yourEmail: $("yourEmail").value,
    yourPhone: $("yourPhone").value,
  };
  if (!data.recipientEmail) {
    toast("Enter HR email");
    return;
  }
  const { subject, body, wa } = build(data);
  $("subjectOut").value = subject;
  $("bodyOut").value = mode === "email" ? body : "";
  $("waOut").value = mode === "whatsapp" ? wa : "";
  toast(mode === "email" ? "Email generated" : "WhatsApp generated");
}

$("buildEmail").addEventListener("click", () => generate("email"));
$("buildWhatsApp").addEventListener("click", () => generate("whatsapp"));

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = $(btn.dataset.copy);
    target.select();
    document.execCommand("copy");
    toast("Copied!");
  });
});
