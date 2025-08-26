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

// Your fixed details
const yourName = "Rishit Rajpara";
const yourEmail = "rishitrajpara@gmail.com";
const yourPhone = "+91-83203 14737";
const yourLinkedIn = "https://www.linkedin.com/in/rishit-rajpara/";

function build({
  role,
  recipientEmail,
  recipientName,
  mentionCompany,
  companyOverride,
  jobTitle,
}) {
  const company =
    (companyOverride && companyOverride.trim()) ||
    extractCompany(recipientEmail);
  const isAngular = role.toLowerCase() === "angular";
  const finalJob =
    jobTitle?.trim() ||
    (isAngular ? "Angular Developer" : "MEAN Stack Developer");
  const hrName = recipientName?.trim() || "[HR’s Name]";

  const resumeLink = isAngular
    ? "https://drive.google.com/file/d/15P9MuRLABSmfAwlM0BxN3lfWZXtoqBCC/view?usp=sharing"
    : "https://drive.google.com/file/d/1WmETaR2zNesFTApgUewxkYotsPDEp0Y_/view?usp=sharing";

  // Subject
  const subject = mentionCompany
    ? `Application for ${finalJob} at ${company} – ${yourName}`
    : `Application for ${finalJob} – ${yourName}`;

  // Email
  const bodyRole = isAngular
    ? `With 2 years of experience in frontend development using Angular, TypeScript, and modern UI frameworks, I am excited about the opportunity to contribute to your team.`
    : `With 2 years of experience in full-stack development using MongoDB, Express.js, Angular, and Node.js, I am excited about the opportunity to contribute to your team.`;

  const body = `Dear ${hrName},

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
${yourLinkedIn}
${resumeLink}`;

  // WhatsApp
  const wa = `Hi ${hrName},
This is ${yourName}. I came across your job posting for ${finalJob}.
I have 2 years of experience in ${
    isAngular ? "Angular" : "MEAN stack"
  } development.
Here is my resume: ${resumeLink}
Could you please share more details about this role?
Thanks!`;

  // LinkedIn General
  const liGeneral = isAngular
    ? `Hi ${hrName},

I hope you’re doing well. My name is ${yourName}, and I am an Angular Developer with 2 years of professional experience. I specialize in Angular, TypeScript, RxJS, and UI optimization, with hands-on experience in micro frontends, real-time applications, and Cypress testing.

I am currently exploring new opportunities where I can contribute my skills and grow further. Please find my resume here: ${resumeLink}

Looking forward to your response.

Thank you,
${yourName}
📧 ${yourEmail} | 📱 ${yourPhone}`
    : `Hi ${hrName},

I hope you’re doing well. My name is ${yourName}, and I am a MEAN Stack Developer with 2 years of professional experience. I specialize in Angular, Node.js, Express.js, and MongoDB, with expertise in building full-stack applications, micro frontends, and real-time features with WebSockets.

I am currently exploring new opportunities where I can contribute my skills and grow further. Please find my resume here: ${resumeLink}

Looking forward to your response.

Thank you,
${yourName}
📧 ${yourEmail} | 📱 ${yourPhone}`;

  // LinkedIn Specific
  const liSpecific = isAngular
    ? `Hi ${hrName},

I came across the Angular Developer role at ${company}, and I am very interested in this opportunity. With 2 years of experience as a Frontend Angular Developer at BotPro Solutions, I have worked on:

• Building scalable Angular applications and micro frontends  
• Implementing real-time features with WebSockets  
• Developing a custom UI library with Storybook for reusability  
• Optimizing performance and improving testing efficiency with Cypress CI  

I believe my background aligns well with the requirements of this role. Here is my resume for your review: ${resumeLink}

Looking forward to your response.

Best regards,
${yourName}
📧 ${yourEmail} | 📱 ${yourPhone}`
    : `Hi ${hrName},

I came across the MEAN Stack Developer role at ${company}, and I am very interested in this opportunity. With 2 years of experience as a MEAN Stack Developer at BotPro Solutions, I have worked on:

• Developing scalable full-stack applications using Angular, Node.js, Express.js, and MongoDB  
• Implementing micro frontends and modular architectures  
• Building real-time communication features with WebSockets  
• Optimizing backend APIs and ensuring efficient database design  

I believe my background aligns well with the requirements of this role. Here is my resume for your review: ${resumeLink}

Looking forward to your response.

Best regards,
${yourName}
📧 ${yourEmail} | 📱 ${yourPhone}`;

  return { subject, body, wa, liGeneral, liSpecific };
}

function generate(mode) {
  const role = [...document.querySelectorAll("input[name='role']")].find(
    (r) => r.checked
  ).value;
  const mentionCompany = $("mentionCompany").checked;
  const data = {
    role,
    recipientEmail: $("recipientEmail").value,
    recipientName: $("recipientName").value,
    mentionCompany,
    companyOverride: $("companyOverride").value,
    jobTitle: $("jobTitle").value,
  };
  if (!data.recipientEmail) {
    toast("Enter HR email");
    return;
  }
  const { subject, body, wa, liGeneral, liSpecific } = build(data);

  // Hide all
  [
    "subjectWrap",
    "bodyWrap",
    "waWrap",
    "liGeneralWrap",
    "liSpecificWrap",
  ].forEach((id) => $(id).classList.add("hidden"));

  if (mode === "email") {
    $("subjectOut").value = subject;
    $("bodyOut").value = body;
    $("subjectWrap").classList.remove("hidden");
    $("bodyWrap").classList.remove("hidden");
  } else if (mode === "whatsapp") {
    $("waOut").value = wa;
    $("waWrap").classList.remove("hidden");
  } else if (mode === "liGeneral") {
    $("liGeneralOut").value = liGeneral;
    $("liGeneralWrap").classList.remove("hidden");
  } else if (mode === "liSpecific") {
    $("liSpecificOut").value = liSpecific;
    $("liSpecificWrap").classList.remove("hidden");
  }

  toast("Generated " + mode);
}

$("buildEmail").addEventListener("click", () => generate("email"));
$("buildWhatsApp").addEventListener("click", () => generate("whatsapp"));
$("buildLiGeneral").addEventListener("click", () => generate("liGeneral"));
$("buildLiSpecific").addEventListener("click", () => generate("liSpecific"));

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = $(btn.dataset.copy);
    target.select();
    document.execCommand("copy");
    toast("Copied!");
  });
});
