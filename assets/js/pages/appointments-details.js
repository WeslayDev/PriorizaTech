(function () {
  const summary = document.getElementById("summary");
  const actions = document.getElementById("actions");
  if (!summary || !actions) return;

  const url = new URL(location.href);
  const id = url.searchParams.get("id");

  const appts = SchedulingData.getAppointments();
  const a = appts.find(x => x.id === id);

  if (!a) {
    summary.innerHTML = `<div class="notice notice-warn"><strong>Agendamento não encontrado.</strong></div>`;
    actions.innerHTML = `<a class="btn btn-light" href="/meus-agendamentos/index.html">Voltar</a>`;
    return;
  }

  summary.innerHTML = `
    <div class="summary-row"><strong>Clínica</strong><span>${a.clinic}</span></div>
    <div class="summary-row"><strong>Data/Hora</strong><span>${a.date} • ${a.time}</span></div>
    <div class="summary-row"><strong>Modalidade</strong><span>${a.modality || "Presencial"}</span></div>
    <div class="summary-row"><strong>Especialidade</strong><span>${a.specialty || "Consulta"}</span></div>
    <div class="summary-row"><strong>Médico</strong><span>${a.doctor || "-"}</span></div>
    <div class="summary-row"><strong>Prioridade PCD</strong><span>${a.priorityPCD ? "Ativada" : "Não"}</span></div>
    ${a.specialInfo ? `<div class="summary-row"><strong>Info especiais</strong><span>${a.specialInfo}</span></div>` : ``}
    <div class="summary-row"><strong>Status</strong><span>${a.status}</span></div>
  `;

  const canEdit = a.status === "upcoming";

  actions.innerHTML = `
    <a class="btn btn-light" href="/meus-agendamentos/index.html">Voltar</a>
    ${canEdit ? `<a class="btn btn-primary" href="/meus-agendamentos/reagendar.html?id=${encodeURIComponent(a.id)}">Reagendar</a>` : ``}
    ${canEdit ? `<a class="btn btn-danger" href="/meus-agendamentos/cancelar-motivo.html?id=${encodeURIComponent(a.id)}">Cancelar</a>` : ``}
    <button class="btn btn-light" type="button" id="calendarBtn">Adicionar ao calendário</button>
    <button class="btn btn-light" type="button" id="shareBtn">Compartilhar com cuidador</button>
  `;

  document.getElementById("calendarBtn")?.addEventListener("click", () => {
    alert("Ação front-end: aqui o backend pode gerar .ics / integração calendário.");
  });

  document.getElementById("shareBtn")?.addEventListener("click", () => {
    alert("Ação front-end: aqui o backend pode enviar link/QR para cuidador.");
  });
})();