(function () {
  const summary = document.getElementById("summary");
  const draft = SchedulingData.getDraft();
  if (!draft) {
    location.href = "/agendamento/busca.html";
    return;
  }

  // salva como agendamento real (front-only)
  const apt = {
    id: "apt_" + Math.random().toString(16).slice(2),
    clinicId: draft.clinicId,
    clinic: draft.clinicName,
    doctor: draft.doctor,
    specialty: draft.specialty,
    modality: draft.modality,
    date: draft.date,
    time: draft.time,
    status: "upcoming",
    priorityPCD: !!draft.priorityPCD,
    specialInfo: draft.specialInfo || "",
    accessibility: [] // poderia puxar da clínica se quiser
  };

  SchedulingData.saveAppointment(apt);
  SchedulingData.clearDraft();

  summary.innerHTML = `
    <div class="summary-row"><strong>Clínica</strong><span>${apt.clinic}</span></div>
    <div class="summary-row"><strong>Data/Hora</strong><span>${apt.date} • ${apt.time}</span></div>
    <div class="summary-row"><strong>Modalidade</strong><span>${apt.modality}</span></div>
    <div class="summary-row"><strong>Especialidade</strong><span>${apt.specialty}</span></div>
    <div class="summary-row"><strong>Médico</strong><span>${apt.doctor}</span></div>
    <div class="summary-row"><strong>Prioridade PCD</strong><span>${apt.priorityPCD ? "Ativada" : "Não"}</span></div>
  `;
})();