const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(opened));
  menuBtn.textContent = opened ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.reportValidity()) return;
  const d = new FormData(form);
  const subject = encodeURIComponent("Enquiry for Chandra Kumari Khaja Ghar");
  const body = encodeURIComponent(
`Namaste,

I have an enquiry for Chandra Kumari Khaja Ghar.

Name: ${d.get("name")}
Phone: ${d.get("phone")}
Enquiry: ${d.get("topic")}
Message: ${d.get("message") || "Not provided"}

Thank you.`
  );
  document.getElementById("formStatus").textContent =
    "Your email app will open when a verified business email is configured.";
  // No email address was supplied by the business, so do not send to an invented address.
  alert("Please contact the business directly to submit this enquiry. The website owner should add a verified phone number or email address to activate online enquiries.");
});
