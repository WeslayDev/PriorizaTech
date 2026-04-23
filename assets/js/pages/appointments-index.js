(function () {
  const list = document.getElementById("list");
  const tabs = document.querySelectorAll(".tab");
  if (!list || !tabs.length) return;

  SchedulingData.ensureSeedAppointments();

  function setActive(tabKey) {
    tabs.forEach(t => t.dataset.active = (t.getAttribute("data-tab") === tabKey) ? "true" : "false");
    render(tabKey);
  }

  function mapStatus(tabKey) {
    if (tabKey === "upcoming") return "upcoming";
    if (tabKey === "done") return "done";
    if (tabKey === "canceled") return "canceled";
    return "upcoming";
  }

  function render(tabKey) {
    const status = mapStatus(tabKey);
    const appts = SchedulingData.getAppointments().filter(a => a.status === status);

    if (!appts.length) {
      list.innerHTML = `
        <div class="notice">
          <strong>Nenhum agendamento aqui ainda.</strong>
          <p class="muted" style="margin:6px 0 0">
            Vá em “Buscar” para marcar uma consulta.
          </p>
        </div>
      `;
      return;
    }

    list.innerHTML = "";
    appts.forEach(a => {
      const el = document.createElement("div");
      el.className = "item";
      el.innerHTML = `
        <div class="item-head">
          <div>
            <h3>${a.clinic}</h3>
            <div class="meta">${a.date} • ${a.time} • ${a.modality || "Presencial"}</div>
            <div class="pills">
              <span class="pill pill-strong">${a.specialty || "Consulta"}</span>
              <span class="pill">${a.doctor || "Profissional"}</span>
              ${a.priorityPCD ? `<span class="pill pill-strong">Prioridade PCD</span>` : ``}
            </div>
          </div>
          <div class="header-actions">
            <a class="btn btn-primary" href="/meus-agendamentos/detalhes.html?id=${encodeURIComponent(a.id)}">Ver detalhes</a>
          </div>
        </div>
      `;
      list.appendChild(el);
    });
  }

  tabs.forEach(btn => {
    btn.addEventListener("click", () => setActive(btn.getAttribute("data-tab")));
  });

  setActive("upcoming");
})();