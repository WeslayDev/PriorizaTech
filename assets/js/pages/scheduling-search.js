(function () {
  const form = document.getElementById("searchForm");
  const modeSel = document.getElementById("mode");
  const q = document.getElementById("q");
  const qHint = document.getElementById("qHint");
  const filters = document.getElementById("accFilters");
  if (!form || !modeSel || !q || !filters) return;

  AuthUI.bindChips(filters);

  const url = new URL(location.href);
  const mode = url.searchParams.get("mode");
  if (mode) modeSel.value = mode;

  function updateHint() {
    const m = modeSel.value;
    const hintMap = {
      especialidade: "Ex.: cardiologia, ortopedia, neurologia...",
      medico: "Ex.: Dra. Ana, Pedro Lima...",
      localidade: "Ex.: Centro, Zona Sul, Bairro Alto...",
      telemedicina: "Opcional: informe especialidade (ex.: neurologia)."
    };
    qHint.textContent = hintMap[m] || "Você pode deixar em branco e ver todos.";
  }
  updateHint();
  modeSel.addEventListener("change", updateHint);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const selectedFilters = [...filters.querySelectorAll("input[type='checkbox']:checked")].map(i => i.value);
    const payload = {
      mode: modeSel.value,
      q: q.value.trim(),
      accessibilityFilters: selectedFilters
    };

    StorageLayer.patch({ lastSearch: payload });

    const nextUrl = new URL(location.origin + "/agendamento/resultados.html");
    nextUrl.searchParams.set("mode", payload.mode);
    if (payload.q) nextUrl.searchParams.set("q", payload.q);
    if (payload.accessibilityFilters.length) nextUrl.searchParams.set("af", payload.accessibilityFilters.join("|"));

    location.href = nextUrl.toString();
  });
})();