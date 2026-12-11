const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const storage = require("./storage");

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (process.env.NODE_ENV === "production" ? "0.0.0.0" : "127.0.0.1");
const SESSION_TTL = 12 * 60 * 60 * 1000;
const MAX_BODY = 1024 * 1024;
const sessions = new Map();
const MIME = { ".html":"text/html; charset=utf-8", ".css":"text/css; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json; charset=utf-8", ".svg":"image/svg+xml", ".png":"image/png", ".jpg":"image/jpeg", ".jpeg":"image/jpeg", ".webp":"image/webp", ".ico":"image/x-icon" };
function send(res, status, data, extraHeaders = {}) { const body = data == null ? "" : JSON.stringify(data); res.writeHead(status, { "Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff", "Referrer-Policy":"strict-origin-when-cross-origin", ...extraHeaders }); res.end(body); }
function cookie(res, value, age = 0) { res.setHeader("Set-Cookie", `store_session=${value}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${age}${process.env.COOKIE_SECURE === "true" ? "; Secure" : ""}`); }
function getSession(req) { const token = (req.headers.cookie || "").split(";").map(v => v.trim()).find(v => v.startsWith("store_session="))?.slice("store_session=".length); const session = token && sessions.get(token); if (!session || session.expires < Date.now()) { if (token) sessions.delete(token); return null; } session.expires = Date.now() + SESSION_TTL; return token; }
function requireAdmin(req, res) { const token = getSession(req); if (!token) { send(res, 401, { error:"Please sign in again to manage your store." }); return false; } return true; }
function parseBody(req) { return new Promise((resolve, reject) => { let data=""; req.on("data", chunk => { data += chunk; if(data.length > MAX_BODY){ reject(new Error("This request is too large.")); req.destroy(); } }); req.on("end", () => { try { resolve(data ? JSON.parse(data) : {}); } catch { reject(new Error("Please check the submitted information and try again.")); } }); req.on("error", reject); }); }
function cleanText(value, max, required = false) { if (typeof value !== "string") return required ? null : ""; const text = value.trim().slice(0,max); return required && !text ? null : text; }
function validImageUrl(value) { if (!value) return ""; const text=String(value).trim();if(/^\/assets\/[A-Za-z0-9._-]+$/.test(text))return text;try { const url=new URL(text); return ["https:","http:"].includes(url.protocol) ? url.href.slice(0,500) : ""; } catch { return ""; } }
function passwordHash(password, salt) { return crypto.scryptSync(password, salt, 64).toString("hex"); }
function serveStatic(req, res) {
  let pathname; try { pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname); } catch { res.writeHead(400); res.end("Bad request"); return; }
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  if (!["index.html", "styles.css", "site-fixes.css", "app.js", "assets/al-rayes-logo.jpeg"].includes(relative)) { res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"});res.end("Not found");return; }
  const file = path.resolve(ROOT, relative);
  if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404,{"Content-Type":"text/plain; charset=utf-8"});res.end("Not found");return; }
  res.writeHead(200,{"Content-Type":MIME[path.extname(file)]||"application/octet-stream","Cache-Control":path.extname(file)===".html"?"no-cache":"public, max-age=300","X-Content-Type-Options":"nosniff"});fs.createReadStream(file).pipe(res);
}
async function handleApi(req, res, url) {
  const method=req.method;
  if (method === "GET" && url.pathname === "/api/health") return send(res,200,{ok:true});
  if (method === "GET" && url.pathname === "/api/store") return send(res,200,{settings:await storage.getData("settings",storage.defaults.settings),products:await storage.getData("products",[]) });
  if (method === "GET" && url.pathname === "/api/admin/status") return send(res,200,{setupRequired:!await storage.getData("admin",null)});
  if (method === "POST" && url.pathname === "/api/admin/setup") {
    if (await storage.getData("admin",null)) return send(res,409,{error:"The admin account has already been created. Please sign in."});
    const body=await parseBody(req);const password=typeof body.password==="string"?body.password:"";if(password.length<10||password.length>200)return send(res,400,{error:"Choose a password between 10 and 200 characters."});
    const name=cleanText(body.storeName,70)||"YOUR STORE";const salt=crypto.randomBytes(16).toString("hex");const created=await storage.createAdminIfMissing({salt,hash:passwordHash(password,salt)});if(!created)return send(res,409,{error:"The admin account has already been created. Please sign in."});const settings=await storage.getData("settings",storage.defaults.settings);settings.storeName=name;await storage.setData("settings",settings);const token=crypto.randomBytes(32).toString("hex");sessions.set(token,{expires:Date.now()+SESSION_TTL});cookie(res,token,SESSION_TTL/1000);return send(res,201,{ok:true});
  }
  if (method === "POST" && url.pathname === "/api/admin/login") {
    const admin=await storage.getData("admin",null);if(!admin)return send(res,409,{error:"Complete first-time admin setup before signing in."});const body=await parseBody(req);const password=typeof body.password==="string"?body.password:"";const candidate=Buffer.from(passwordHash(password,admin.salt),"hex");const actual=Buffer.from(admin.hash,"hex");if(candidate.length!==actual.length||!crypto.timingSafeEqual(candidate,actual))return send(res,401,{error:"That password didn’t match. Please try again."});const token=crypto.randomBytes(32).toString("hex");sessions.set(token,{expires:Date.now()+SESSION_TTL});cookie(res,token,SESSION_TTL/1000);return send(res,200,{ok:true});
  }
  if (method === "POST" && url.pathname === "/api/admin/logout") { const token=getSession(req);if(token)sessions.delete(token);cookie(res,"",0);return send(res,200,{ok:true}); }
  if (method === "POST" && url.pathname === "/api/orders") {
    const body=await parseBody(req);const name=cleanText(body.name,100,true);const phone=cleanText(body.phone,40,true);const email=cleanText(body.email,200);const notes=cleanText(body.notes,1000);if(!name||!phone)return send(res,400,{error:"Please provide your name and phone number."});if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return send(res,400,{error:"Please enter a valid email address."});
    if(!Array.isArray(body.items)||!body.items.length||body.items.length>30)return send(res,400,{error:"Your order is empty. Add a part before sending a request."});const products=await storage.getData("products",[]);const items=[];for(const entry of body.items){const product=products.find(item=>item.id===entry.id);const quantity=Number(entry.quantity);if(!product||product.availability==="sold-out")return send(res,400,{error:"A part in your order is no longer available. Please review your order."});if(!Number.isInteger(quantity)||quantity<1||quantity>10)return send(res,400,{error:"Please check the quantities in your order."});items.push({id:product.id,name:product.name,quantity,unitPrice:product.price});}
    const id=crypto.randomUUID();const reference=`RG-${new Date().getFullYear()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;const order={id,reference,name,phone,email,notes,items,total:items.reduce((sum,item)=>sum+item.unitPrice*item.quantity,0),status:"new",createdAt:new Date().toISOString()};await storage.addOrder(order);return send(res,201,{reference:order.reference});
  }
  if (url.pathname === "/api/admin/data" && method === "GET") { if(!requireAdmin(req,res))return;return send(res,200,{settings:await storage.getData("settings",storage.defaults.settings),products:await storage.getData("products",[]),orders:await storage.getOrders()}); }
  if (url.pathname === "/api/admin/settings" && method === "PUT") {
    if(!requireAdmin(req,res))return;const body=await parseBody(req);const storeName=cleanText(body.storeName,70,true);const heroTitle=cleanText(body.heroTitle,80,true);const heroDescription=cleanText(body.heroDescription,300,true);const aboutText=cleanText(body.aboutText,500,true);const currency=cleanText(body.currency,8,true);if(!storeName||!heroTitle||!heroDescription||!aboutText||!currency)return send(res,400,{error:"Please fill in each required store detail."});const settings={storeName,currency:currency.toUpperCase(),logoUrl:validImageUrl(body.logoUrl),heroEyebrow:cleanText(body.heroEyebrow,70),heroTitle,heroDescription,aboutText};await storage.setData("settings",settings);return send(res,200,settings);
  }
  if (url.pathname === "/api/admin/products" && method === "POST") {
    if(!requireAdmin(req,res))return;const body=await parseBody(req);const product=normalizeProduct(body);if(!product)return send(res,400,{error:"Please provide a name, category, description and valid price."});product.id=crypto.randomUUID();const products=await storage.getData("products",[]);products.push(product);await storage.setData("products",products);return send(res,201,product);
  }
  const productMatch=url.pathname.match(/^\/api\/admin\/products\/([^/]+)$/);
  if(productMatch){if(!requireAdmin(req,res))return;const id=decodeURIComponent(productMatch[1]);const products=await storage.getData("products",[]);const index=products.findIndex(p=>p.id===id);if(index<0)return send(res,404,{error:"That product could not be found."});if(method==="DELETE"){products.splice(index,1);await storage.setData("products",products);return send(res,204,null);}if(method==="PUT"){const body=await parseBody(req);const product=normalizeProduct(body);if(!product)return send(res,400,{error:"Please provide a name, category, description and valid price."});product.id=id;products[index]=product;await storage.setData("products",products);return send(res,200,product);}}
  const orderMatch=url.pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if(orderMatch&&method==="PATCH"){if(!requireAdmin(req,res))return;const id=decodeURIComponent(orderMatch[1]);const body=await parseBody(req);if(!["new","confirmed","completed","cancelled"].includes(body.status))return send(res,400,{error:"Choose a valid order status."});const updated=await storage.updateOrderStatus(id,body.status);if(!updated)return send(res,404,{error:"That order request could not be found."});return send(res,200,{ok:true});}
  return send(res,404,{error:"This page could not be found."});
}
function normalizeProduct(body) { const name=cleanText(body.name,100,true);const category=cleanText(body.category,40,true);const description=cleanText(body.description,240,true);const price=Number(body.price);const availability=["available","on-request","sold-out"].includes(body.availability)?body.availability:"available";if(!name||!category||!description||!Number.isFinite(price)||price<0||price>1e12)return null;return{name,category,description,price,image:validImageUrl(body.image),badge:cleanText(body.badge,30),availability}; }
const server=http.createServer(async(req,res)=>{
  const url=new URL(req.url,"http://localhost");
  if(url.pathname.startsWith("/api/")){
    if(["POST","PUT","PATCH","DELETE"].includes(req.method)&&process.env.NODE_ENV==="production"){
      const origin=req.headers.origin;const host=req.headers.host;if(origin){try{if(new URL(origin).host!==host)return send(res,403,{error:"This request could not be verified."});}catch{return send(res,403,{error:"This request could not be verified."});}}
    }
    try{return await handleApi(req,res,url);}catch(error){console.error(error);if(!res.headersSent)return send(res,500,{error:process.env.NODE_ENV==="production"?"Something went wrong. Please try again.":error.message||"Something went wrong. Please try again."});res.destroy();}
  }
  if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405,{"Allow":"GET, HEAD"});res.end();return;}
  serveStatic(req,res);
});
storage.initStorage().then(()=>server.listen(PORT,HOST,()=>console.log(`Store ready at http://localhost:${PORT}\nOn first visit, use Admin Access to create your private admin password.`))).catch(async error=>{console.error(`Could not start the store: ${error.message}`);await storage.closeStorage().catch(()=>{});process.exitCode=1;});
for(const signal of ["SIGINT","SIGTERM"])process.on(signal,()=>server.close(()=>storage.closeStorage().finally(()=>process.exit(0))));
