(function () {
  const draft = SchedulingData.getDraft();
  const sub = document.getElementById("sub");
  const dateSel = document.getElementById("date");
  const timeSel = document.getElementById("time");
  const summary = document.getElementById("summary");
  const form = document.getElementById("dtForm");

  if (!draft) {
    location.href = "/agendamento/busca.html";
    return;
  }

  sub.textContent = `Clínica: ${draft.clinicName}`;

  summary.innerHTML = `
    <div class="summary-row"><strong>Clínica</strong><span>${draft.clinicName}</span></div>
    <div class="summary-row"><strong>Modalidade</strong><span>${draft.modality}</span></div>
    <div class="summary-row"><strong>Médico</strong><span>${draft.doctor}</span></div>
    <div class="summary-row"><strong>Especialidade</strong><span>${draft.specialty}</span></div>
  `;

  const avail = SchedulingData.slots.filter(s => s.clinicId === draft.clinicId);
  if (!avail.length) {
    dateSel.innerHTML = `<option value="">Sem datas disponíveis</option>`;
    timeSel.innerHTML = `<option value="">—</option>`;
    return;
  }

  dateSel.innerHTML = avail.map(a => `<option value="${a.date}">${a.date}</option>`).join("");

  function fillTimes(date) {
    const slot = avail.find(a => a.date === date) || avail[0];
    timeSel.innerHTML = (slot?.times || []).map(t => `<option value="${t}">${t}</option>`).join("");
  }

  fillTimes(dateSel.value);
  dateSel.addEventListener("change", () => fillTimes(dateSel.value));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const next = { ...draft, date: dateSel.value, time: timeSel.value };
    SchedulingData.setDraft(next);

    location.href = "/agendamento/prioridade.html";
  });
})();