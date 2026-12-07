const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  navLinks.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenu();
});
document.getElementById("year").textContent = new Date().getFullYear();

function setupChoiceGroup(groupId, inputId) {
  const group = document.getElementById(groupId);
  const hiddenInput = document.getElementById(inputId);

  group.querySelectorAll(".choice").forEach(button => {
    button.addEventListener("click", () => {
      group.querySelectorAll(".choice").forEach(choice => {
        const selected = choice === button;
        choice.classList.toggle("active", selected);
        choice.setAttribute("aria-pressed", String(selected));
      });
      hiddenInput.value = button.dataset.value;
    });
  });
}

setupChoiceGroup("serviceChoices", "serviceValue");
setupChoiceGroup("budgetChoices", "budgetValue");

document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    const service = link.dataset.service;
    const choice = document.querySelector(`#serviceChoices [data-value="${service}"]`);
    if (choice) choice.click();
  });
});

const projectForm = document.getElementById("projectForm");
const formMessage = document.getElementById("formMessage");
const fallbackLink = document.getElementById("fallbackLink");
const submitButton = projectForm.querySelector('[type="submit"]');

projectForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (!projectForm.reportValidity()) return;

  const formData = new FormData(projectForm);
  formData.set("_subject", `New Project Enquiry - ${formData.get("businessName")}`);
  formData.set("_replyto", formData.get("email"));

  submitButton.disabled = true;
  fallbackLink.hidden = true;
  formMessage.className = "form-note";
  formMessage.textContent = "Sending your enquiry…";

  try {
    const response = await fetch("https://formsubmit.co/ajax/lmlabs96@gmail.com", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    });
    const result = await response.json();
    const succeeded = result.success === true || result.success === "true";
    if (!response.ok || !succeeded) throw new Error("Submission failed");

    projectForm.reset();
    document.querySelectorAll("#serviceChoices .choice, #budgetChoices .choice").forEach(button => {
      const isDefault = button.dataset.value === "Landing Page";
      button.classList.toggle("active", isDefault);
      button.setAttribute("aria-pressed", String(isDefault));
    });
    document.getElementById("serviceValue").value = "Landing Page";
    document.getElementById("budgetValue").value = "";
    formMessage.className = "form-note is-success";
    formMessage.textContent = "Thanks! Your enquiry was sent. We’ll be in touch soon.";
  } catch (error) {
    const details = Array.from(formData.entries())
      .filter(([name]) => !name.startsWith("_"))
      .map(([name, value]) => `${name}: ${value || "Not provided"}`)
      .join("\n");
    const subject = `New Project Enquiry - ${formData.get("businessName") || "Website project"}`;
    fallbackLink.href = `mailto:lmlabs96@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`;
    fallbackLink.hidden = false;
    formMessage.className = "form-note is-error";
    formMessage.textContent = "Online submission failed. Your details are still here—use the email link below to send the enquiry.";
  } finally {
    submitButton.disabled = false;
  }
});
