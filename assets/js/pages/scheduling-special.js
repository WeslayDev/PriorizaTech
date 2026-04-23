(function () {
  const draft = SchedulingData.getDraft();
  const form = document.getElementById("sForm");
  const summary = document.getElementById("summary");
  if (!draft || !form) {
    location.href = "/agendamento/busca.html";
    return;
  }

  form.info.value = draft.specialInfo || "";

  summary.innerHTML = `
    <div class="summary-row"><strong>Clínica</strong><span>${draft.clinicName}</span></div>
    <div class="summary-row"><strong>Data/Hora</strong><span>${draft.date} • ${draft.time}</span></div>
    <div class="summary-row"><strong>Prioridade PCD</strong><span>${draft.priorityPCD ? "Ativada" : "Não"}</span></div>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    SchedulingData.setDraft({ ...draft, specialInfo: form.info.value.trim() });
    location.href = "/agendamento/confirmado.html";
  });
})();