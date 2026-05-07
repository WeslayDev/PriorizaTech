(function () {
  SchedulingData.seedDbIfMissing();

  const db = SchedulingData.getDb();

  // Clínicas
  const clinics = Array.isArray(db.clinics) ? db.clinics : [];
  const clinicsCount = document.getElementById("clinicsCount");
  const clinicsList = document.getElementById("clinicsList");

  if (clinicsCount) clinicsCount.textContent = `${clinics.length}`;

  if (clinicsList) {
    clinicsList.innerHTML = clinics.length
      ? clinics.map(c => `
        <div class="list-item">
          <div style="display:flex; justify-content:space-between; gap:12px; align-items:flex-start">
            <div>
              <b>${c.name}</b>
              <div class="muted">${c.city} • ${c.district}</div>
              <div class="muted">${c.address}</div>
              <div class="muted">Telefone: ${c.phone || "—"}</div>
              <div class="muted">Telemedicina: ${c.telemedicine ? "Sim" : "Não"}</div>
              <div class="muted">Ativa: ${c.active === false ? "Não" : "Sim"}</div>
              <div class="muted"><b>Especialidades:</b> ${(c.specialties || []).join(", ") || "—"}</div>
              <div class="muted"><b>Médicos:</b> ${(c.doctors || []).join(", ") || "—"}</div>
              <div class="muted"><b>Acessibilidade:</b> ${(c.accessibility || []).join(", ") || "—"}</div>
              <div class="muted"><b>ID:</b> ${c.id}</div>
            </div>
          </div>
        </div>
      `).join("")
      : `<div class="muted">Nenhuma clínica cadastrada.</div>`;
  }

  // Usuários (mock)
  const users = Array.isArray(db.users) ? db.users : [];
  const usersCount = document.getElementById("usersCount");
  const usersList = document.getElementById("usersList");

  if (usersCount) usersCount.textContent = `${users.length}`;

  if (usersList) {
    usersList.innerHTML = users.length
      ? users.map(u => `
        <div class="list-item" style="display:flex; justify-content:space-between; gap:12px; align-items:flex-start">
          <div>
            <b>${u.name || "Usuário"}</b>
            <div class="muted">${u.email}</div>
            <div class="muted">Role: ${u.role}</div>
            <div class="muted">Ativo: ${u.active === false ? "Não" : "Sim"}</div>
            <div class="muted"><b>ID:</b> ${u.id || "—"}</div>
          </div>
        </div>
      `).join("")
      : `<div class="muted">Nenhum usuário cadastrado.</div>`;
  }
})();