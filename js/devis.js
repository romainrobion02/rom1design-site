(() => {
  const dlg = document.getElementById("devis");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const form = dlg.querySelector("[data-devis-form]");
  const done = dlg.querySelector("[data-devis-done]");
  const status = dlg.querySelector("[data-devis-status]");
  const submit = dlg.querySelector("[data-devis-submit]");
  const typesField = dlg.querySelector("[data-types-field]");
  const MAIL = "romainrobion02@gmail.com";

  const open = (e) => {
    if (e) e.preventDefault();
    form.hidden = false; done.hidden = true; status.textContent = "";
    dlg.showModal();
    document.documentElement.style.overflow = "hidden";
    setTimeout(() => dlg.querySelector("[data-type]").focus(), 50);
  };
  const close = () => dlg.close();
  dlg.addEventListener("close", () => { document.documentElement.style.overflow = ""; });
  document.querySelectorAll("[data-devis]").forEach((a) => a.addEventListener("click", open));
  dlg.querySelectorAll("[data-devis-close]").forEach((b) => b.addEventListener("click", close));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  if (location.hash === "#devis") open();

  const fillTypes = () => {
    typesField.value = [...dlg.querySelectorAll("[data-type]:checked")].map((c) => c.value).join(", ") || "Non précisé";
  };

  const mailFallback = () => {
    fillTypes();
    const d = new FormData(form);
    const body = [
      `Projet : ${d.get("projet")}`,
      `Nom : ${d.get("nom")}`,
      `Entreprise : ${d.get("entreprise") || "-"}`,
      `E-mail : ${d.get("email")}`,
      `Téléphone : ${d.get("telephone") || "-"}`,
      `Délai : ${d.get("delai")}`,
      `Budget : ${d.get("budget")}`,
      "",
      d.get("message"),
    ].join("\n");
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent("Demande de devis")}&body=${encodeURIComponent(body)}`;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    fillTypes();
    submit.disabled = true;
    status.textContent = "Envoi en cours…";
    try {
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!res.ok) throw new Error(res.status);
      form.hidden = true;
      done.hidden = false;
      form.reset();
    } catch (err) {
      status.innerHTML = "L’envoi n’a pas fonctionné. <button type=\"button\" class=\"devis__mail\">Envoyer par e-mail à la place</button>";
      status.querySelector(".devis__mail").addEventListener("click", mailFallback);
    } finally {
      submit.disabled = false;
    }
  });
})();
