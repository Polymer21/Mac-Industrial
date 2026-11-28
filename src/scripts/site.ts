import { serviceRequestMailto } from "../lib/mailto";

const contact = document.querySelector("#contact");
const bar = document.querySelector<HTMLElement>("[data-sticky-bar]");

if (contact && bar && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    ([entry]) => {
      const hide = entry.isIntersecting;
      bar.toggleAttribute("hidden", hide);
      document.documentElement.classList.toggle("contact-in-view", hide);
    },
    { threshold: 0 },
  );
  observer.observe(contact);
}

const form = document.querySelector<HTMLFormElement>("#service-request");
form?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const href = serviceRequestMailto({
    name: String(data.get("name") ?? ""),
    company: String(data.get("company") ?? ""),
    contact: String(data.get("contact") ?? ""),
    message: String(data.get("message") ?? ""),
  });
  window.location.href = href;
  document.documentElement.classList.add("request-sent");
  bar?.setAttribute("hidden", "");
});

const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
document.querySelectorAll<HTMLElement>(".tile.has-photo").forEach((tile) => {
  tile.addEventListener("click", () => {
    if (finePointer.matches) return;
    // Touch: first tap reveals the caption. A later photo URL would open on the second tap.
    if (!tile.classList.contains("is-revealed")) {
      tile.classList.add("is-revealed");
    }
  });
});
