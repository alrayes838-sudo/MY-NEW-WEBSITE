const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const currencyCode = (value) => String(value || "LKR").trim().slice(0, 8).toUpperCase() || "LKR";
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const money = (value) => `${escapeHtml(currencyCode(store.settings.currency))} ${Number(value || 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
const artSvg = (category = "") => {
  const key = category.toLowerCase();
  if (key.includes("wheel")) return `<svg class="art-wheel" viewBox="0 0 220 220" aria-hidden="true"><defs><radialGradient id="wg"><stop offset="53%" stop-color="#bdb8ad"/><stop offset="58%" stop-color="#383633"/><stop offset="61%" stop-color="#d0c9bb"/><stop offset="66%" stop-color="#767167"/><stop offset="69%" stop-color="#d6d0c5"/><stop offset="72%" stop-color="#5e5a52"/><stop offset="78%" stop-color="#292827"/><stop offset="81%" stop-color="#aaa396"/><stop offset="85%" stop-color="#292827"/><stop offset="89%" stop-color="#bcb5a8"/><stop offset="91%" stop-color="#292827"/></radialGradient><linearGradient id="wt" x1="0" x2="1"><stop stop-color="#171615"/><stop offset=".5" stop-color="#4c4944"/><stop offset="1" stop-color="#171615"/></linearGradient></defs><circle cx="110" cy="110" r="100" fill="url(#wt)"/><circle cx="110" cy="110" r="78" fill="url(#wg)"/><g stroke="#eee9dd" stroke-width="5" opacity=".85">${[0,36,72,108,144].map((a)=>`<path transform="rotate(${a} 110 110)" d="M108 42 99 99l11 12 10-12-8-57"/>`).join("")}</g><circle cx="110" cy="110" r="20" fill="#242321" stroke="#ded8cd" stroke-width="4"/><circle cx="110" cy="110" r="8" fill="#bbb4a8"/><circle cx="110" cy="110" r="35" fill="none" stroke="#57534d" stroke-width="2"/></svg>`;
  if (key.includes("brake")) return `<svg viewBox="0 0 240 180" aria-hidden="true"><defs><linearGradient id="bg" x1="0" x2="1"><stop stop-color="#858178"/><stop offset=".5" stop-color="#ded9cf"/><stop offset="1" stop-color="#8d887e"/></linearGradient></defs><g transform="rotate(-9 120 90)"><circle cx="105" cy="92" r="69" fill="url(#bg)" stroke="#55524e" stroke-width="4"/><circle cx="105" cy="92" r="51" fill="none" stroke="#66625b" stroke-width="2"/><circle cx="105" cy="92" r="25" fill="#e7e2d8" stroke="#716c63" stroke-width="4"/>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="105" cy="40" r="3" fill="#4c4945" transform="rotate(${i*45} 105 92)"/>`).join("")}<path d="M164 43q27 0 31 22l-2 40q-8 19-34 13l-12-12 3-48Z" fill="#c6202b" stroke="#711922" stroke-width="4"/><path d="M166 56h19M164 66h21" stroke="#ef6d6d" stroke-width="3"/></g></svg>`;
  if (key.includes("exhaust")) return `<svg viewBox="0 0 240 180" aria-hidden="true"><defs><linearGradient id="eg"><stop stop-color="#55534f"/><stop offset=".35" stop-color="#e1ded5"/><stop offset=".55" stop-color="#88857d"/><stop offset=".78" stop-color="#dedad0"/><stop offset="1" stop-color="#595651"/></linearGradient></defs><path d="M28 74h68q14 0 23 10l19 19h30" fill="none" stroke="url(#eg)" stroke-width="24" stroke-linecap="round"/><path d="M30 74h53" stroke="#e2ddd4" stroke-width="3" opacity=".7"/><path d="M163 85h42q13 0 13 13v16q0 13-13 13h-42q-12 0-12-13V98q0-13 12-13Z" fill="url(#eg)" stroke="#514e49" stroke-width="4"/><ellipse cx="206" cy="106" rx="9" ry="18" fill="#242321" stroke="#b8b2a7" stroke-width="3"/><path d="M45 111h63" stroke="#a69f94" stroke-width="9" stroke-linecap="round"/><circle cx="49" cy="111" r="13" fill="#33312e" stroke="#b9b3a9" stroke-width="4"/></svg>`;
  if (key.includes("suspension")) return `<svg viewBox="0 0 220 200" aria-hidden="true"><defs><linearGradient id="sg" x2="1"><stop stop-color="#77736c"/><stop offset=".48" stop-color="#ddd7cc"/><stop offset="1" stop-color="#716d66"/></linearGradient></defs><path d="M108 22v36l23 12-42 22 42 22-42 22 42 22-21 12v15" fill="none" stroke="#b11d28" stroke-width="9" stroke-linejoin="round"/><path d="M108 26v43M108 147v37" stroke="url(#sg)" stroke-width="16"/><path d="M79 61h58M79 147h58" stroke="#4d4a46" stroke-width="9"/><path d="M95 28h26M93 180h30" stroke="#d9d3c8" stroke-width="4"/><circle cx="108" cy="103" r="72" fill="none" stroke="#aaa49a" stroke-width="1" stroke-dasharray="2 5"/></svg>`;
  if (key.includes("aero") || key.includes("carbon")) return `<svg viewBox="0 0 240 180" aria-hidden="true"><defs><linearGradient id="ag" x2="0" y2="1"><stop stop-color="#4e4b46"/><stop offset=".6" stop-color="#171716"/><stop offset="1" stop-color="#4b4842"/></linearGradient></defs><path d="M30 113 71 92 184 82 218 100 186 113 82 122Z" fill="url(#ag)" stroke="#aaa397" stroke-width="2"/><path d="M71 92 58 65l114-13 12 30Z" fill="#20201e" stroke="#89847c" stroke-width="3"/><path d="m76 91 98-10m-83-18 63-7m-57 43 52-7" stroke="#c5beb2" stroke-width="2" opacity=".6"/><path d="m64 118-12 21h16l19-19m85-8 10 22h17l-9-27" fill="#393733" stroke="#8e887e" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 220 180" aria-hidden="true"><defs><linearGradient id="dg" x2="1"><stop stop-color="#5b5852"/><stop offset=".45" stop-color="#e2ddd3"/><stop offset="1" stop-color="#6d6961"/></linearGradient></defs><path d="M46 112h116v22H46z" fill="url(#dg)" stroke="#4a4743" stroke-width="3"/><path d="m84 111 13-50 20-13 11 12-10 52" fill="url(#dg)" stroke="#484540" stroke-width="4"/><path d="M40 135h128" stroke="#292826" stroke-width="7"/><circle cx="57" cy="124" r="7" fill="#c8202c"/><circle cx="151" cy="124" r="7" fill="#c8202c"/></svg>`;
};

let store = { settings: { storeName: "AL-RAYES", currency: "LKR", heroEyebrow: "CAR RENTAL & MODIFICATION", heroTitle: "DRIVE YOUR WAY.", heroDescription: "Find the right modification parts, or enquire about a rental for your next drive. Al-Rayes keeps the details simple and the experience personal.", aboutText: "From a sharper stance to a more engaging drive, we help you find the modification parts that fit your plans.", logoUrl: "/assets/al-rayes-logo.jpeg" }, products: [] };
let cart = [];
try { cart = JSON.parse(localStorage.getItem("rouge-order-bag-v1") || "[]").filter(item => item && typeof item.id === "string" && Number.isInteger(item.quantity)); } catch { cart = []; }
let activeCategory = "ALL PARTS";
let adminData = null;
let adminView = "overview";
let setupRequired = false;
let storeLoaded = false;
let toastTimer;

const api = async (url, options = {}) => {
  const response = await fetch(url, { credentials: "same-origin", ...options, headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...(options.headers || {}) } });
  const data = response.status === 204 ? {} : await response.json().catch(() => ({}));
  if (!response.ok) { const error = new Error(data.error || `Request failed (${response.status})`); error.status = response.status; throw error; }
  return data;
};
const saveCart = () => { localStorage.setItem("rouge-order-bag-v1", JSON.stringify(cart)); renderBag(); };
const safeUrl = value => { try { const url = new URL(value, location.origin); return ["http:", "https:"].includes(url.protocol) ? url.href : ""; } catch { return ""; } };
const toast = (message, error = false) => { const el = $("#toast"); el.textContent = message; el.classList.toggle("toast-error", error); el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove("show"), 2900); };
const openDialog = dialog => { if (!dialog.open) dialog.showModal(); document.body.classList.add("locked"); };
const closeDialog = dialog => { if (dialog.open) dialog.close(); if (![...document.querySelectorAll("dialog")].some(item => item.open)) document.body.classList.remove("locked"); };

function renderBrand() {
  const name = store.settings.storeName || "YOUR STORE";
  $("#footerLegalName").textContent = name;
  document.title = `${name} — Car Rental & Modification`;
  $("#heroEyebrow").textContent = store.settings.heroEyebrow || "ENGINEERED FOR THE DRIVE";
  const title = (store.settings.heroTitle || "MAKE IT YOURS.").trim().split(/\s+/);
  const split = title.length > 2 ? Math.floor(title.length / 2) : 1;
  $("#heroTitle").innerHTML = `${escapeHtml(title.slice(0, split).join(" "))}<br>${escapeHtml(title.slice(split).join(" "))}`;
  const lastLine = title.slice(split).join(" ");
  if (lastLine) $("#heroTitle").innerHTML = `${escapeHtml(title.slice(0, split).join(" "))}<br><span>${escapeHtml(lastLine)}</span>`;
  $("#heroDescription").textContent = store.settings.heroDescription || "";
  $("#aboutText").textContent = store.settings.aboutText || "";
  const logo = safeUrl(store.settings.logoUrl || "/assets/al-rayes-logo.jpeg");
  for (const image of $$(".brand-logo")) {
    if (logo) image.src = logo;
    image.alt = `${name} — Car Rental & Modification`;
  }
}
function cardVisual(product, index) {
  const image = safeUrl(product.image);
  return `<div class="product-visual"><span class="visual-index">R / ${String(index + 1).padStart(2, "0")}</span><span class="product-badge ${product.badge ? "badge-red" : ""}" ${product.badge ? "" : "hidden"}>${escapeHtml(product.badge || "")}</span><div class="part-art">${artSvg(product.category)}</div>${image ? `<img class="product-image" src="${escapeHtml(image)}" alt="${escapeHtml(product.name)}" loading="lazy">` : ""}</div>`;
}
function renderFilters() {
  const categories = ["ALL PARTS", ...new Set(store.products.map(p => p.category).filter(Boolean))];
  if (!categories.includes(activeCategory)) activeCategory = "ALL PARTS";
  $("#filters").innerHTML = categories.map(category => `<button class="filter-button ${activeCategory === category ? "active" : ""}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category.toUpperCase())}</button>`).join("");
}
function getVisibleProducts() {
  let products = [...store.products];
  if (activeCategory !== "ALL PARTS") products = products.filter(product => product.category === activeCategory);
  const sort = $("#sortProducts").value;
  if (sort === "name") products.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === "price-low") products.sort((a,b) => a.price - b.price);
  if (sort === "price-high") products.sort((a,b) => b.price - a.price);
  return products;
}
function renderProducts() {
  renderFilters();
  const products = getVisibleProducts();
  $("#productCount").textContent = String(products.length).padStart(2, "0");
  $("#productGrid").innerHTML = products.length ? products.map((product, index) => `<article class="product-card" data-product-id="${escapeHtml(product.id)}">${cardVisual(product, index)}<div class="product-meta"><div class="product-category">${escapeHtml((product.category || "PARTS").toUpperCase())}</div><div class="product-title-row"><h3 class="product-title">${escapeHtml(product.name)}</h3><span class="product-price">${money(product.price)}</span></div><p class="product-description">${escapeHtml(product.description || "")}</p><button class="product-action ${product.availability === "sold-out" ? "sold-out" : ""}" data-add="${escapeHtml(product.id)}" type="button" ${product.availability === "sold-out" ? "disabled" : ""}>${product.availability === "sold-out" ? "CURRENTLY UNAVAILABLE" : product.availability === "on-request" ? "REQUEST THIS PART" : "ADD TO YOUR ORDER"}<span>${product.availability === "sold-out" ? "—" : "+"}</span></button></div></article>`).join("") : `<div class="no-products"><span>AL-RAYES</span>OUR MODIFICATION PARTS COLLECTION IS BEING PREPARED.<br>ASK US ABOUT A PART IN THE MEANTIME.<a class="text-link" href="https://wa.me/94743591001" target="_blank" rel="noopener noreferrer">WHATSAPP US · +94 743 591 001 ↗</a></div>`;
}
function productFor(id) { return store.products.find(product => product.id === id); }
function renderBag() {
  if (storeLoaded) cart = cart.filter(item => productFor(item.id));
  $("#bagCount").textContent = cart.reduce((total,item) => total + item.quantity, 0);
  $("#drawerCount").textContent = `(${cart.reduce((total,item) => total + item.quantity, 0)})`;
  const items = $("#bagItems");
  if (!cart.length) items.innerHTML = `<div class="bag-empty"><span class="bag-empty-mark">R.</span><p>Your order starts with<br>a part worth fitting.</p><a href="#shop" id="bagShopLink">EXPLORE THE COLLECTION ↗</a></div>`;
  else items.innerHTML = cart.map(item => { const product = productFor(item.id); return `<div class="bag-item" data-bag-id="${escapeHtml(item.id)}"><div class="bag-thumb"><div class="part-art">${artSvg(product.category)}</div></div><div class="bag-item-meta"><small>${escapeHtml((product.category || "PARTS").toUpperCase())}</small><h3>${escapeHtml(product.name)}</h3><b>${money(product.price)}</b><div class="quantity-control"><button type="button" data-quantity="-1" aria-label="Reduce quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${escapeHtml(item.id)}" type="button" aria-label="Remove ${escapeHtml(product.name)}">×</button></div>`; }).join("");
  const total = cart.reduce((sum,item) => sum + (productFor(item.id)?.price || 0) * item.quantity, 0);
  $("#bagTotal").textContent = money(total);
  $("#checkoutButton").disabled = !cart.length;
  localStorage.setItem("rouge-order-bag-v1", JSON.stringify(cart));
}
function openBag() { $("#shade").classList.add("visible"); $("#bagDrawer").classList.add("open"); $("#bagDrawer").setAttribute("aria-hidden", "false"); document.body.classList.add("locked"); }
function closeBag() { $("#shade").classList.remove("visible"); $("#bagDrawer").classList.remove("open"); $("#bagDrawer").setAttribute("aria-hidden", "true"); if (![...document.querySelectorAll("dialog")].some(item => item.open)) document.body.classList.remove("locked"); }
function updateOrderSummary() {
  const amount = cart.reduce((sum,item) => sum + (productFor(item.id)?.price || 0) * item.quantity, 0);
  $("#orderSummary").innerHTML = `${cart.map(item => { const product = productFor(item.id); return `${escapeHtml(product.name)} × ${item.quantity}<strong>${money(product.price * item.quantity)}</strong>`; }).join("<br>")}<hr style="border:0;border-top:1px solid #d7d2ca;margin:10px 0">Order subtotal<strong>${money(amount)}</strong>`;
}
function renderOrderSuccess(order) {
  $("#orderForm").hidden = true;
  const box = $("#orderSuccess"); box.hidden = false;
  box.innerHTML = `<div class="success-mark">✓</div><div class="section-kicker">REQUEST RECEIVED</div><h3>Thank you. We’re on it.</h3><p>Your order request is in. Keep this reference handy:<br><strong>${escapeHtml(order.reference)}</strong></p><p>We’ll be in touch to confirm availability and arrange collection with you directly. No payment or delivery has been booked.</p><button class="button button-red" type="button" data-done>BACK TO THE COLLECTION <span>↗</span></button>`;
}

function renderAdminOverview() {
  const pending = adminData.orders.filter(order => order.status === "new").length;
  const orders = adminData.orders.slice().reverse().slice(0,5);
  return `<div class="admin-title-row"><div><div class="section-kicker">YOUR STORE AT A GLANCE</div><h2>Good to see you.</h2><p>Here’s what’s happening with your collection.</p></div></div><div class="admin-stats"><div class="admin-stat"><span>LIVE PRODUCTS</span><strong>${adminData.products.length.toString().padStart(2,"0")}</strong></div><div class="admin-stat"><span>ORDER REQUESTS</span><strong>${adminData.orders.length.toString().padStart(2,"0")}</strong></div><div class="admin-stat"><span>NEEDS YOUR ATTENTION</span><strong>${pending.toString().padStart(2,"0")}</strong></div></div><section class="admin-card"><div class="admin-card-head"><h3>Latest order requests</h3><button data-go="orders" type="button">VIEW ALL ↗</button></div>${orders.length ? orderTable(orders, true) : `<div class="empty-admin">Your first order request will show up here.</div>`}</section><section class="admin-card"><div class="admin-card-head"><h3>Your current collection</h3><button data-go="products" type="button">MANAGE PRODUCTS ↗</button></div>${adminData.products.length ? productTable(adminData.products.slice(0,5)) : `<div class="empty-admin">Add a product when you’re ready to start building your collection.</div>`}</section>`;
}
function productTable(products) {
  return `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PRICE</th><th>AVAILABILITY</th><th></th></tr></thead><tbody>${products.map(product=>`<tr><td>${escapeHtml(product.name)}<span class="table-sub">${escapeHtml(product.description || "")}</span></td><td>${escapeHtml(product.category)}</td><td>${money(product.price)}</td><td><span class="status-pill ${product.availability === "sold-out" ? "status-cancelled" : product.availability === "on-request" ? "" : "status-confirmed"}">${product.availability === "sold-out" ? "Unavailable" : product.availability === "on-request" ? "On request" : "Available"}</span></td><td><button class="table-action" data-edit-product="${escapeHtml(product.id)}" type="button">EDIT</button></td></tr>`).join("")}</tbody></table></div>`;
}
function orderTable(orders, compact = false) {
  return `<div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>REQUEST</th><th>CUSTOMER</th><th>PARTS</th><th>SUBTOTAL</th><th>STATUS</th>${compact ? "" : "<th>UPDATE</th>"}</tr></thead><tbody>${orders.map(order=>`<tr><td>${escapeHtml(order.reference)}<span class="table-sub">${new Date(order.createdAt).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"})}</span></td><td>${escapeHtml(order.name)}<span class="table-sub">${escapeHtml(order.phone)}${order.email ? ` · ${escapeHtml(order.email)}` : ""}</span></td><td>${order.items.map(item=>`${escapeHtml(item.name)} × ${item.quantity}`).join("<br>")}</td><td>${money(order.total)}</td><td><span class="status-pill status-${escapeHtml(order.status)}">${escapeHtml(order.status)}</span></td>${compact ? "" : `<td><select class="table-action order-status-select" data-order-status="${escapeHtml(order.id)}" aria-label="Update ${escapeHtml(order.reference)} status"><option value="new" ${order.status === "new" ? "selected" : ""}>NEW</option><option value="confirmed" ${order.status === "confirmed" ? "selected" : ""}>CONFIRMED</option><option value="completed" ${order.status === "completed" ? "selected" : ""}>COMPLETED</option><option value="cancelled" ${order.status === "cancelled" ? "selected" : ""}>CANCELLED</option></select></td>`}</tr>${!compact && order.notes ? `<tr><td colspan="6"><span class="table-sub">NOTE · ${escapeHtml(order.notes)}</span></td></tr>` : ""}`).join("")}</tbody></table></div>`;
}
function renderAdminSettings() {
  const s=adminData.settings;
  const logo=safeUrl(s.logoUrl || "/assets/al-rayes-logo.jpeg");
  return `<div class="admin-title-row"><div><div class="section-kicker">MAKE IT YOURS</div><h2>Store details.</h2><p>Change what your customers see on the storefront.</p></div></div><div class="store-settings-layout"><form id="settingsForm" class="order-form"><label>Store name<input name="storeName" required maxlength="70" value="${escapeHtml(s.storeName || "")}" placeholder="Your store name"></label><label>Currency code<input name="currency" required maxlength="8" value="${escapeHtml(s.currency || "LKR")}" placeholder="LKR"></label><label>Logo image URL <span class="optional-label">OPTIONAL</span><input name="logoUrl" type="text" maxlength="500" value="${escapeHtml(s.logoUrl || "/assets/al-rayes-logo.jpeg")}" placeholder="/assets/your-logo.png or https://…"></label><p class="settings-hint">Use your uploaded image path, such as /assets/al-rayes-logo.jpeg, or paste a public image URL.</p><label>Hero eyebrow<input name="heroEyebrow" maxlength="70" value="${escapeHtml(s.heroEyebrow || "")}"></label><label>Hero headline<input name="heroTitle" required maxlength="80" value="${escapeHtml(s.heroTitle || "")}"></label><label>Hero description<textarea name="heroDescription" required maxlength="300" rows="3">${escapeHtml(s.heroDescription || "")}</textarea></label><label>About your store<textarea name="aboutText" required maxlength="500" rows="4">${escapeHtml(s.aboutText || "")}</textarea></label><div class="settings-form-actions"><button class="button button-red" type="submit">SAVE STORE DETAILS <span>↗</span></button></div></form><aside class="settings-preview"><div class="preview-brand"><span class="preview-logo">${logo?`<img src="${escapeHtml(logo)}" alt="">`:"R"}</span><strong id="previewName">${escapeHtml(s.storeName || "YOUR STORE")}</strong></div><p>LIVE STORE PREVIEW<br>Your changes appear on the storefront as soon as you save.</p></aside></div>`;
}
function renderAdmin() {
  if (!adminData) return;
  $("#adminProductNavCount").textContent = adminData.products.length.toString().padStart(2,"0");
  $("#adminOrderNavCount").textContent = adminData.orders.length.toString().padStart(2,"0");
  const titles={overview:"OVERVIEW",products:"PRODUCTS",orders:"ORDER REQUESTS",settings:"STORE DETAILS"};
  $("#adminBreadcrumb").textContent=titles[adminView];
  const content=$("#adminContent");
  if(adminView==="overview") content.innerHTML=renderAdminOverview();
  if(adminView==="products") content.innerHTML=`<div class="admin-title-row"><div><div class="section-kicker">YOUR INVENTORY</div><h2>Products.</h2><p>Add, edit and update the parts in your collection.</p></div><button class="button button-red" data-new-product type="button">ADD A PRODUCT <span>+</span></button></div>${adminData.products.length?`<section class="admin-card">${productTable(adminData.products)}</section>`:`<section class="admin-card"><div class="empty-admin">Your collection is empty. Add your first part to get started.</div></section>`}`;
  if(adminView==="orders") content.innerHTML=`<div class="admin-title-row"><div><div class="section-kicker">CUSTOMER ENQUIRIES</div><h2>Order requests.</h2><p>Follow up with customers directly to confirm parts and arrange collection.</p></div></div>${adminData.orders.length?`<section class="admin-card">${orderTable(adminData.orders.slice().reverse())}</section>`:`<section class="admin-card"><div class="empty-admin">New order requests will appear here.</div></section>`}`;
  if(adminView==="settings") content.innerHTML=renderAdminSettings();
  $$(".admin-nav-item").forEach(button=>button.classList.toggle("selected",button.dataset.adminView===adminView));
}
async function loadAdminData() { adminData=await api("/api/admin/data"); renderAdmin(); }
function showAdminGate(required) {
  setupRequired=required;
  const form=$("#adminAuthForm"); form.reset(); $("#authError").textContent="";
  $("#gateHeading").innerHTML=required?"Set up your <em>store.</em>":"Welcome <em>back.</em>";
  $("#gateCopy").textContent=required?"Create a secure admin password to manage your store.":"Sign in to manage your collection and order requests.";
  $("#storeNameSetupLabel").hidden=!required;
  $("#adminConfirmLabel").hidden=!required;
  $("#setupNote").hidden=!required;
  $("#adminPasswordLabel").firstChild.textContent=required?"Admin password":"Password";
  $("#adminPasswordLabel input").setAttribute("autocomplete",required?"new-password":"current-password");
  $("#adminPasswordLabel input").setAttribute("minlength",required?"10":"1");
  $("#authSubmit").innerHTML=required?"CREATE ADMIN ACCOUNT <span>↗</span>":"SIGN IN <span>↗</span>";
  openDialog($("#adminGate"));
}
async function startAdmin() {
  try {
    const status=await api("/api/admin/status");
    if(!status.setupRequired){ try{await loadAdminData();closeDialog($("#adminGate"));openDialog($("#adminPanel"));return;}catch{} }
    showAdminGate(status.setupRequired);
  }catch(error){toast(error.message,true);}
}
function openProductEditor(product = null) {
  const form=$("#productForm"); form.reset();
  $("#productDialogTitle").innerHTML=product?"Edit this <em>part.</em>":"Add a <em>part.</em>";
  $("#deleteProductButton").hidden=!product;
  const categories=[...new Set(adminData.products.map(p=>p.category))];
  $("#categoryOptions").innerHTML=categories.map(category=>`<option value="${escapeHtml(category)}">`).join("");
  if(product) for(const key of ["id","name","category","price","description","image","badge","availability"]) form.elements[key].value=product[key]??(key==="availability"?"available":"");
  form.dataset.editing=product?.id||"";
  openDialog($("#productDialog"));
}

$("#year").textContent=new Date().getFullYear();
$("#heroSpokes").style.background=`repeating-conic-gradient(from 3deg,#b3aa9d 0deg 4deg,#393633 5deg 8deg,#aaa192 9deg 11deg,transparent 12deg 30deg)`;
$("#openBag").addEventListener("click",openBag);
$("#closeBag").addEventListener("click",closeBag);
$("#shade").addEventListener("click",closeBag);
$("#openAdmin").addEventListener("click",startAdmin);
$("#closeAdminPanel").addEventListener("click",()=>closeDialog($("#adminPanel")));
$("#adminLogout").addEventListener("click",async()=>{try{await api("/api/admin/logout",{method:"POST",body:"{}"});}catch{} adminData=null;closeDialog($("#adminPanel"));toast("You have signed out.");});
$("#adminNav").addEventListener("click",event=>{const button=event.target.closest("[data-admin-view]");if(button){adminView=button.dataset.adminView;renderAdmin();}});
$("#adminContent").addEventListener("click",async event=>{
  if(event.target.closest("[data-new-product]")){openProductEditor();return;}
  const edit=event.target.closest("[data-edit-product]");if(edit){openProductEditor(adminData.products.find(p=>p.id===edit.dataset.editProduct));return;}
  const go=event.target.closest("[data-go]");if(go){adminView=go.dataset.go;renderAdmin();}
});
$("#adminContent").addEventListener("change",async event=>{
  const select=event.target.closest("[data-order-status]");if(!select)return;
  try{await api(`/api/admin/orders/${encodeURIComponent(select.dataset.orderStatus)}`,{method:"PATCH",body:JSON.stringify({status:select.value})});await loadAdminData();toast("Order status updated.");}
  catch(error){toast(error.message,true);await loadAdminData().catch(()=>{});}
});
$("#productGrid").addEventListener("click",event=>{const button=event.target.closest("[data-add]");if(!button)return;const product=productFor(button.dataset.add);if(!product||product.availability==="sold-out")return;const existing=cart.find(item=>item.id===product.id);if(existing)existing.quantity=Math.min(10,existing.quantity+1);else cart.push({id:product.id,quantity:1});saveCart();button.classList.add("added");button.innerHTML="ADDED TO YOUR ORDER <span>✓</span>";setTimeout(()=>{button.classList.remove("added");button.innerHTML=`${product.availability==="on-request"?"REQUEST THIS PART":"ADD TO YOUR ORDER"}<span>+</span>`;},1150);});
$("#productGrid").addEventListener("error",event=>{if(event.target.matches(".product-image"))event.target.remove();},true);
$("#filters").addEventListener("click",event=>{const button=event.target.closest("[data-category]");if(button){activeCategory=button.dataset.category;renderProducts();}});
$("#sortProducts").addEventListener("change",renderProducts);
$("#bagItems").addEventListener("click",event=>{
  if(event.target.closest("#bagShopLink")){closeBag();return;}
  const remove=event.target.closest("[data-remove]");if(remove){cart=cart.filter(item=>item.id!==remove.dataset.remove);saveCart();return;}
  const change=event.target.closest("[data-quantity]");if(change){const row=change.closest("[data-bag-id]");const item=cart.find(entry=>entry.id===row.dataset.bagId);if(item){item.quantity=Math.max(1,Math.min(10,item.quantity+Number(change.dataset.quantity)));saveCart();}}
});
$("#checkoutButton").addEventListener("click",()=>{if(!cart.length)return;updateOrderSummary();$("#orderForm").reset();$("#orderForm").hidden=false;$("#orderSuccess").hidden=true;closeBag();openDialog($("#orderDialog"));});
$("[data-close-order]").addEventListener("click",()=>closeDialog($("#orderDialog")));
$("#orderDialog").addEventListener("click",event=>{if(event.target.closest("[data-done]"))closeDialog($("#orderDialog"));});
$("#orderForm").addEventListener("submit",async event=>{
  event.preventDefault();if(!cart.length)return;
  const form=event.currentTarget;const submit=form.querySelector("button[type=submit]");submit.disabled=true;submit.innerHTML="SENDING REQUEST…";
  const values=Object.fromEntries(new FormData(form));
  try{const result=await api("/api/orders",{method:"POST",body:JSON.stringify({...values,items:cart})});cart=[];saveCart();renderOrderSuccess(result);}
  catch(error){toast(error.message,true);}
  finally{submit.disabled=false;submit.innerHTML="SEND ORDER REQUEST <span>↗</span>";}
});
$("#adminAuthForm").addEventListener("submit",async event=>{
  event.preventDefault();const form=event.currentTarget;const values=Object.fromEntries(new FormData(form));const button=$("#authSubmit");button.disabled=true;$("#authError").textContent="";
  try{
    if(setupRequired){if(values.password!==values.confirmPassword)throw new Error("Those passwords don’t match.");await api("/api/admin/setup",{method:"POST",body:JSON.stringify({password:values.password,storeName:values.storeName})});}
    else await api("/api/admin/login",{method:"POST",body:JSON.stringify({password:values.password})});
    await loadAdminData();closeDialog($("#adminGate"));adminView="overview";renderAdmin();openDialog($("#adminPanel"));toast(setupRequired?"Your store admin account is ready.":"You’re signed in.");
  }catch(error){$("#authError").textContent=error.message;}
  finally{button.disabled=false;}
});
$("#productForm").addEventListener("submit",async event=>{
  event.preventDefault();const form=event.currentTarget;const id=form.dataset.editing;const value=Object.fromEntries(new FormData(form));value.price=Number(value.price);const button=form.querySelector("button[type=submit]");button.disabled=true;
  try{await api(id?`/api/admin/products/${encodeURIComponent(id)}`:"/api/admin/products",{method:id?"PUT":"POST",body:JSON.stringify(value)});await loadAdminData();await loadStore();closeDialog($("#productDialog"));toast(id?"Product updated.":"Product added to your collection.");}
  catch(error){toast(error.message,true);}
  finally{button.disabled=false;}
});
$("#deleteProductButton").addEventListener("click",async()=>{const form=$("#productForm");const id=form.dataset.editing;const product=adminData.products.find(p=>p.id===id);if(!id||!confirm(`Remove “${product?.name||"this product"}” from the store?`))return;try{await api(`/api/admin/products/${encodeURIComponent(id)}`,{method:"DELETE"});await loadAdminData();await loadStore();closeDialog($("#productDialog"));toast("Product removed.");}catch(error){toast(error.message,true);}});
$("#adminContent").addEventListener("submit",async event=>{
  if(event.target.id!=="settingsForm")return;event.preventDefault();const form=event.target;const value=Object.fromEntries(new FormData(form));const button=form.querySelector("button[type=submit]");button.disabled=true;
  try{adminData.settings=await api("/api/admin/settings",{method:"PUT",body:JSON.stringify(value)});await loadStore();renderAdmin();toast("Store details saved.");}
  catch(error){toast(error.message,true);}
  finally{button.disabled=false;}
});
$("#adminContent").addEventListener("input",event=>{if(event.target.name==="storeName")$("#previewName").textContent=event.target.value||"YOUR STORE";if(event.target.name==="logoUrl"){const src=safeUrl(event.target.value);$(".preview-logo").innerHTML=src?`<img src="${escapeHtml(src)}" alt="">`:"R";}});
$("#settingsForm")?.addEventListener("input",event=>{if(event.target.name==="storeName")$("#previewName").textContent=event.target.value||"YOUR STORE";});
for(const dialog of $$("dialog"))dialog.addEventListener("close",()=>{if(![...document.querySelectorAll("dialog")].some(item=>item.open))document.body.classList.remove("locked");});
for(const [dialog,selector] of [["#adminGate","[data-close-admin]"],["#productDialog","[data-close-product]"]])$(dialog).querySelector(selector).addEventListener("click",()=>closeDialog($(dialog)));

async function loadStore(){const data=await api("/api/store");store=data;storeLoaded=true;renderBrand();renderProducts();renderBag();}
loadStore().catch(error=>{console.error(error);$("#productGrid").innerHTML=`<div class="no-products"><span>!</span>STORE CONNECTION UNAVAILABLE.<br>START THE STORE SERVER AND REFRESH.</div>`;});
renderBag();
