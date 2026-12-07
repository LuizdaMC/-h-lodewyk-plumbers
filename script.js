
document.addEventListener("DOMContentLoaded", () => {
    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const enquiryForm = document.getElementById("enquiry-form");

    if (enquiryForm) {
        const bookingDate = document.getElementById("enquiry-date");
        if (bookingDate) {
            const today = new Date();
            const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
                .toISOString()
                .split("T")[0];
            bookingDate.min = localToday;
        }

        enquiryForm.addEventListener("submit", event => {
            event.preventDefault();
            const formData = new FormData(enquiryForm);
            const message = [
                "Good day, I would like to request a plumbing booking.",
                `Name: ${formData.get("name")}`,
                `Phone: ${formData.get("phone")}`,
                `Service: ${formData.get("service")}`,
                `Preferred date: ${formData.get("date")}`,
                `Preferred time: ${formData.get("time")}`,
                `Service address/area: ${formData.get("address")}`,
                `Details: ${formData.get("message")}`
            ].join("\n");
            const whatsappUrl = `https://wa.me/27765868446?text=${encodeURIComponent(message)}`;
            const whatsappWindow = window.open(whatsappUrl, "_blank", "noopener,noreferrer");
            if (!whatsappWindow) {
                window.location.href = whatsappUrl;
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const selector = link.getAttribute("href");
            if (!selector || selector === "#") return;

            const target = document.querySelector(selector);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
});
