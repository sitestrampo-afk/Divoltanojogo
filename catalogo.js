(() => {
  const whatsappNumber = "5592994215343";
  const storageKey = "gerdau-carrinho";
  const maxQuantity = 9999;
  const products = [
    { id: 1, name: "Vergalhão CA-50 10 mm", description: "Barra de 12 m para vigas, pilares e fundações.", unit: "Barra de 12 m", category: "estrutura", image: "vergalhao" },
    { id: 2, name: "Coluna pronta 7×17", description: "Armação com estribos, pronta para concretar.", unit: "Peça de 6 m", category: "estrutura", image: "coluna" },
    { id: 3, name: "Tela soldada Q-138", description: "Painel para lajes e pisos de concreto.", unit: "Painel de 2 × 3 m", category: "telas", image: "tela" },
    { id: 4, name: "Arame recozido 18", description: "Arame para amarração de armaduras.", unit: "Rolo de 1 kg", category: "arames", image: "arame" },
    { id: 5, name: "Perfil W 150×13", description: "Viga laminada para estruturas metálicas.", unit: "Barra de 6 m", category: "perfis", image: "perfil" },
    { id: 6, name: "Chapa grossa 6,3 mm", description: "Chapa para bases e reforços.", unit: "Chapa de 1,2 × 3 m", category: "perfis", image: "chapa" },
    {
      id: 7, name: "Arame ATC Claro ou Galvanizado", description: "Arame de alto teor de carbono com acabamento claro ou galvanizado.",
      unit: "kg", category: "arames", image: "arame-atc", optionLabel: "Bitola",
      options: ["1,20 a 2,00 mm", "Outra bitola a combinar"],
    },
    {
      id: 8, name: "Arame BTC Industrial para Pregos", description: "Arame de baixo teor de carbono para a fabricação de pregos.",
      unit: "kg", category: "arames", image: "arame-btc-pregos", optionLabel: "Bitola",
      options: ["1,20 a 2,00 mm", "2,01 a 3,00 mm", "3,01 a 5,00 mm", "5,01 a 8,00 mm"],
    },
    {
      id: 9, name: "Arame BTC para Alma de Eletrodo", description: "Arame para a fabricação de eletrodos revestidos.",
      unit: "kg", category: "arames", image: "arame-btc-eletrodo", optionLabel: "Bitola",
      options: ["2,00 mm", "2,50 mm", "3,25 mm", "4,00 mm", "4,50 mm", "5,00 mm", "6,00 mm", "6,30 mm"],
    },
    {
      id: 10, name: "Arame BTC para Artefatos", description: "Arame para aramados, componentes e outras peças conformadas.",
      unit: "kg", category: "arames", image: "arame-btc-artefatos", optionLabel: "Bitola",
      options: ["1,20 a 2,00 mm", "2,01 a 8,50 mm", "8,51 a 11,99 mm", "A partir de 12,00 mm"],
    },
    {
      id: 11, name: "Arame BTC para Parafusos", description: "Arame para a fabricação de parafusos e rebites maciços.",
      unit: "kg", category: "arames", image: "arame-btc-parafusos", optionLabel: "Bitola",
      options: ["1,80 a 6,50 mm", "6,51 a 16,02 mm"],
    },
    {
      id: 12, name: "Arame BTC Polido", description: "Arame com acabamento polido para amarrações e aplicações industriais.",
      unit: "kg", category: "arames", image: "arame-btc-polido", optionLabel: "Bitola",
      options: ["1,30 a 1,40 mm", "1,41 a 2,00 mm", "2,01 a 8,00 mm"],
    },
    {
      id: 13, name: "Arame de Construção Mecânica", description: "Arame para conformação e fabricação de peças mecânicas.",
      unit: "kg", category: "arames", image: "arame-mecanico", optionLabel: "Material e bitola",
      options: ["FORMAC (SAIP) · 7,00 a 26,00 mm", "Calibrado · 7,00 a 26,00 mm", "Calibrado invertido (SAFS) · 7,00 a 26,00 mm", "Alto teor de carbono (ATC) · 2,80 a 8,00 mm"],
    },
    {
      id: 14, name: "Arame Elefante", description: "Arame farpado galvanizado para cercamentos rurais.",
      unit: "Rolo", category: "arames", image: "arame-elefante", optionLabel: "Comprimento do rolo",
      options: ["250 m", "400 m"],
    },
    {
      id: 15, name: "Arame Galvanizado", description: "Arame com revestimento de zinco para cercamentos e amarrações.",
      unit: "kg", category: "arames", image: "arame-galvanizado", optionLabel: "Bitola",
      options: ["1,24 mm (18 BWG)", "1,65 mm (16 BWG)", "2,10 mm (14 BWG)", "2,76 mm (12 BWG)"],
    },
    { id: 16, name: "Barras de Aço de Qualidade Especial (SBQ)", description: "Barras de aço especial para usinagem e componentes industriais. Consulte as medidas.", unit: "Barra", category: "barras", image: "barra-sbq" },
    { id: 17, name: "Barras Comerciais", description: "Barras e perfis laminados em formatos como redondo, quadrado e chato. Consulte as medidas.", unit: "Barra", category: "barras", image: "barras-comerciais" },
  ];

  const itemKey = (id, option) => option ? `${id}-${option.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}` : String(id);
  const orderItems = products.flatMap(({ id, name, unit, options }) =>
    (options ?? [null]).map((option) => ({ key: itemKey(id, option), name, unit, option }))
  );

  function readCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      const entries = orderItems.flatMap(({ key }) => {
        const quantity = saved?.[key];
        return Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity ? [[key, quantity]] : [];
      });
      return Object.fromEntries(entries);
    } catch {
      return {};
    }
  }

  function whatsappLink(message) {
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  document.querySelectorAll("[data-whatsapp-contact]").forEach((link) => {
    link.href = whatsappLink("Olá! Gostaria de falar com o atendimento.");
  });

  const grid = document.querySelector("#products");
  const cart = document.querySelector("#cart");
  const cartList = document.querySelector("#cartItems");
  const cartCounts = document.querySelectorAll("[data-cart-count]");
  const cartEmpty = document.querySelector("#cartEmpty");
  const cartCheckout = document.querySelector("#cartCheckout");
  const toast = document.querySelector("#cartStatus");
  let toastTimer;
  let quantities = readCart();

  function renderCart() {
    const items = orderItems.filter(({ key }) => quantities[key]);
    const total = items.reduce((sum, { key }) => sum + quantities[key], 0);
    cartCounts.forEach((count) => { count.textContent = total; });
    if (!cart) return;

    const active = cartList.contains(document.activeElement) ? document.activeElement : null;
    cartEmpty.hidden = items.length > 0;
    cartCheckout.hidden = items.length === 0;
    const rows = [...cartList.children];
    const itemsChanged = rows.length !== items.length || items.some(({ key }, index) => rows[index]?.dataset.product !== key);
    if (itemsChanged) {
      cartList.innerHTML = items.map(({ key, name, unit, option }) => {
        const label = option ? `${name}, ${option}` : name;
        return `
      <li class="cart__item" data-product="${key}">
        <div>
          <h3>${name}</h3>
          <p class="muted">${option ? `${option} · ` : ""}${unit}</p>
        </div>
        <div class="cart__actions">
          <div class="cart__quantity">
            <button type="button" data-step="-1" aria-label="Diminuir quantidade de ${label}">−</button>
            <input type="number" min="1" max="${maxQuantity}" step="1" value="${quantities[key]}" inputmode="numeric" aria-label="Quantidade de ${label}">
            <button type="button" data-step="1" aria-label="Aumentar quantidade de ${label}">+</button>
          </div>
          <button class="cart__remove" type="button" data-remove aria-label="Remover ${label}">Remover</button>
        </div>
      </li>`;
      }).join("");
    }

    items.forEach(({ key }, index) => {
      const row = cartList.children[index];
      const quantity = quantities[key];
      row.querySelector("input").value = quantity;
      row.querySelector('[data-step="-1"]').disabled = quantity === 1;
      row.querySelector('[data-step="1"]').disabled = quantity === maxQuantity;
    });

    const checkoutLink = document.querySelector("#cartWhatsApp");
    if (items.length) {
      const lines = items.map(({ key, name, unit, option }) => {
        const quantity = quantities[key];
        const orderUnit = unit === "Rolo" && quantity > 1 ? "rolos" : unit.toLowerCase();
        return option ? `• ${quantity} ${orderUnit} de ${name} — ${option}` : `• ${quantity} × ${name} (${orderUnit})`;
      });
      checkoutLink.href = whatsappLink([
        "Olá! Quero fazer um pedido pelo catálogo Gerdau:",
        "",
        ...lines,
        "",
        "Podem me informar os valores, a disponibilidade e as opções de entrega e pagamento?",
      ].join("\n"));
    } else {
      checkoutLink.removeAttribute("href");
    }

    if (active && (itemsChanged || active.disabled)) {
      const row = cartList.querySelector(`[data-product="${active.closest("[data-product]").dataset.product}"]`);
      const control = active.hasAttribute("data-step") ? row?.querySelector(`[data-step="${active.dataset.step}"]:not(:disabled)`) : row?.querySelector("input");
      (control ?? row?.querySelector("input") ?? cartList.querySelector("input") ?? document.querySelector("#cartTitle")).focus({ preventScroll: true });
    }
  }

  function setQuantity(key, quantity) {
    if (quantity > 0) quantities[key] = quantity;
    else delete quantities[key];

    try {
      localStorage.setItem(storageKey, JSON.stringify(quantities));
    } catch {
      // O carrinho continua disponível nesta página se o armazenamento estiver bloqueado.
    }
    renderCart();
  }

  const displayedProducts = grid.hasAttribute("data-preview")
    ? [...products.slice(0, 6), ...products.filter(({ category }) => category === "barras")]
    : products;
  grid.innerHTML = displayedProducts.map(({ id, name, description, unit, category, image, options, optionLabel }) => `
    <article class="product" data-category="${category}">
      <div class="product__img"><img src="img/produtos/${image}.webp" alt="" loading="lazy"></div>
      <div class="product__body">
        <h3>${name}</h3>
        <p>${description}</p>
        ${options ? `<label class="product__option" for="product-option-${id}">${optionLabel}
          <select id="product-option-${id}">${options.map((option) => `<option value="${itemKey(id, option)}">${option}</option>`).join("")}</select>
        </label>` : ""}
        <strong class="product__unit">${unit}</strong>
        <button type="button" class="product__add" data-add="${id}" aria-label="Adicionar ${name} ao carrinho">Adicionar ao carrinho</button>
      </div>
    </article>`).join("");

  const filters = document.querySelectorAll("[data-filter]");
  filters.forEach((button) => button.addEventListener("click", () => {
    filters.forEach((filter) => filter.setAttribute("aria-pressed", filter === button));
    const category = button.dataset.filter;
    [...grid.children].forEach((product) => {
      product.hidden = category !== "all" && product.dataset.category !== category;
    });
  }));

  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (!button) return;

    const selection = button.closest(".product").querySelector("select");
    const key = selection?.value ?? button.dataset.add;
    const quantity = quantities[key] ?? 0;
    if (quantity < maxQuantity) setQuantity(key, quantity + 1);
    toast.textContent = quantity < maxQuantity ? "Produto adicionado ao carrinho." : "Quantidade máxima atingida para este produto.";
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  });

  cartList?.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const key = button.closest("[data-product]").dataset.product;
    setQuantity(key, button.hasAttribute("data-remove") ? 0 : quantities[key] + Number(button.dataset.step));
  });
  cartList?.addEventListener("change", (event) => {
    const input = event.target;
    if (!input.matches("input")) return;
    const key = input.closest("[data-product]").dataset.product;
    const quantity = input.valueAsNumber;
    if (!Number.isInteger(quantity) || !input.validity.valid) {
      input.value = quantities[key];
      return;
    }
    setQuantity(key, quantity);
  });

  const refreshCart = () => {
    quantities = readCart();
    renderCart();
  };
  window.addEventListener("storage", (event) => {
    if (event.key === storageKey || event.key === null) refreshCart();
  });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) refreshCart();
  });
  renderCart();

  const quoteForm = document.querySelector("#quoteForm");
  if (quoteForm) {
    const fields = [...quoteForm.querySelectorAll("[required]")];
    fields.forEach((field) => field.addEventListener("input", () => field.setCustomValidity("")));
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      fields.forEach((field) => field.setCustomValidity(field.value.trim() ? "" : "Preencha este campo."));
      if (!quoteForm.reportValidity()) return;

      const data = new FormData(quoteForm);
      const message = [
        "Olá! Gostaria de solicitar um orçamento.",
        `Nome: ${data.get("nome").trim()}`,
        `Cidade: ${data.get("cidade").trim()}`,
        `Pedido: ${data.get("pedido").trim()}`,
      ].join("\n");
      window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    });
  }
})();
