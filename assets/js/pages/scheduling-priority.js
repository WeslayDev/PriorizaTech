name=assets/js/pages/scheduling-priority.js
(function () {
  const draft = SchedulingData.getDraft();
  const msgBox = document.getElementById("msgBox");
  const summary = document.getElementById("summary");
  const form = document.getElementById("pForm");

  if (!draft) {
    location.href = "/agendamento/busca.html";
    return;
  }

  const state = StorageLayer.read();
  const profile = state.profile || {};
  const hasPCDProfile = !!profile.disability;

  msgBox.className = "notice " + (hasPCDProfile ? "notice-ok" : "notice-warn");
  msgBox.innerHTML = hasPCDProfile
    ? `<strong>Perfil PCD identificado.</strong><p class="muted" style="margin:6px 0 0">Você pode ativar prioridade para este agendamento.</p>`
    : `<strong>Perfil PCD não identificado.</strong><p class="muted" style="margin:6px 0 0">Se você for PCD, volte e configure no Onboarding para habilitar a sugestão de prioridade.</p>`;

  summary.innerHTML = `
    <div class="summary-row"><strong>Clínica</strong><span>${draft.clinicName}</span></div>
    <div class="summary-row"><strong>Data/Hora</strong><span>${draft.date} • ${draft.time}</span></div>
    <div class="summary-row"><strong>Modalidade</strong><span>${draft.modality}</span></div>
  `;

  form.priority.checked = !!draft.pcdSuggested;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    SchedulingData.setDraft({ ...draft, priorityPCD: form.priority.checked });
    location.href = "/agendamento/infos-especiais.html";
  });
})();