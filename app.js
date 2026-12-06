import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot, setDoc, getDoc, serverTimestamp, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";
import { firebaseConfig, ADMIN_UID, DEFAULT_WHATSAPP } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app), db = getFirestore(app), storage = getStorage(app);
const $ = id => document.getElementById(id);
let products = [], settings = { name: "AL-RAYES", whatsapp: DEFAULT_WHATSAPP, address: "Add your shop address in the Admin panel.", hours: "Add your opening hours in the Admin panel." };
let unsubscribeProducts, selectedProduct = null;

function toast(message) { $("toast").textContent = message; $("toast").hidden = false; setTimeout(() => $("toast").hidden = true, 3000) }
function money(value) { return "LKR " + Number(value || 0).toLocaleString("en-LK", { maximumFractionDigits: 2 }) }
function safeText(value = "") { return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])) }
function isConfigured() { return firebaseConfig.apiKey !== "PASTE_YOUR_FIREBASE_API_KEY" && ADMIN_UID !== "PASTE_YOUR_ADMIN_USER_UID" }
function whatsappLink(number, text) { return `https://wa.me/${String(number || "").replace(/\D/g, "")}?text=${encodeURIComponent(text)}` }

function renderProducts() {
  const search = $("searchInput").value.trim().toLowerCase(), category = $("categoryFilter").value;
  const shown = products.filter(p => (!category || p.category === category) && (!search || `${p.name} ${p.category} ${p.description || ""}`.toLowerCase().includes(search)));
  $("productCount").textContent = `${shown.length} product${shown.length === 1 ? "" : "s"}`;
  $("productGrid").innerHTML = shown.length ? shown.map(p => `<article class="product-card">
    <div class="product-image">${p.imageUrl ? `<img src="${safeText(p.imageUrl)}" alt="${safeText(p.name)}" loading="lazy">` : `<span class="product-placeholder">⚙</span>`}</div>
    <div class="product-info"><span class="category">${safeText(p.category)}</span><h3>${safeText(p.name)}</h3><p class="description">${safeText(p.description || "")}</p><p class="price">${money(p.price)}</p><button data-order="${safeText(p.id)}">Order for shop collection</button></div>
    </article>`).join("") : `<div class="empty">No products found. Please check back soon.</div>`;
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))].sort();
  const current = $("categoryFilter").value;
  $("categoryFilter").innerHTML = '<option value="">All categories</option>' + categories.map(c => `<option value="${safeText(c)}">${safeText(c)}</option>`).join("");
  $("categoryFilter").value = categories.includes(current) ? current : "";
}
function renderAdminProducts() {
  $("adminProductList").innerHTML = products.length ? products.map(p => `<div class="admin-product">
    ${p.imageUrl ? `<img src="${safeText(p.imageUrl)}" alt="">` : `<div class="product-placeholder">⚙</div>`}
    <div class="meta"><strong>${safeText(p.name)}</strong><small>${safeText(p.category)} · ${money(p.price)}</small></div>
    <button data-edit="${safeText(p.id)}">Edit</button><button data-delete="${safeText(p.id)}" aria-label="Delete ${safeText(p.name)}">Delete</button>
    </div>`).join("") : '<p class="muted">No products added yet.</p>';
}
function applySettings() {
  $("shopName").childNodes[0].textContent = settings.name;
  $("footerName").textContent = settings.name;
  $("shopAddress").textContent = settings.address || "Shop address not added yet.";
  $("shopHours").textContent = settings.hours || "Opening hours not added yet.";
  $("contactWhatsApp").href = whatsappLink(settings.whatsapp, `Hello ${settings.name}, I have a question about your spare parts.`);
  document.title = settings.name;
}
function listenData() {
  if (unsubscribeProducts) unsubscribeProducts();
  unsubscribeProducts = onSnapshot(query(collection(db, "products"), orderBy("createdAt", "desc")), snap => {
    products = snap.docs.map(d => ({ id: d.id, ...d.data() })); renderProducts(); renderAdminProducts();
  }, err => { $("productGrid").innerHTML = '<div class="empty">Could not load products. Please check the Firebase setup.</div>'; console.error(err) });
  onSnapshot(doc(db, "settings", "shop"), snap => { if (snap.exists()) settings = { ...settings, ...snap.data() }; applySettings(); });
}
function openOrder(product) {
  selectedProduct = product;
  $("orderSummary").innerHTML = `<strong>${safeText(product.name)}</strong><br>${safeText(product.category)} · ${money(product.price)}<br><span class="muted">Collection from shop only</span>`;
  $("orderDialog").showModal();
}
$("productGrid").addEventListener("click", e => { const id = e.target.closest("[data-order]")?.dataset.order; if (id) { const p = products.find(x => x.id === id); if (p) openOrder(p) } });
$("searchInput").addEventListener("input", renderProducts); $("categoryFilter").addEventListener("change", renderProducts);
$("orderForm").addEventListener("submit", e => {
  e.preventDefault(); if (!selectedProduct) return;
  const name = $("customerName").value.trim(), phone = $("customerPhone").value.trim(), note = $("customerNote").value.trim();
  const msg = `Hello ${settings.name}, I would like to place an order for shop collection.\n\nProduct: ${selectedProduct.name}\nCategory: ${selectedProduct.category}\nPrice shown: ${money(selectedProduct.price)}\nCustomer: ${name}\nPhone: ${phone}\nNote: ${note || "None"}\n\nPlease confirm availability. I will collect and pay at the shop.`;
  const url = whatsappLink(settings.whatsapp, msg);
  if (!settings.whatsapp || settings.whatsapp === "947743591001") { toast("Please set the shop WhatsApp number in Admin settings."); return }
  window.open(url, "_blank", "noopener"); $("orderDialog").close();
});

$("adminOpen").addEventListener("click", () => { $("adminDialog").showModal() });
$("adminClose").addEventListener("click", () => $("adminDialog").close());
$("loginBtn").addEventListener("click", async () => {
  $("loginMessage").textContent = "";
  if (!isConfigured()) { $("loginMessage").textContent = "Please complete firebase-config.js first."; return }
  try { await signInWithEmailAndPassword(auth, $("adminEmail").value, $("adminPassword").value) }
  catch (err) { $("loginMessage").textContent = "Login failed. Check your email and password."; console.error(err) }
});
onAuthStateChanged(auth, user => {
  const allowed = !!user && user.uid === ADMIN_UID;
  $("adminLoginView").hidden = allowed; $("adminPanelView").hidden = !allowed;
  if (user && !allowed) { signOut(auth); $("loginMessage").textContent = "This account is not authorised as the shop admin." }
});
$("logoutBtn").addEventListener("click", () => signOut(auth));
document.querySelectorAll(".tab").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("active", x === btn));
  ["productsTab", "settingsTab"].forEach(id => $(id).hidden = id !== btn.dataset.tab);
}));
$("resetProduct").addEventListener("click", resetProductForm);
function resetProductForm() { $("productForm").reset(); $("editProductId").value = ""; $("productFormTitle").textContent = "Add a product"; $("productMessage").textContent = "" }
$("adminProductList").addEventListener("click", async e => {
  const edit = e.target.closest("[data-edit]")?.dataset.edit, del = e.target.closest("[data-delete]")?.dataset.delete;
  if (edit) { const p = products.find(x => x.id === edit); if (!p) return; $("editProductId").value = p.id; $("pName").value = p.name; $("pCategory").value = p.category; $("pPrice").value = p.price; $("pDescription").value = p.description || ""; $("productFormTitle").textContent = "Edit product"; $("productsTab").scrollIntoView({ behavior: "smooth" }); }
  if (del && confirm("Delete this product?")) { try { const p = products.find(x => x.id === del); await deleteDoc(doc(db, "products", del)); if (p?.imagePath) await deleteObject(ref(storage, p.imagePath)).catch(() => { }); toast("Product deleted.") } catch (err) { toast("Could not delete product."); console.error(err) } }
});
$("productForm").addEventListener("submit", async e => {
  e.preventDefault();
  $("productMessage").textContent = "Saving…";

  try {
    const id = $("editProductId").value;
    const old = products.find(p => p.id === id);
    const imageUrl = $("pImage").value.trim();

    const data = {
      name: $("pName").value.trim(),
      category: $("pCategory").value.trim(),
      price: Number($("pPrice").value),
      description: $("pDescription").value.trim(),
      imageUrl: imageUrl || old?.imageUrl || "",
      updatedAt: serverTimestamp()
    };

    if (id) {
      await updateDoc(doc(db, "products", id), data);
    } else {
      await addDoc(collection(db, "products"), {
        ...data,
        createdAt: serverTimestamp()
      });
    }

    resetProductForm();
    $("productMessage").textContent = "Saved successfully.";

  } catch (err) {
    $("productMessage").textContent = err.message || "Could not save product.";
    console.error(err);
  }
});
$("settingsForm").addEventListener("submit", async e => {
  e.preventDefault(); $("settingsMessage").textContent = "Saving…";
  try {
    settings = { ...settings, name: $("sName").value.trim(), whatsapp: $("sWhatsApp").value.replace(/\D/g, ""), address: $("sAddress").value.trim(), hours: $("sHours").value.trim() };
    await setDoc(doc(db, "settings", "shop"), settings, { merge: true }); $("settingsMessage").textContent = "Shop details saved."; applySettings();
  } catch (err) { $("settingsMessage").textContent = "Could not save settings."; console.error(err) }
});
onSnapshot(doc(db, "settings", "shop"), snap => {
  if (snap.exists()) { const s = snap.data(); $("sName").value = s.name || settings.name; $("sWhatsApp").value = s.whatsapp || settings.whatsapp; $("sAddress").value = s.address || ""; $("sHours").value = s.hours || ""; }
});
if (isConfigured()) listenData();
else { $("productGrid").innerHTML = '<div class="empty">Website setup needed: follow SETUP-GUIDE.txt to connect Firebase and add your products.</div>' }
