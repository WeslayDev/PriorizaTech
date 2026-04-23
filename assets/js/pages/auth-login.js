(function () {
  const form = document.getElementById("loginForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      email: form.email.value.trim(),
      password: form.password.value
    };

    const res = await Api.post("/auth/login", payload);
    if (!res.ok) return;

    // regra front-only para admin:
    // - qualquer email que termine com @admin.com vira role=admin
    const role = payload.email.toLowerCase().endsWith("@admin.com") ? "admin" : "user";

    StorageLayer.patch({
      auth: {
        loggedIn: true,
        token: "front-only",
        user: {
          name: payload.email.split("@")[0] || "Usuário",
          email: payload.email,
          role
        }
      }
    });

    // Admin vai para o painel admin, usuário vai para buscar
    location.href = role === "admin" ? "/admin/index.html" : "/agendamento/dashboard.html";
  });
})();