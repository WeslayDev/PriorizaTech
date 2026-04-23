(function () {
  AdminData.ensureSeed();
  SchedulingData?.ensureSeedAppointments?.();

  const kpis = document.getElementById("kpis");
  if (!kpis) return;

  const clinics = AdminData.listClinics();
  const users = AdminData.listUsers();
  const appts = (StorageLayer.read().appointments || []);
  const pendingClinics = clinics.filter(c => c.status === "pending").length;
  const activeClinics = clinics.filter(c => c.active).length;
  const upcoming = appts.filter(a => a.status === "upcoming").length;

  kpis.innerHTML = `
    <div class="kpi"><b>${users.length}</b><span>Usuários cadastrados</span></div>
    <div class="kpi"><b>${clinics.length}</b><span>Clínicas</span></div>
    <div class="kpi"><b>${activeClinics}</b><span>Clínicas ativas</span></div>
    <div class="kpi"><b>${pendingClinics}</b><span>Clínicas pendentes</span></div>
    <div class="kpi"><b>${appts.length}</b><span>Agendamentos totais</span></div>
    <div class="kpi"><b>${upcoming}</b><span>Próximas consultas</span></div>
    <div class="kpi"><b>PCD</b><span>Regras configuráveis</span></div>
    <div class="kpi"><b>Multi</b><span>Canais de notificação</span></div>
  `;
})();