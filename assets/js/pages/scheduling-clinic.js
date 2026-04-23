(function () {
  const url = new URL(location.href);
  const id = url.searchParams.get("id");

  const title = document.getElementById("title");
  const subtitle = document.getElementById("subtitle");
  const info = document.getElementById("info");
  const acc = document.getElementById("acc");
  const docs = document.getElementById("docs");
  const specs = document.getElementById("specs");
  const scheduleBtn = document.getElementById("scheduleBtn");

  const clinic = SchedulingData.clinics.find(c => c.id === id);
  if (!clinic) {
    title.textContent = "Clínica não encontrada";
    subtitle.textContent = "Volte e refaça a busca.";
    scheduleBtn.classList.add("btn-light");
    scheduleBtn.textContent = "Voltar";
    scheduleBtn.href = "/agendamento/busca.html";
    return;
  }

  title.textContent = clinic.name;
  subtitle.textContent = `${clinic.address} • ${clinic.district} — ${clinic.city}`;

  info.innerHTML = `
    <div class="summary-row"><strong>Modalidade</strong><span>${clinic.type.includes("telemedicina") ? "Presencial e Telemedicina" : "Presencial"}</span></div>
    <div class="summary-row"><strong>Endereço</strong><span>${clinic.address}</span></div>
    <div class="summary-row"><strong>Bairro/Cidade</strong><span>${clinic.district} — ${clinic.city}</span></div>
  `;

  acc.innerHTML = clinic.accessibility.map(a => `<span class="pill">${a}</span>`).join("");
  docs.innerHTML = clinic.doctors.map(d => `<span class="pill">${d}</span>`).join("");
  specs.innerHTML = clinic.specialties.map(s => `<span class="pill">${s}</span>`).join("");

  // Cria draft de agendamento ao clicar em Agendar
  scheduleBtn.addEventListener("click", (e) => {
    e.preventDefault();

    const state = StorageLayer.read();
    const profile = state.profile || {};
    const hasPCD = !!profile.disability;

    SchedulingData.setDraft({
      clinicId: clinic.id,
      clinicName: clinic.name,
      city: clinic.city,
      district: clinic.district,
      address: clinic.address,
      // seleção inicial: primeira especialidade e primeiro médico
      specialty: clinic.specialties[0] || "",
      doctor: clinic.doctors[0] || "",
      modality: clinic.type.includes("telemedicina") ? "Telemedicina" : "Presencial",
      accessibilityFiltersFromSearch: (state.lastSearch?.accessibilityFilters || []),
      pcdSuggested: hasPCD,
      priorityPCD: false,
      specialInfo: "",
      date: "",
      time: ""
    });

    location.href = "/agendamento/data-hora.html";
  });
})();