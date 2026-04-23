(function () {
  const list = document.getElementById("resultsList");
  const subtitle = document.getElementById("subtitle");
  if (!list || !subtitle) return;

  const url = new URL(location.href);
  const mode = url.searchParams.get("mode") || "especialidade";
  const q = (url.searchParams.get("q") || "").toLowerCase();
  const af = url.searchParams.get("af") || "";
  const accFilters = af ? af.split("|").filter(Boolean) : [];

  subtitle.textContent = `Busca por ${mode}${q ? ` — “${q}”` : ""}${accFilters.length ? ` • filtros: ${accFilters.join(", ")}` : ""}`;

  function matchClinic(c) {
    // filtro por acessibilidade: deve conter todos os itens marcados
    if (accFilters.length) {
      const ok = accFilters.every(f => c.accessibility.includes(f));
      if (!ok) return false;
    }

    if (!q) {
      if (mode === "telemedicina") return c.type.includes("telemedicina");
      return true;
    }

    if (mode === "especialidade") return c.specialties.some(s => s.toLowerCase().includes(q));
    if (mode === "medico") return c.doctors.some(d => d.toLowerCase().includes(q));
    if (mode === "localidade") return (c.city + " " + c.district + " " + c.address).toLowerCase().includes(q);
    if (mode === "telemedicina") {
      if (!c.type.includes("telemedicina")) return false;
      return c.specialties.some(s => s.toLowerCase().includes(q)) || c.name.toLowerCase().includes(q);
    }
    return true;
  }

  const results = SchedulingData.clinics.filter(matchClinic);

  if (!results.length) {
    list.innerHTML = `
      <div class="notice notice-warn">
        <strong>Nenhum resultado encontrado.</strong>
        <p class="muted" style="margin:6px 0 0">Tente ajustar o termo de busca ou remover filtros.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = "";
  results.forEach(c => {
    const el = document.createElement("div");
    el.className = "list-item";
    el.innerHTML = `
      <div class="list-head">
        <div>
          <h3>${c.name}</h3>
          <p class="meta">${c.address} • ${c.district} — ${c.city}</p>
          <div class="pills">
            <span class="pill pill-strong">${c.type.includes("telemedicina") ? "Telemedicina" : "Presencial"}</span>
            <span class="pill">${c.specialties.slice(0,2).join(" • ")}${c.specialties.length > 2 ? "..." : ""}</span>
          </div>
          <div class="pills">
            ${c.accessibility.slice(0,4).map(a => `<span class="pill">${a}</span>`).join("")}
            ${c.accessibility.length > 4 ? `<span class="pill">+${c.accessibility.length - 4}</span>` : ""}
          </div>
        </div>
        <div class="actions">
          <a class="btn btn-primary" href="/agendamento/clinica.html?id=${encodeURIComponent(c.id)}">Ver detalhes</a>
        </div>
      </div>
    `;
    list.appendChild(el);
  });
})();