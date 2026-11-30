
const products = [
  {
    id: 1,
    name: "PC Gamer Nexus RGB",
    category: "Computadores",
    price: 3499.90,
    oldPrice: 4199.90,
    icon: "pc",
    description: "Computador gamer com Ryzen 5, 16 GB de RAM, SSD de 512 GB e iluminação RGB."
  },
  {
    id: 2,
    name: "Notebook Ultra Performance",
    category: "Notebooks",
    price: 2899.90,
    oldPrice: 3299.90,
    icon: "notebook",
    description: "Intel Core i5, 8 GB de RAM, SSD de 256 GB e tela Full HD."
  },
  {
    id: 3,
    name: "Teclado Mecânico RGB",
    category: "Periféricos",
    price: 249.90,
    oldPrice: 329.90,
    icon: "keyboard",
    description: "Teclado mecânico com iluminação RGB personalizável."
  },
  {
    id: 4,
    name: "Mouse Gamer Wireless",
    category: "Periféricos",
    price: 129.90,
    oldPrice: 179.90,
    icon: "mouse",
    description: "Mouse sem fio com sensor de alta precisão."
  },
  {
    id: 5,
    name: "Headset Gamer Surround",
    category: "Áudio",
    price: 189.90,
    oldPrice: 259.90,
    icon: "headset",
    description: "Headset com som surround e microfone ajustável."
  },
  {
    id: 6,
    name: "SSD NVMe 1 TB",
    category: "Hardware",
    price: 399.90,
    oldPrice: 499.90,
    icon: "ssd",
    description: "Armazenamento de alta velocidade com capacidade de 1 TB."
  },
  {
    id: 7,
    name: "Placa de Vídeo RTX 4060",
    category: "Hardware",
    price: 1999.90,
    oldPrice: 2399.90,
    icon: "gpu",
    description: "Placa de vídeo com 8 GB de memória dedicada e Ray Tracing."
  },
  {
    id: 8,
    name: "Smartphone Nexus Pro",
    category: "Smartphones",
    price: 1599.90,
    oldPrice: 1899.90,
    icon: "phone",
    description: "Smartphone com 128 GB de armazenamento e conexão 5G."
  },
  {
    id: 9,
    name: "Monitor Gamer 24 polegadas",
    category: "Periféricos",
    price: 899.90,
    oldPrice: 1099.90,
    icon: "monitor",
    description: "Monitor Full HD de 24 polegadas e 144 Hz."
  },
  {
    id: 10,
    name: "Memória RAM DDR4 16 GB",
    category: "Hardware",
    price: 299.90,
    oldPrice: 0,
    icon: "ssd",
    description: "Memória DDR4 de 16 GB para melhorar o desempenho do computador."
  },
  {
    id: 11,
    name: "Fone Bluetooth Premium",
    category: "Áudio",
    price: 149.90,
    oldPrice: 0,
    icon: "headset",
    description: "Fone sem fio com conexão Bluetooth e excelente qualidade de áudio."
  },
  {
    id: 12,
    name: "Notebook Gamer Extreme",
    category: "Notebooks",
    price: 5499.90,
    oldPrice: 6299.90,
    icon: "notebook",
    description: "Notebook gamer com 16 GB de RAM, SSD de 1 TB e placa de vídeo dedicada."
  }
];

// ARMAZENAMENTO LOCAL

function loadData(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

let cart = loadData("nexus-cart", []);
let favorites = loadData("nexus-favorites", []);
let currentUser = null;
let category = "Todos";

const $ = id => document.getElementById(id);

function money(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function normalize(text) {
  return text.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// ILUSTRAÇÕES DOS PRODUTOS

function productArt(type) {

  const fan = (x, y, r) => `
    <circle cx="${x}" cy="${y}" r="${r}"
      fill="#100b1b" stroke="#a65aff" stroke-width="4"/>
    <circle cx="${x}" cy="${y}" r="${r * .65}"
      fill="none" stroke="#6741a8" stroke-width="2"
      stroke-dasharray="5 4"/>
    <circle cx="${x}" cy="${y}" r="4"
      fill="#c99bff"/>
  `;

  const keyboardKeys = Array.from(
    { length: 48 }, (_, i) => `
    <rect x="${20 + i % 12 * 13.5}"
      y="${48 + Math.floor(i / 12) * 13}"
      width="10" height="9" rx="2"
      fill="${["#a65aff", "#686bfa", "#40b8e9"][i % 3]}"/>
  `).join("");

  const shapes = {

    pc: `
      <path d="M55 15L40 28V140L55 150Z"
        fill="#171321" stroke="#625078"/>
      <rect x="55" y="15" width="90" height="135"
        rx="5" fill="#21192f" stroke="#9879ca"/>
      ${fan(100, 42, 18)}
      ${fan(100, 82, 18)}
      ${fan(100, 122, 18)}
    `,

    notebook: `
      <rect x="28" y="20" width="144" height="100"
        rx="6" fill="#292237" stroke="#a38ac6"/>
      <rect x="35" y="27" width="130" height="86"
        fill="#160c2b"/>
      <path d="M35 100L100 27L165 80V113H35Z"
        fill="#7339bf"/>
      <path d="M28 120H172L192 138H8Z"
        fill="#5c536b" stroke="#9381ac"/>
      <rect x="77" y="125" width="46" height="8"
        rx="2" fill="#302a3b"/>
    `,

    keyboard: `
      <rect x="10" y="35" width="180" height="80"
        rx="9" fill="#292139" stroke="#9873d4"/>
      ${keyboardKeys}
      <rect x="65" y="101" width="70" height="8"
        rx="2" fill="#ba6cff"/>
    `,

    mouse: `
      <rect x="62" y="15" width="76" height="135"
        rx="38" fill="#292039" stroke="#9870d7"
        stroke-width="2"/>
      <path d="M100 16V72M64 73H136"
        stroke="#8d72b4" stroke-width="2"/>
      <rect x="94" y="33" width="12" height="25"
        rx="6" fill="#c27bff"/>
      <path d="M70 118Q100 150 130 118"
        fill="none" stroke="#a55bff" stroke-width="4"/>
    `,

    headset: `
      <path d="M42 103V66A58 58 0 0 1 158 66V103"
        fill="none" stroke="#78629c" stroke-width="14"/>
      <rect x="24" y="75" width="41" height="58"
        rx="15" fill="#30213e" stroke="#ac67fa"
        stroke-width="3"/>
      <rect x="135" y="75" width="41" height="58"
        rx="15" fill="#30213e" stroke="#ac67fa"
        stroke-width="3"/>
      <path d="M155 130Q145 155 100 145"
        fill="none" stroke="#b17df9" stroke-width="5"/>
    `,

    ssd: `
      <rect x="18" y="48" width="164" height="65"
        rx="6" fill="#242c29" stroke="#9774d1"/>
      ${[32, 65, 98, 131].map(x => `
        <rect x="${x}" y="60" width="27"
          height="35" rx="3" fill="#111018"
          stroke="#674997"/>
      `).join("")}
      ${Array.from({length: 19}, (_, i) => `
        <rect x="${28 + i * 8}" y="105"
          width="4" height="12" fill="#d9b66b"/>
      `).join("")}
    `,

    gpu: `
      <rect x="10" y="37" width="180" height="90"
        rx="8" fill="#262130" stroke="#786492"/>
      ${fan(55, 82, 30)}
      ${fan(145, 82, 30)}
      <rect x="30" y="127" width="95" height="9"
        fill="#c6a052"/>
    `,

    phone: `
      <rect x="62" y="5" width="76" height="150"
        rx="12" fill="#30253f" stroke="#b197d9"/>
      <rect x="68" y="11" width="64" height="138"
        rx="9" fill="#240f46"/>
      <path d="M68 125L132 25V149H68Z"
        fill="#8240de"/>
      <rect x="91" y="15" width="18" height="5"
        rx="3" fill="#080711"/>
    `,

    monitor: `
      <rect x="14" y="15" width="172" height="110"
        rx="6" fill="#2a2235" stroke="#9775c1"/>
      <rect x="21" y="22" width="158" height="96"
        fill="#170c2c"/>
      <path d="M21 118L110 22L179 80V118Z"
        fill="#7233c5"/>
      <path d="M100 125V145M65 148H135"
        stroke="#91829f" stroke-width="9"/>
    `
  };

  return `
    <svg viewBox="0 0 200 165" aria-hidden="true">
      ${shapes[type] || shapes.pc}
    </svg>
  `;
}

// EXIBIÇÃO DOS PRODUTOS

function renderProducts() {

  const search = normalize($("search").value);
  const maxPrice = Number($("price").value);

  let filtered = products.filter(p => {

    const matchesSearch = normalize(
      p.name + " " + p.category + " " + p.description
    ).includes(search);

    return matchesSearch &&
      (category === "Todos" || p.category === category) &&
      p.price <= maxPrice &&
      (!$("offersOnly").checked || p.oldPrice > p.price) &&
      (!$("favoritesOnly").checked || favorites.includes(p.id));
  });

  const sort = $("sort").value;

  if (sort === "low")
    filtered.sort((a, b) => a.price - b.price);

  if (sort === "high")
    filtered.sort((a, b) => b.price - a.price);

  if (sort === "name")
    filtered.sort((a, b) => a.name.localeCompare(b.name));

  $("priceValue").textContent = money(maxPrice);

  $("resultCount").textContent =
    `${filtered.length} produto(s) encontrado(s)`;

  $("sectionTitle").textContent =
    $("favoritesOnly").checked
      ? "Meus favoritos"
      : $("offersOnly").checked
        ? "Ofertas especiais"
        : category === "Todos"
          ? "Produtos em destaque"
          : category;

  $("products").innerHTML = filtered.map(p => {

    const discount = p.oldPrice
      ? Math.round((1 - p.price / p.oldPrice) * 100)
      : 0;

    const isFavorite = favorites.includes(p.id);

    return `
      <article class="product">

        <div class="product-image">
          ${productArt(p.icon)}
        </div>

        ${discount > 0
          ? `<span class="discount">-${discount}%</span>`
          : ""}

        <button
          class="favorite ${isFavorite ? "selected" : ""}"
          aria-label="Alternar favorito"
          onclick="toggleFavorite(${p.id})">
          ${isFavorite ? "♥" : "♡"}
        </button>

        <span class="category">${p.category}</span>

        <h3>${p.name}</h3>

        <span class="rating">✦ Produto em destaque</span>

        <span class="old-price">
          ${p.oldPrice ? money(p.oldPrice) : ""}
        </span>

        <div class="price">${money(p.price)}</div>

        <div class="installment">
          ou 10x de ${money(p.price / 10)} (simulação)
        </div>

        <div class="product-actions">

          <button class="primary"
            onclick="addCart(${p.id})">
            + COMPRAR
          </button>

          <button onclick="showDetails(${p.id})">
            Ver detalhes
          </button>

        </div>
      </article>
    `;
  }).join("");

  if (!filtered.length) {
    $("products").innerHTML = `
      <p class="empty">Nenhum produto encontrado.</p>
    `;
  }

  updateCounters();
}

// PESQUISA E FILTROS

$("search").addEventListener("input", renderProducts);
$("price").addEventListener("input", renderProducts);
$("sort").addEventListener("change", renderProducts);
$("offersOnly").addEventListener("change", renderProducts);
$("favoritesOnly").addEventListener("change", renderProducts);

document.querySelectorAll("#categories button")
  .forEach(button => {

    button.addEventListener("click", () => {

      category = button.dataset.category;

      document.querySelectorAll("#categories button")
        .forEach(b => b.classList.remove("active"));

      button.classList.add("active");

      renderProducts();
      $("catalog").scrollIntoView();
    });
  });

function resetFilters() {

  category = "Todos";

  $("search").value = "";
  $("price").value = 10000;
  $("sort").value = "default";
  $("offersOnly").checked = false;
  $("favoritesOnly").checked = false;

  document.querySelectorAll("#categories button")
    .forEach(b => {
      b.classList.toggle(
        "active", b.dataset.category === "Todos"
      );
    });

  renderProducts();
}

function showOffers() {

  resetFilters();

  $("offersOnly").checked = true;

  renderProducts();
  $("catalog").scrollIntoView();
}

// FAVORITOS

function toggleFavorite(id) {

  if (favorites.includes(id)) {

    favorites = favorites.filter(item => item !== id);

    notify("Produto removido dos favoritos.");

  } else {

    favorites.push(id);

    notify("Produto adicionado aos favoritos!");
  }

  saveData("nexus-favorites", favorites);

  renderProducts();
}

function toggleFavorites() {

  const wasActive = $("favoritesOnly").checked;

  resetFilters();

  $("favoritesOnly").checked = !wasActive;

  renderProducts();
  $("catalog").scrollIntoView();
}

// CARRINHO DE COMPRAS

function addCart(id) {

  const item = cart.find(p => p.id === id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveData("nexus-cart", cart);

  updateCounters();

  notify("Produto adicionado ao carrinho!");
}

function updateCounters() {

  $("cartCount").textContent = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  $("favCount").textContent = favorites.length;
}

function getTotal() {

  return cart.reduce((total, item) => {

    const p = products.find(p => p.id === item.id);

    return total + (p ? p.price * item.quantity : 0);

  }, 0);
}

function changeQuantity(id, amount) {

  const item = cart.find(p => p.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveData("nexus-cart", cart);

  updateCounters();
  openCart();
}

function removeCart(id) {

  cart = cart.filter(p => p.id !== id);

  saveData("nexus-cart", cart);

  updateCounters();
  openCart();
}

function openCart() {

  let content = "<h2>🛒 Meu carrinho</h2>";

  if (!cart.length) {

    content += `
      <p>Seu carrinho está vazio.</p>

      <button class="primary"
        onclick="closeModal()">
        Continuar comprando
      </button>
    `;

    openModal(content);

    return;
  }

  content += cart.map(item => {

    const p = products.find(p => p.id === item.id);

    if (!p) return "";

    return `
      <div class="cart-item">

        <div>
          <strong>${p.name}</strong>
          <p>${money(p.price * item.quantity)}</p>
        </div>

        <div class="quantity">

          <button onclick="changeQuantity(${p.id}, -1)">
            −
          </button>

          ${item.quantity}

          <button onclick="changeQuantity(${p.id}, 1)">
            +
          </button>

          <button onclick="removeCart(${p.id})">
            ×
          </button>

        </div>
      </div>
    `;
  }).join("");

  content += `
    <div class="total">
      Total: ${money(getTotal())}
    </div>

    <button class="primary" onclick="checkout()">
      FINALIZAR COMPRA
    </button>

    <button onclick="closeModal()">
      Continuar comprando
    </button>
  `;

  openModal(content);
}

// DETALHES DOS PRODUTOS

function showDetails(id) {

  const p = products.find(p => p.id === id);

  if (!p) return;

  openModal(`

    <div class="product-image">
      ${productArt(p.icon)}
    </div>

    <h2>${p.name}</h2>

    <p>${p.description}</p>

    <p>Categoria: ${p.category}</p>

    <p>Disponibilidade demonstrativa: Em estoque</p>

    <div class="price">${money(p.price)}</div>

    <button class="primary" onclick="addCart(${p.id})">
      ADICIONAR AO CARRINHO
    </button>

    <button onclick="openCart()">
      Ver carrinho
    </button>

    <button onclick="toggleFavorite(${p.id})">
      ♡ Favoritar
    </button>
  `);
}

// LOGIN DEMONSTRATIVO

function openLogin() {

  if (currentUser) {

    openModal(`
      <h2>Minha conta</h2>

      <p>Você está conectado à conta demonstrativa.</p>

      <button class="primary" onclick="logout()">
        Sair
      </button>
    `);

    return;
  }

  openModal(`

    <h2>Bem-vindo à NEXUS</h2>

    <p>Acesse sua conta demonstrativa.</p>

    <form onsubmit="login(event)">

      <label>E-mail fictício</label>

      <input id="loginEmail"
        type="email"
        placeholder="teste@exemplo.com"
        required>

      <label>Senha fictícia</label>

      <input type="password"
        minlength="6"
        placeholder="Mínimo de 6 caracteres"
        required>

      <button class="primary" type="submit">
        ENTRAR
      </button>

    </form>

    <p>Ainda não possui conta?</p>

    <button onclick="openRegister()">
      Criar cadastro
    </button>

    <p>Não utilize suas credenciais reais.</p>
  `);
}

function login(event) {

  event.preventDefault();

  currentUser = {
    email: $("loginEmail").value
  };

  closeModal();

  notify("Login demonstrativo realizado!");
}

// CADASTRO DEMONSTRATIVO

function openRegister() {

  openModal(`

    <h2>Criar minha conta</h2>

    <form onsubmit="register(event)">

      <label>Nome fictício</label>

      <input id="registerName"
        type="text"
        placeholder="Seu nome de teste"
        required>

      <label>E-mail fictício</label>

      <input id="registerEmail"
        type="email"
        placeholder="teste@exemplo.com"
        required>

      <label>Senha fictícia</label>

      <input type="password"
        minlength="6"
        placeholder="Mínimo de 6 caracteres"
        required>

      <button class="primary" type="submit">
        CRIAR CONTA
      </button>

    </form>

    <button onclick="openLogin()">
      Voltar ao login
    </button>

    <p>Cadastro demonstrativo. Nenhuma senha é armazenada.</p>
  `);
}

function register(event) {

  event.preventDefault();

  currentUser = {
    name: $("registerName").value,
    email: $("registerEmail").value
  };

  closeModal();

  notify("Conta demonstrativa criada com sucesso!");
}

function logout() {

  currentUser = null;

  closeModal();

  notify("Você saiu da sua conta.");
}

// FINALIZAÇÃO DA COMPRA

function checkout() {

  if (!cart.length) {
    notify("Seu carrinho está vazio.");
    return;
  }

  openModal(`

    <h2>Finalizar pedido</h2>

    <p>Ambiente demonstrativo. Utilize dados fictícios.</p>

    <form onsubmit="finishOrder(event)">

      <label>Nome do comprador</label>

      <input type="text"
        placeholder="Nome fictício"
        required>

      <label>CEP demonstrativo</label>

      <input type="text"
        inputmode="numeric"
        placeholder="00000-000"
        pattern="[0-9]{5}-?[0-9]{3}"
        required>

      <label>Endereço demonstrativo</label>

      <input type="text"
        placeholder="Rua e número fictícios"
        required>

      <label>Forma de pagamento</label>

      <select required>
        <option value="">Selecione</option>
        <option>Pix demonstrativo</option>
        <option>Cartão demonstrativo</option>
        <option>Boleto demonstrativo</option>
      </select>

      <p>Frete grátis nesta simulação.</p>

      <div class="total">
        Total: ${money(getTotal())}
      </div>

      <button class="primary" type="submit">
        CONFIRMAR PEDIDO
      </button>

    </form>

    <button onclick="openCart()">
      Voltar ao carrinho
    </button>
  `);
}

function finishOrder(event) {

  event.preventDefault();

  if (!cart.length) return;

  const orderNumber =
    "NX-" + Date.now().toString(36).toUpperCase();

  const total = getTotal();

  cart = [];

  saveData("nexus-cart", cart);

  updateCounters();

  openModal(`

    <div style="text-align:center">

      <div style="font-size:65px;color:#b875ff">
        ✓
      </div>

      <h2>Pedido confirmado!</h2>

      <p>Seu pedido demonstrativo foi realizado com sucesso.</p>

      <p>
        Número do pedido:
        <strong>${orderNumber}</strong>
      </p>

      <div class="total">
        ${money(total)}
      </div>

      <p>Nenhum valor foi cobrado.</p>

      <button class="primary" onclick="closeModal()">
        VOLTAR À LOJA
      </button>

    </div>
  `);
}

// JANELAS INTERATIVAS

let previousFocus = null;

function openModal(content) {

  if (!$("modal").classList.contains("show")) {
    previousFocus = document.activeElement;
  }

  $("modalContent").innerHTML = content;

  $("modal").classList.add("show");
  $("overlay").classList.add("show");

  document.body.style.overflow = "hidden";

  $("modal").querySelector(".close").focus();
}

function closeModal() {

  $("modal").classList.remove("show");
  $("overlay").classList.remove("show");

  document.body.style.overflow = "";

  if (previousFocus) previousFocus.focus();
}

document.addEventListener("keydown", event => {

  if (event.key === "Escape") {
    closeModal();
  }
});

// NOTIFICAÇÕES

let toastTimer;

function notify(message) {

  clearTimeout(toastTimer);

  $("toast").textContent = message;

  $("toast").classList.add("show");

  toastTimer = setTimeout(() => {
    $("toast").classList.remove("show");
  }, 2500);
}

// INICIALIZAÇÃO DA LOJA

renderProducts();
updateCounters();
