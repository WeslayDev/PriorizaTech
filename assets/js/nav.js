window.SiteNav = (() => {
  function setCurrentLink(root) {
    const links = root.querySelectorAll("a[data-nav]");
    links.forEach(a => {
      const href = a.getAttribute("href");
      if (!href) return;
      const isCurrent = location.href.includes(href);
      if (isCurrent) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function getAuth() {
    const s = (window.StorageLayer?.read?.() || {});
    return s.auth || { loggedIn: false, user: null };
  }

  function renderHeader() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;

    const auth = getAuth();
    const loggedIn = !!auth.loggedIn;
    const role = auth.user?.role || "user";
    const firstName = (auth.user?.name || "").split(" ")[0] || "Conta";

    const rightLinks = loggedIn
      ? `
        <a data-nav href="/onboarding/interface.html">Acessibilidade</a>
        ${role === "admin" ? `<a data-nav href="/admin/index.html">Admin</a>` : ``}
        <span class="nav__hello" aria-label="Usuário logado">Olá, ${firstName}</span>
        <button class="btn btn-light" type="button" data-logout>Sair</button>
      `
      : `
        <a data-nav href="/onboarding/interface.html">Acessibilidade</a>
        <a data-nav href="/auth/login.html">Entrar</a>
        <a data-nav href="/auth/register-step1.html">Criar conta</a>
      `;

    header.innerHTML = `
      <div class="header-inner">
        <a class="brand" href="/index.html" aria-label="Ir para a página inicial">
          <!-- Troque o arquivo em assets/img/logo.svg -->
          <img class="brand-logo" src="/assets/img/logo.png" alt="PriorizaTech" width="42" height="42" />
          <div class="brand-title">
            <strong>PriorizaTech</strong>
            <span>Atendimento com acessibilidade</span>
          </div>
        </a>

        <nav class="nav" aria-label="Menu principal">
          <a data-nav href="/index.html">Início</a>
          <a data-nav href="/agendamento/dashboard.html">Buscar</a>
          <a data-nav href="/meus-agendamentos/index.html">Meus agendamentos</a>
          <a data-nav href="/notificacoes/index.html">Notificações</a>
          <a data-nav href="/clinica/onboarding/step1.html">Área da Clínica</a>
          ${rightLinks}
        </nav>
      </div>
    `;

    setCurrentLink(header);

    header.querySelector("[data-logout]")?.addEventListener("click", () => {
      const s = StorageLayer.read();
      StorageLayer.patch({ auth: { loggedIn: false, user: null, token: null }, registerDraft: s.registerDraft || null });
      location.href = "/index.html";
    });
  }

  return { renderHeader };
})();