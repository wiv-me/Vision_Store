
const STORE_KEY = "vision_products_v1";
const CART_KEY = "vision_cart_v1";
const SETTINGS_KEY = "vision_store_settings_v1";

const ADMIN_EMAIL = "visioncanopus@gmail.com";

const defaultSettings = {
  storeName: "VISION",
  ownerName: "Vision",
  whatsapp: "+233537054807",
  tagline: "Style without limits"
};

function getSettings() {
  try {
    return {
      ...defaultSettings,
      ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}")
    };
  } catch {
    return { ...defaultSettings };
  }
}

let settings = getSettings();

function saveSettings() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  applyBranding();
}

function applyBranding() {
  document.querySelectorAll(".brand").forEach(el => {
    el.innerHTML = `${esc(settings.storeName)}<span>★</span>`;
    el.setAttribute("aria-label", settings.storeName + " home");
  });

  document.title = settings.storeName + " | Fashion & Footwear";

  const side = document.querySelector(".sidebar-note strong");
  if (side) side.textContent = settings.storeName + " STYLE";

  const footer = document.querySelector("footer p");
  if (footer) {
    footer.innerHTML = `Fashion for every day. © <span>${new Date().getFullYear()}</span> ${esc(settings.storeName)}.`;
  }

  const send = document.querySelector('#checkoutForm button[type="submit"]');
  if (send) send.textContent = "SEND ORDER VIA WHATSAPP";
}

const money = n => "GH₵" + Number(n || 0).toFixed(2);

const starter = [
  {
    id: 1,
    name: "Classic Straight-Leg Jeans",
    brand: "VISION",
    category: "Jeans",
    gender: "Men",
    price: 220,
    oldPrice: 260,
    size: "28, 30, 32, 34, 36",
    color: "Blue, Black",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700",
    description: "Everyday denim with a clean straight-leg fit. Easy to style up or down.",
    tag: "BESTSELLER",
    created: 1
  },
  {
    id: 2,
    name: "Women's Wide-Leg Denim",
    brand: "VISION",
    category: "Jeans",
    gender: "Women",
    price: 245,
    oldPrice: 0,
    size: "26, 28, 30, 32",
    color: "Light blue, Dark blue",
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700",
    description: "A relaxed wide-leg shape made for effortless everyday outfits.",
    tag: "NEW",
    created: 2
  },
  {
    id: 3,
    name: "Essential Oversized Tee",
    brand: "VISION",
    category: "Tops",
    gender: "Men",
    price: 95,
    oldPrice: 120,
    size: "S, M, L, XL, XXL",
    color: "White, Black, Grey",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700",
    description: "Soft-feel oversized tee with a comfortable everyday fit.",
    tag: "POPULAR",
    created: 3
  },
  {
    id: 4,
    name: "Women's Fitted Top",
    brand: "VISION",
    category: "Tops",
    gender: "Women",
    price: 110,
    oldPrice: 0,
    size: "S, M, L, XL",
    color: "White, Black, Brown",
    image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=700",
    description: "A versatile fitted top to pair with denim, skirts and more.",
    tag: "",
    created: 4
  },
  {
    id: 5,
    name: "Street Runner Kicks",
    brand: "NIKE",
    category: "Shoes",
    gender: "Unisex",
    price: 480,
    oldPrice: 550,
    size: "39, 40, 41, 42, 43, 44",
    color: "White, Black",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    description: "Sport-inspired everyday kicks. Select your preferred size and colour.",
    tag: "HOT",
    created: 5
  },
  {
    id: 6,
    name: "Classic Court Sneakers",
    brand: "ADIDAS",
    category: "Shoes",
    gender: "Unisex",
    price: 420,
    oldPrice: 0,
    size: "38, 39, 40, 41, 42, 43",
    color: "White, Green, Black",
    image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=700",
    description: "Clean court-inspired sneakers for everyday wear.",
    tag: "",
    created: 6
  },
  {
    id: 7,
    name: "Denim Jacket",
    brand: "VISION",
    category: "Tops",
    gender: "Unisex",
    price: 280,
    oldPrice: 320,
    size: "S, M, L, XL",
    color: "Blue, Black",
    image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=700",
    description: "A timeless denim layer for cool evenings and casual looks.",
    tag: "",
    created: 7
  },
  {
    id: 8,
    name: "Everyday Crossbody Bag",
    brand: "VISION",
    category: "Accessories",
    gender: "Unisex",
    price: 150,
    oldPrice: 0,
    size: "One size",
    color: "Black, Brown",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700",
    description: "A compact everyday bag to finish your outfit.",
    tag: "",
    created: 8
  }
];

let products = load(STORE_KEY, starter);
let cart = load(CART_KEY, []);

let activeCategory = "All";
let searchTerm = "";
let selectedProduct = null;
let adminLoggedIn = false;

function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function save() {
  localStorage.setItem(STORE_KEY, JSON.stringify(products));
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function toast(message) {
  const el = document.getElementById("toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("show");

  setTimeout(() => el.classList.remove("show"), 2300);
}

/* =========================
   SUPABASE PRODUCT LOADING
========================= */

async function loadProductsFromSupabase() {
  const { data, error } = await supabaseClient
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Product loading failed:", error);
    toast("Could not load online products.");
    return;
  }

  if (data && data.length) {
    products = data.map(p => ({
      id: p.id,
      name: p.name,
      brand: p.brand || "VISION",
      category: p.category || "Accessories",
      gender: p.gender || "Unisex",
      price: Number(p.price) || 0,
      oldPrice: Number(p.old_price) || 0,
      size: p.size || "One size",
      color: p.color || "As shown",
      image: p.image_url || "",
      description: p.description || "",
      tag: p.tag || "",
      created: new Date(p.created_at).getTime()
    }));
  }

  renderProducts();
}

/* =========================
   PRODUCT DISPLAY
========================= */

function visibleProducts() {
  let list = products.filter(p => {
    const haystack = [
      p.name,
      p.brand,
      p.category,
      p.gender,
      p.color
    ].join(" ").toLowerCase();

    const categoryMatch =
      activeCategory === "All" ||
      p.category === activeCategory ||
      p.gender === activeCategory;

    return categoryMatch && haystack.includes(searchTerm.toLowerCase());
  });

  const sort = document.getElementById("sortSelect")?.value;

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  if (sort === "high") list.sort((a, b) => b.price - a.price);
  if (sort === "new") list.sort((a, b) => (b.created || 0) - (a.created || 0));

  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const list = visibleProducts();

  document.getElementById("resultCount").textContent =
    `${list.length} product${list.length === 1 ? "" : "s"}`;

  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-image" data-view="${esc(p.id)}">
        ${
          p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.style.display='none';this.parentElement.insertAdjacentHTML('beforeend','<div class=&quot;image-placeholder&quot;>VI</div>')">`
            : `<div class="image-placeholder">VI</div>`
        }

        ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}

        <button class="heart" data-heart="${esc(p.id)}" aria-label="Save item">♡</button>
      </div>

      <div class="product-info">
        <div class="product-brand">${esc(p.brand || "VISION")}</div>
        <h3>${esc(p.name)}</h3>

        <div class="product-price">
          ${money(p.price)}
          ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}
        </div>

        <div class="product-meta">
          ${esc(p.category)} · ${esc(p.gender || "Unisex")}
        </div>

        <div class="card-actions">
          <button class="view-btn" data-view="${esc(p.id)}">VIEW</button>
          <button class="add-btn" data-view="${esc(p.id)}">CHOOSE OPTIONS</button>
        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("emptyState")
    .classList.toggle("hidden", list.length > 0);
}

function setCategory(category) {
  activeCategory = category;

  document.querySelectorAll("[data-category]").forEach(button => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  document.getElementById("sectionTitle").textContent =
    category === "All" ? "Shop the collection" :
    category === "Shoes" ? "Shoes & kicks" :
    category === "Tops" ? "Tops & shirts" :
    `Shop ${category}`;

  renderProducts();
}

function open(id) {
  document.getElementById(id)?.classList.remove("hidden");
}

function close(id) {
  document.getElementById(id)?.classList.add("hidden");
}

/* =========================
   PRODUCT DETAILS
========================= */

function showProduct(id) {
  selectedProduct = products.find(p => String(p.id) === String(id));

  if (!selectedProduct) return;

  const p = selectedProduct;

  document.getElementById("productDetails").innerHTML = `
    <div class="detail-layout">
      <div class="detail-image">
        ${
          p.image
            ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" onerror="this.style.display='none'">`
            : `<div class="image-placeholder">VI</div>`
        }
      </div>

      <div class="detail-copy">
        <div class="product-brand">
          ${esc(p.brand || "VISION")} · ${esc(p.category)}
        </div>

        <h2>${esc(p.name)}</h2>

        <div class="price">
          ${money(p.price)}
          ${p.oldPrice ? `<span class="old-price">${money(p.oldPrice)}</span>` : ""}
        </div>

        <p>${esc(p.description || "A great addition to your wardrobe.")}</p>

        <label class="field">
          Choose size
          <select id="detailSize">
            ${(p.size || "One size").split(",").map(x =>
              `<option>${esc(x.trim())}</option>`
            ).join("")}
          </select>
        </label>

        <label class="field">
          Choose colour
          <select id="detailColor">
            ${(p.color || "As shown").split(",").map(x =>
              `<option>${esc(x.trim())}</option>`
            ).join("")}
          </select>
        </label>

        <label class="field">
          Quantity
          <input id="detailQty" type="number" min="1" max="20" value="1">
        </label>

        <button class="primary-btn full" id="detailAdd">ADD TO CART</button>
      </div>
    </div>
  `;

  open("productOverlay");

  document.getElementById("detailAdd").onclick = () => {
    const quantity = Math.max(
      1,
      Math.min(20, Number(document.getElementById("detailQty").value) || 1)
    );

    addToCart(
      p.id,
      document.getElementById("detailSize").value,
      document.getElementById("detailColor").value,
      quantity
    );

    close("productOverlay");
  };
}

/* =========================
   CART
========================= */

function addToCart(id, size, color, quantity = 1) {
  const product = products.find(p => String(p.id) === String(id));
  if (!product) return;

  const existing = cart.find(item =>
    String(item.id) === String(product.id) &&
    item.size === size &&
    item.color === color
  );

  if (existing) {
    existing.qty += quantity;
  } else {
    cart.push({
      id: product.id,
      size,
      color,
      qty: quantity
    });
  }

  save();
  updateCartCount();
  toast("Added to your cart");
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.qty, 0);

  const cartCount = document.getElementById("cartCount");
  const navCartCount = document.getElementById("navCartCount");

  if (cartCount) cartCount.textContent = count;
  if (navCartCount) navCartCount.textContent = count;
}

function renderCart() {
  const host = document.getElementById("cartItems");

  if (!cart.length) {
    host.innerHTML = `
      <div class="empty-state">
        <div>🛒</div>
        <h3>Your cart is empty</h3>
        <p>Browse the collection and add your favourite pieces.</p>
      </div>
    `;
  } else {
    host.innerHTML = cart.map((item, index) => {
      const product = products.find(p => String(p.id) === String(item.id));
      if (!product) return "";

      return `
        <div class="cart-row">
          <div class="cart-thumb">
            ${product.image ? `<img src="${esc(product.image)}" alt="">` : ""}
          </div>

          <div>
            <h4>${esc(product.name)}</h4>
            <p>Size: ${esc(item.size)} · Colour: ${esc(item.color)}</p>
            <strong>${money(product.price * item.qty)}</strong>

            <div class="qty">
              <button data-qty="${index}" data-change="-1">−</button>
              <span>${item.qty}</span>
              <button data-qty="${index}" data-change="1">+</button>
              <button class="remove" data-remove="${index}">Remove</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => String(p.id) === String(item.id));
    return sum + (product?.price || 0) * item.qty;
  }, 0);

  document.getElementById("cartTotal").textContent = money(total);
  document.getElementById("checkoutBtn").disabled = !cart.length;
}

function openCart() {
  renderCart();
  open("cartOverlay");
}

function checkout() {
  if (!cart.length) return;

  close("cartOverlay");
  open("checkoutOverlay");
}

/* =========================
   WHATSAPP CHECKOUT
========================= */

function orderSubmit(event) {
  event.preventDefault();

  if (!cart.length) {
    toast("Your cart is empty.");
    return;
  }

  const form = new FormData(event.target);
  const phone = String(settings.whatsapp || "").replace(/\D/g, "");

  if (phone.length < 10) {
    toast("Please add a valid WhatsApp number in Store Settings.");
    return;
  }

  const lines = cart.map(item => {
    const product = products.find(p => String(p.id) === String(item.id));

    return `- ${product?.name || "Product"} | ${item.qty} x ${money(product?.price)} | Size: ${item.size} | Colour: ${item.color}`;
  }).join("\n");

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => String(p.id) === String(item.id));
    return sum + (product?.price || 0) * item.qty;
  }, 0);

  const message = `
Hello ${settings.storeName}, I would like to place an order.

Customer: ${form.get("name")}
Phone: ${form.get("phone")}
Method: ${form.get("method")}
Location: ${form.get("location")}
Payment preference: ${form.get("payment")}

ORDER:
${lines}

Subtotal: ${money(total)}

Please confirm availability, delivery fee and payment details.
`;

  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  window.location.href = url;
}

/* =========================
   ADMIN LOGIN
========================= */

function adminLogin() {
  document.getElementById("adminContent").innerHTML = `
    <div class="admin-login">
      <p class="eyebrow">VISION STORE MANAGEMENT</p>
      <h2>Owner login</h2>
      <p class="small-muted">This area is for the store owner only.</p>

      <form id="loginForm" class="stack-form">
        <label>
          Email
          <input name="email" type="email" required placeholder="Owner email">
        </label>

        <label>
          Password
          <input name="password" type="password" required placeholder="Password">
        </label>

        <button class="primary-btn full" type="submit">LOGIN</button>
      </form>

      <p class="small-muted">Only Admin is allowed access</p>
    </div>
  `;

  document.getElementById("loginForm").onsubmit = async event => {
    event.preventDefault();

    const form = new FormData(event.target);

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: String(form.get("email")).trim(),
      password: String(form.get("password"))
    });

    if (error) {
      toast("Login failed: " + error.message);
      return;
    }

    if (data.user.email?.toLowerCase() !== ADMIN_EMAIL) {
      await supabaseClient.auth.signOut();
      toast("This account is not authorised.");
      return;
    }

    adminLoggedIn = true;
    renderAdmin();
  };
}

/* =========================
   ADMIN DASHBOARD
========================= */

function renderAdmin() {
  if (!adminLoggedIn) {
    adminLogin();
    return;
  }

  document.getElementById("adminContent").innerHTML = `
    <div class="admin-top">
      <div>
        <p class="eyebrow">PRIVATE STORE AREA</p>
        <h2>VISION dashboard</h2>
        <p>Manage the products customers can see.</p>
      </div>

      <div class="admin-actions">
        <button id="logoutAdmin">Log out</button>
      </div>
    </div>

    <div class="admin-actions">
      <button class="primary-btn" id="addProductBtn">+ ADD PRODUCT</button>
      <button id="storeSettingsBtn">STORE SETTINGS</button>
    </div>

    <div id="adminEditor"></div>

    <h3 style="margin-top:25px">Your products (${products.length})</h3>

    <div style="overflow:auto">
      <table class="admin-table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          ${products.map(product => `
            <tr>
              <td>${esc(product.name)}</td>
              <td>${esc(product.category)}</td>
              <td>${money(product.price)}</td>
              <td>
                <button data-edit="${esc(product.id)}">Edit</button>
                ·
                <button data-delete="${esc(product.id)}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;

  document.getElementById("logoutAdmin").onclick = async () => {
    await supabaseClient.auth.signOut();
    adminLoggedIn = false;
    adminLogin();
  };

  document.getElementById("addProductBtn").onclick = () => productEditor();
  document.getElementById("storeSettingsBtn").onclick = storeSettings;
}

/* =========================
   ADD / EDIT PRODUCTS
========================= */

function productEditor(id) {
  const product = id
    ? products.find(p => String(p.id) === String(id))
    : null;

  document.getElementById("adminEditor").innerHTML = `
    <h3>${product ? "Edit product" : "Add a product"}</h3>

    <form id="productForm" class="admin-form">

      <label>
        Product name
        <input name="name" required value="${esc(product?.name || "")}">
      </label>

      <label>
        Brand
        <input name="brand" value="${esc(product?.brand || "VISION")}">
      </label>

      <label>
        Category
        <select name="category">
          ${["Jeans", "Tops", "Shoes", "Accessories"].map(category =>
            `<option ${product?.category === category ? "selected" : ""}>${category}</option>`
          ).join("")}
        </select>
      </label>

      <label>
        For
        <select name="gender">
          ${["Women", "Men", "Unisex"].map(gender =>
            `<option ${product?.gender === gender ? "selected" : ""}>${gender}</option>`
          ).join("")}
        </select>
      </label>

      <label>
        Price (GH₵)
        <input name="price" type="number" min="0" step=".01" required value="${product?.price ?? ""}">
      </label>

      <label>
        Old price
        <input name="oldPrice" type="number" min="0" step=".01" value="${product?.oldPrice || ""}">
      </label>

      <label>
        Sizes
        <input name="size" value="${esc(product?.size || "S, M, L, XL")}">
      </label>

      <label>
        Colours
        <input name="color" value="${esc(product?.color || "Black, White")}">
      </label>

      <label class="wide">
        Product picture
        <input name="imageFile" type="file" accept="image/*">
      </label>

      ${product?.image ? `
        <div class="wide">
          <p class="small-muted">Current product picture:</p>
          <img src="${esc(product.image)}" alt="Current product" style="width:120px;height:120px;object-fit:cover;border-radius:8px">
        </div>
      ` : ""}

      <label class="wide">
        Description
        <textarea name="description" rows="2">${esc(product?.description || "")}</textarea>
      </label>

      <label>
        Badge
        <input name="tag" value="${esc(product?.tag || "")}">
      </label>

      <div class="wide admin-actions">
        <button class="primary-btn" type="submit">
          ${product ? "SAVE CHANGES" : "ADD PRODUCT"}
        </button>

        <button type="button" id="cancelEditor">Cancel</button>
      </div>

    </form>
  `;

  document.getElementById("cancelEditor").onclick = () => {
    document.getElementById("adminEditor").innerHTML = "";
  };

  document.getElementById("productForm").onsubmit = async event => {
    event.preventDefault();

    const form = event.target;
    const data = Object.fromEntries(new FormData(form));
    const file = form.elements.imageFile.files[0];

    const button = form.querySelector('button[type="submit"]');

    if (file && !file.type.startsWith("image/")) {
      toast("Please select an image file.");
      return;
    }

    if (file && file.size > 5 * 1024 * 1024) {
      toast("Image must be 5MB or smaller.");
      return;
    }

    button.disabled = true;
    button.textContent = "SAVING...";

    let imageUrl = product?.image || "";

    try {
      if (file) {
        const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const path = `products/${crypto.randomUUID()}-${safeName}`;

        const { data: uploadData, error: uploadError } =
          await supabaseClient.storage
            .from("product-images")
            .upload(path, file, {
              upsert: false,
              contentType: file.type
            });

        if (uploadError) throw uploadError;

        imageUrl = supabaseClient.storage
          .from("product-images")
          .getPublicUrl(uploadData.path).data.publicUrl;
      }

      const productData = {
        name: data.name.trim(),
        brand: data.brand.trim() || "VISION",
        category: data.category,
        gender: data.gender,
        price: Number(data.price),
        old_price: Number(data.oldPrice) || 0,
        size: data.size,
        color: data.color,
        image_url: imageUrl,
        description: data.description,
        tag: data.tag,
        is_active: true
      };

      const result = product
        ? await supabaseClient
            .from("products")
            .update(productData)
            .eq("id", product.id)
        : await supabaseClient
            .from("products")
            .insert(productData);

      if (result.error) throw result.error;

      await loadProductsFromSupabase();
      renderAdmin();

      toast(product ? "Product updated online" : "Product added online");

    } catch (error) {
      console.error("Product save error:", error);
      toast("Save failed: " + error.message);

      button.disabled = false;
      button.textContent = product ? "SAVE CHANGES" : "ADD PRODUCT";
    }
  };
}

/* =========================
   STORE SETTINGS
========================= */

function storeSettings() {
  settings = getSettings();

  document.getElementById("adminEditor").innerHTML = `
    <h3>Store settings</h3>

    <p class="small-muted">
      Change these details whenever you transfer this website to a new shop owner.
    </p>

    <form id="settingsForm" class="stack-form">

      <label>
        Store / business name
        <input name="storeName" value="${esc(settings.storeName)}" required>
      </label>

      <label>
        Owner name
        <input name="ownerName" value="${esc(settings.ownerName)}" required>
      </label>

      <label>
        WhatsApp order number
        <input name="phone" placeholder="+233537054807" value="${esc(settings.whatsapp)}" required>
      </label>

      <label>
        Store tagline
        <input name="tagline" value="${esc(settings.tagline)}">
      </label>

      <button class="primary-btn" type="submit">SAVE STORE SETTINGS</button>
    </form>

    <p class="small-muted">
      Use an active WhatsApp number with its country code.
    </p>
  `;

  document.getElementById("settingsForm").onsubmit = event => {
    event.preventDefault();

    const data = new FormData(event.target);

    settings = {
      storeName: String(data.get("storeName")).trim(),
      ownerName: String(data.get("ownerName")).trim(),
      whatsapp: String(data.get("phone")).trim(),
      tagline: String(data.get("tagline")).trim()
    };

    saveSettings();
    toast("Store settings saved");
  };
}

/* =========================
   ADMIN SESSION
========================= */

async function restoreAdminSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (
    !error &&
    data.session?.user?.email?.toLowerCase() === ADMIN_EMAIL
  ) {
    adminLoggedIn = true;
  }
}

/* =========================
   CLICK EVENTS
========================= */

document.addEventListener("click", async event => {
  const view = event.target.closest("[data-view]");
  if (view) showProduct(view.dataset.view);

  const category = event.target.closest("[data-category]");
  if (category) setCategory(category.dataset.category);

  const quantity = event.target.closest("[data-qty]");

  if (quantity) {
    const index = Number(quantity.dataset.qty);

    cart[index].qty = Math.max(
      1,
      cart[index].qty + Number(quantity.dataset.change)
    );

    save();
    renderCart();
    updateCartCount();
  }

  const remove = event.target.closest("[data-remove]");

  if (remove) {
    cart.splice(Number(remove.dataset.remove), 1);
    save();
    renderCart();
    updateCartCount();
  }

  const edit = event.target.closest("[data-edit]");
  if (edit) productEditor(edit.dataset.edit);

  const del = event.target.closest("[data-delete]");

  if (del && confirm("Delete this product from your store?")) {
    const id = del.dataset.delete;

    const { error } = await supabaseClient
      .from("products")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      toast("Could not delete product: " + error.message);
      return;
    }

    await loadProductsFromSupabase();
    renderAdmin();

    toast("Product deleted online");
  }

  const closeButton = event.target.closest("[data-close]");
  if (closeButton) close(closeButton.dataset.close);
});

/* =========================
   SEARCH AND NAVIGATION
========================= */

document.getElementById("searchForm").onsubmit = event => {
  event.preventDefault();
  searchTerm = document.getElementById("searchInput").value.trim();
  renderProducts();
};

document.getElementById("searchInput").oninput = event => {
  searchTerm = event.target.value.trim();
  renderProducts();
};

document.getElementById("sortSelect").onchange = renderProducts;

document.getElementById("resetFilters").onclick = () => {
  searchTerm = "";
  document.getElementById("searchInput").value = "";
  setCategory("All");
};

document.getElementById("shopNow").onclick = () => {
  document.getElementById("sectionTitle").scrollIntoView({
    behavior: "smooth"
  });
};

document.getElementById("openCart").onclick = openCart;
document.getElementById("navCart").onclick = openCart;
document.getElementById("checkoutBtn").onclick = checkout;
document.getElementById("checkoutForm").onsubmit = orderSubmit;

document.getElementById("adminOpen").onclick = () => {
  open("adminOverlay");
  renderAdmin();
};

document.getElementById("footerAdmin").onclick = () => {
  open("adminOverlay");
  renderAdmin();
};

document.getElementById("navCategories").onclick = () => {
  document.getElementById("mobileCategories").scrollIntoView({
    behavior: "smooth"
  });
};

document.getElementById("navHome").onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

document.getElementById("navAccount").onclick = () => {
  open("adminOverlay");
  renderAdmin();
};

/* =========================
   INITIALIZE STORE
========================= */

async function initializeStore() {
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  await restoreAdminSession();
  await loadProductsFromSupabase();

  applyBranding();
  updateCartCount();
}

initializeStore();
