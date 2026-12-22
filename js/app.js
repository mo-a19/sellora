const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>'$'+Number(n).toLocaleString(undefined,{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,8);
function seed(){return {
 store:{name:'Lumière Skin Co.',plan:'Growth',tone:'Friendly expert',discountCap:15,aiOn:true},
 user:null,page:'dashboard',convId:'c1',notifOpen:false,
 products:[
  {id:'p1',name:'Ceramide Moisturizer',price:42,stock:86,cat:'Skincare',emoji:'🧴',color:'#e7f6ef',sold:412,desc:'72-hour hydration for dry, sensitive skin.'},
  {id:'p2',name:'Vitamin C Serum',price:58,stock:54,cat:'Skincare',emoji:'🍊',color:'#fff3dd',sold:365,desc:'15% vitamin C for glow and dark spots.'},
  {id:'p3',name:'Gentle Foaming Cleanser',price:28,stock:132,cat:'Skincare',emoji:'🫧',color:'#e8f1ff',sold:298,desc:'pH 5.5 daily cleanser, no tight feeling.'},
  {id:'p4',name:'SPF 50 Invisible Sunscreen',price:34,stock:19,cat:'Sun care',emoji:'☀️',color:'#fff8db',sold:521,desc:'No white cast, gel finish, reef friendly.'},
  {id:'p5',name:'Retinal Night Cream',price:72,stock:41,cat:'Skincare',emoji:'🌙',color:'#f0eaff',sold:187,desc:'Encapsulated retinal, beginner friendly.'},
  {id:'p6',name:'Hydrating Sheet Mask (5-pack)',price:24,stock:210,cat:'Masks',emoji:'🎭',color:'#ffeef4',sold:264,desc:'Instant hydration before events.'},
  {id:'p7',name:'Niacinamide Toner',price:31,stock:73,cat:'Skincare',emoji:'💧',color:'#e6fbff',sold:229,desc:'Pore refining, oil balancing toner.'},
  {id:'p8',name:'Starter Glow Kit',price:89,stock:37,cat:'Kits',emoji:'🎁',color:'#e7f6ef',sold:156,desc:'Cleanser + serum + moisturizer bundle, save 18%.'}],
 convs:[
  {id:'c1',name:'Maya Thompson',phone:'+1 512 ••• 0142',tag:'Hot lead',ai:true,unread:2,msgs:[['in','Hi! My skin is super dry this winter. What do you recommend?'],['out','Hi Maya! For dry winter skin our Ceramide Moisturizer ($42) is the best seller — 72-hour hydration, made for sensitive skin. Want me to send a checkout link?'],['in','Yes please! And is shipping free?']]},
  {id:'c2',name:'Liam Chen',phone:'+1 415 ••• 8891',tag:'Cart abandoned',ai:true,unread:1,msgs:[['in','I left the Glow Kit in my cart yesterday'],['out','No problem Liam — your Starter Glow Kit ($89) is still reserved. I can send a fresh checkout link with free shipping.']]},
  {id:'c3',name:'Sofia Ramirez',phone:'+1 305 ••• 2210',tag:'Order help',ai:false,unread:0,msgs:[['in','Where is my order #SL-1042?'],['out','Hi Sofia, it shipped yesterday and arrives Thursday. Tracking: TRK-884120 (simulated).']]},
  {id:'c4',name:'Emma Wilson',phone:'+1 646 ••• 7734',tag:'New',ai:true,unread:3,msgs:[['in','Do you have anything for dark spots?']]},
  {id:'c5',name:'Noah Patel',phone:'+1 312 ••• 5520',tag:'Repeat buyer',ai:true,unread:0,msgs:[['in','Reorder my sunscreen please'],['out','Done! SPF 50 Invisible Sunscreen ($34) — checkout link sent. Thanks Noah!']]},
  {id:'c6',name:'Ava Johnson',phone:'+1 206 ••• 3318',tag:'Discount ask',ai:true,unread:1,msgs:[['in','Can you do 50% off the serum?']] }],
 orders:[
  {id:'SL-1048',cust:'Maya Thompson',item:'Ceramide Moisturizer',total:42,status:'Paid',date:'Today',track:'Preparing'},
  {id:'SL-1047',cust:'Noah Patel',item:'SPF 50 Invisible Sunscreen',total:34,status:'Shipped',date:'Today',track:'TRK-884118'},
  {id:'SL-1046',cust:'Emma Wilson',item:'Vitamin C Serum',total:58,status:'Paid',date:'Yesterday',track:'Preparing'},
  {id:'SL-1045',cust:'Ava Johnson',item:'Starter Glow Kit',total:89,status:'Delivered',date:'Yesterday',track:'TRK-884101'},
  {id:'SL-1044',cust:'Liam Chen',item:'Niacinamide Toner',total:31,status:'Delivered',date:'2 days ago',track:'TRK-884090'},
  {id:'SL-1043',cust:'Sofia Ramirez',item:'Retinal Night Cream',total:72,status:'Shipped',date:'2 days ago',track:'TRK-884077'},
  {id:'SL-1042',cust:'Sofia Ramirez',item:'Gentle Foaming Cleanser',total:28,status:'Delivered',date:'3 days ago',track:'TRK-884060'},
  {id:'SL-1041',cust:'James Lee',item:'Hydrating Sheet Mask (5-pack)',total:24,status:'Refunded',date:'4 days ago',track:'—'}],
 carts:[
  {id:'k1',cust:'Liam Chen',item:'Starter Glow Kit',total:89,age:'5 hours ago',done:false},
  {id:'k2',cust:'Olivia Brown',item:'Vitamin C Serum',total:58,age:'Yesterday',done:false},
  {id:'k3',cust:'Ethan Davis',item:'Ceramide Moisturizer + Toner',total:73,age:'Yesterday',done:false}],
 campaigns:[
  {id:'m1',name:'Winter Glow Sale',seg:'All opted-in (2,418)',sent:2418,opened:'68%',rev:1840,status:'Sent'},
  {id:'m2',name:'Sunscreen restock alert',seg:'Past sunscreen buyers (864)',sent:864,opened:'74%',rev:1296,status:'Sent'},
  {id:'m3',name:'VIP early access',seg:'Repeat buyers (312)',sent:0,opened:'—',rev:0,status:'Draft'}],
 knowledge:[
  {id:'n1',q:'Shipping',a:'Free shipping on orders over $50. Standard delivery 2–4 business days. Orders placed before 2pm ship same day.'},
  {id:'n2',q:'Returns',a:'60-day happiness guarantee. Full refund, no questions asked, prepaid return label included.'},
  {id:'n3',q:'Discount policy',a:'Maximum discount the AI may offer is 15%. Never promise more. Free shipping over $50 instead.'},
  {id:'n4',q:'Skin advice guardrail',a:'Recommend products for cosmetic concerns only. For medical conditions, suggest seeing a dermatologist and hand over to a human.'}],
 team:[{name:'Mo Ali',role:'Owner/Admin',email:'owner@demo.store'},{name:'Sara Khan',role:'Support Agent',email:'sara@demo.store'},{name:'Ben Carter',role:'Viewer',email:'ben@demo.store'}],
 integrations:{WhatsApp:true,Shopify:true,Stripe:true,'Meta Catalog':false,Zapier:false},
 notifs:[{t:'New hot lead: Emma Wilson asked about dark spots',read:false},{t:'Abandoned cart worth $89 waiting (Liam Chen)',read:false},{t:'SPF 50 stock low — 19 left',read:false},{t:'Campaign “Winter Glow Sale” earned $1,840',read:true}],
 activity:['AI sent checkout link to Maya Thompson','Order SL-1048 paid — $42','Cart recovery message sent to Olivia Brown','Human took over Sofia Ramirez chat','Shopify catalog synced — 8 products']
}}
let S; try{S=JSON.parse(localStorage.getItem('sellora_v1'))||seed()}catch(e){S=seed()}
const save=()=>localStorage.setItem('sellora_v1',JSON.stringify(S));
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),3200)}
const ro=()=>S.user&&S.user.role==='Viewer';
function guard(){if(ro()){toast('Viewer role is read-only. Log in as Owner or Support Agent to make changes.');return true}return false}
function modal(html){$('#modal').innerHTML=`<div class="modalback" onclick="if(event.target===this)closeModal()"><div class="modal">${html}</div></div>`}
function closeModal(){$('#modal').innerHTML=''}
const logo=(h=42)=>`<img class="logo" style="height:${h}px" src="assets/sellora-logo.png" alt="Sellora">`;
/* ---------- AI engine (demo, rule-based + catalog grounded) ---------- */
function aiReply(text){
 const t=text.toLowerCase();
 const disc=t.match(/(\d+)\s*%\s*(off|discount)/)||t.match(/discount/);
 if(disc){const ask=disc[1]?+disc[1]:20;if(ask>S.store.discountCap)return `I can't do ${ask}% — the best I can offer is ${S.store.discountCap}% off with code GLOW${S.store.discountCap}, plus free shipping over $50. Want me to apply it?`;return `Yes! I can apply ${ask}% off for you. Sending your checkout link now.`}
 if(/human|agent|person|call me/.test(t))return 'Of course — connecting you to a human teammate now. They will reply here within a few minutes. (Human handoff)';
 if(/ship|deliver|arrive/.test(t))return S.knowledge[0].a;
 if(/return|refund/.test(t))return S.knowledge[1].a;
 if(/track|order|where/.test(t)){const o=S.orders[0];return `Your latest order ${o.id} (${o.item}) is ${o.status.toLowerCase()}. Tracking: ${o.track} (simulated). Anything else?`}
 if(/eczema|psoriasis|medical|dermatolog|rash/.test(t))return 'That sounds like something a dermatologist should look at — I will connect you to our team for safe guidance. (Guardrail handoff)';
 const hit=S.products.find(p=>t.split(/\W+/).some(w=>w.length>3&&p.name.toLowerCase().includes(w)))||
   (/dry|moistur|hydrat/.test(t)?S.products[0]:/dark spot|glow|vitamin|bright/.test(t)?S.products[1]:/sun|spf/.test(t)?S.products[3]:/cleanser|wash/.test(t)?S.products[2]:/wrinkle|night|retin/.test(t)?S.products[4]:/kit|bundle|starter|set/.test(t)?S.products[7]:/pore|oil|toner/.test(t)?S.products[6]:null);
 if(hit)return {text:`Great choice to ask about! Our ${hit.name} is ${money(hit.price)} — ${hit.desc} ${hit.stock<25?'Only '+hit.stock+' left in stock. ':''}Shall I send a secure checkout link?`,product:hit};
 if(/price|cost|how much/.test(t))return 'Prices range from $24 to $89. Tell me your skin concern and I will recommend the right product with its exact price.';
 if(/hi|hello|hey/.test(t))return `Hi! Welcome to ${S.store.name} 👋 Tell me your skin concern and I will recommend the perfect product.`;
 return 'I can help with product recommendations, prices, shipping, returns and order tracking. What are you looking for today?';
}
const prodCard=p=>`<div class="prodcard"><div class="prodthumb" style="background:${p.color}">${p.emoji}</div><div style="flex:1"><b>${esc(p.name)}</b><div class="small muted">${esc(p.desc)}</div><b style="color:var(--green)">${money(p.price)}</b></div><button class="btn sm" onclick="checkoutLink('${p.id}')">Buy</button></div>`;
function checkoutLink(id){const p=S.products.find(x=>x.id===id);toast(`Secure checkout link sent for ${p.name} — ${money(p.price)} (simulated payment)`)}
/* ---------- Landing ---------- */
let landChat=[['in','Hi! My skin is dry and dull. What should I use?'],['out','Hi! For dry, dull skin I recommend our Ceramide Moisturizer ($42) for deep hydration, plus Vitamin C Serum ($58) for glow. Want a checkout link for both with free shipping?']];
function landing(){
 $('#app').innerHTML=`
 <nav class="nav"><div class="wrap navin">${logo()}<div class="navlinks"><a href="#how">How it works</a><a href="#features">Features</a><a href="#pricing">Pricing</a><a href="#faq">FAQ</a></div><button class="btn ghost sm" onclick="authView()">Log in</button><button class="btn sm" onclick="authView()">Try live demo</button></div></nav>
 <header class="hero"><div class="wrap herogrid"><div>
  <span class="pill">● WhatsApp AI Sales Agent for ecommerce</span>
  <h1>Sell on WhatsApp <em>while you sleep.</em></h1>
  <p class="sub">Sellora connects your Shopify catalog to an AI agent that chats on WhatsApp, recommends the right products, sends checkout links, tracks orders and recovers abandoned carts — handing over to a human whenever it matters.</p>
  <ul class="cp-check"><li>No credit card required</li><li>Replies in under 5 seconds</li><li>Real catalog, real stock</li><li>Human handoff anytime</li></ul><div class="cp-rating"><span class="cp-stars">★★★★★</span><span><b>Demo experience</b> · built for stores selling on WhatsApp</span></div><div class="cta"><button class="btn" onclick="authView()">Try the live demo →</button><a class="btn ghost" href="#try">Chat with the AI</a></div>
  <div class="trust">No credit card · Demo store data is fictional · Messaging & payments simulated in demo</div>
  <div class="stats" style="margin-top:36px;text-align:left"><div><b>24/7</b><span>Always selling</span></div><div><b>&lt;5s</b><span>Reply time</span></div><div><b>+31%</b><span>Cart recovery*</span></div><div><b>15%</b><span>Max AI discount cap</span></div></div>
 </div>
 <div class="cp-stack"><figure class="cp-photo"><img src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80" alt="Small retail store ready for customers"><figcaption>Your store · selling on WhatsApp</figcaption></figure><div class="phone" id="try"><div class="screen">
  <div class="wahead"><img src="assets/sellora-icon.png" alt=""><div><b>${esc(S.store.name)}</b><div class="small">online · replies instantly</div></div><span class="pill" style="margin-left:auto">AI agent</span></div>
  <div class="chat" id="landChat">${landChat.map(m=>`<div class="msg ${m[0]}">${esc(m[1])}<small>${m[0]==='out'?'Sellora AI ✓✓':'Customer'}</small></div>`).join('')}</div>
  <form class="chatform" onsubmit="return landSend(event)"><input id="landInput" placeholder="Ask about a product, price, shipping…" autocomplete="off"><button class="send" aria-label="Send">➤</button></form>
 </div></div></div></div></header>
 <section id="how"><div class="wrap"><span class="eyebrow">How it works</span><h2>From chat to checkout in under a minute</h2><p class="lead">Connect your store once. Sellora does the selling, your team handles the moments that need a human.</p>
 <div class="grid3">
  <div class="card"><div class="icon">🛍️</div><h3>1. Connect your catalog</h3><p>Sync Shopify products, prices and stock. The AI only recommends what is actually in stock, at the real price.</p></div>
  <div class="card"><div class="icon">💬</div><h3>2. AI chats & recommends</h3><p>Customers ask on WhatsApp. Sellora answers from your policies, recommends products with cards, and respects your discount cap.</p></div>
  <div class="card"><div class="icon">💳</div><h3>3. Checkout & recovery</h3><p>Secure checkout links, order tracking updates, and automatic abandoned-cart recovery messages that bring buyers back.</p></div>
 </div></div></section>
 <section id="features" style="background:#fff"><div class="wrap"><span class="eyebrow">Features</span><h2>Everything a WhatsApp sales team needs</h2>
 <div class="grid3">
  ${[['📥','Shared inbox','AI and humans in one inbox. Take over any chat with one tap; AI pauses instantly.'],['🛒','Abandoned cart recovery','Timed WhatsApp nudges with fresh checkout links turn lost carts into orders.'],['📦','Order tracking','Customers ask “where is my order?” and get live status without your team lifting a finger.'],['📣','Broadcast campaigns','Opted-in segments, templates and revenue attribution for every campaign.'],['🧠','Knowledge & guardrails','Teach policies, set a hard discount cap, and force human handoff for sensitive topics.'],['📊','Revenue reports','Conversion, product revenue, campaign ROI and agent performance at a glance.']].map(f=>`<div class="card"><div class="icon">${f[0]}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('')}
 </div></div></section>
 <section><div class="wrap">
<div class="cp-panel"><div><span class="cp-kicker">Product recommendations</span><h3>Recommend like your best salesperson</h3><p>Sellora reads your catalog and policies, then suggests in-stock products with prices and checkout links inside WhatsApp.</p><ul><li>Only real products and prices</li><li>Discount cap always respected</li><li>Product cards in chat</li></ul></div><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80" alt="Bright ecommerce retail store"></div>
<div class="cp-panel rev"><div><span class="cp-kicker">Cart recovery</span><h3>Bring abandoned carts back to checkout</h3><p>Timed WhatsApp nudges answer objections, resend checkout links and convert carts your store already paid to attract.</p><ul><li>Automatic recovery sequences</li><li>Fresh checkout link every time</li><li>Revenue attributed per campaign</li></ul></div><img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80" alt="Customer paying at checkout"></div>
<div class="cp-panel"><div><span class="cp-kicker">Human handoff</span><h3>AI speed, human judgement</h3><p>Your team sees every conversation in one inbox and can take over instantly. AI pauses, context stays.</p><ul><li>Shared team inbox</li><li>Order history beside the chat</li><li>Sensitive topics routed to humans</li></ul></div><img src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1200&q=80" alt="Store team helping customers"></div>
<span class="eyebrow">How it works</span><h2 style="margin-top:14px">From first message to paid order in 5 steps</h2><div class="cp-steps">${[['Connect','Sync Shopify catalog, stock and policies.'],['Chat','Customer asks on WhatsApp anytime.'],['Recommend','AI suggests the right in-stock product.'],['Checkout','Secure payment link inside the chat.'],['Recover','Carts and orders are followed up.']].map((x,i)=>`<div class="cp-step"><b>${i+1}</b><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
<div class="cp-benefits">${[['Sell after hours','Customers get answers and checkout links at midnight too.'],['Fewer lost carts','Recovery messages turn hesitation into paid orders.'],['Less support load','Tracking, sizing and policy questions answered instantly.']].map(x=>`<div class="card"><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div>
<h2>Built for stores customers message first</h2><div class="cp-audience">
<div class="cp-aud"><img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80" alt="Featured product photography"><div><h3>Shopify brands</h3><p>Stores that want WhatsApp to become a real sales channel.</p></div></div>
<div class="cp-aud"><img src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80" alt="Ecommerce team working on laptops"><div><h3>Lean support teams</h3><p>Small teams handling more chats without losing the human touch.</p></div></div>
<div class="cp-aud"><img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80" alt="Customer shopping and paying by phone"><div><h3>Mobile-first shoppers</h3><p>Customers who prefer chatting and paying from their phone.</p></div></div>
</div></div></section>
<section id="pricing"><div class="wrap"><span class="eyebrow">Pricing</span><h2>Simple plans that grow with your store</h2>
 <div class="pricegrid">
  ${[['Starter',49,['500 AI chats / month','Catalog sync','Checkout links','Order tracking']],['Growth',99,['2,500 AI chats / month','Abandoned cart recovery','Broadcast campaigns','Human handoff + inbox','Revenue reports']],['Scale',199,['Unlimited AI chats','Multi-store','Custom guardrails','Priority support','API + Zapier']]].map((p,i)=>`<div class="card price ${i===1?'hot':''}">${i===1?'<span class="pill">Most popular</span>':''}<h3>${p[0]}</h3><div class="amt">${money(p[1])}<span class="small muted">/month</span></div><ul>${p[2].map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn ${i===1?'':'ghost'}" style="width:100%" onclick="authView()">Start with ${p[0]}</button></div>`).join('')}
 </div><p class="small muted">*Illustrative demo figures. Demo checkout is simulated — no real payment is taken.</p></div></section>
 <section id="faq" style="background:#fff"><div class="wrap"><span class="eyebrow">FAQ</span><h2>Questions, answered</h2>
 ${[['Does it work with Shopify?','Yes — catalog, stock and orders sync from Shopify. WooCommerce and custom stores connect via API in production.'],['Can the AI offer big discounts?','No. You set a hard discount cap (15% in this demo). The AI refuses anything above it and offers free shipping instead.'],['When does a human take over?','Whenever a customer asks, or the topic is sensitive. Your team sees every chat in the shared inbox and can take over instantly.'],['Is this demo real?','The demo store, customers and orders are fictional. WhatsApp messaging and payments are simulated and labelled. Production uses WhatsApp Business API, Shopify and Stripe.']].map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
 <div class="final" style="margin-top:44px"><h2>Your next sale is already on WhatsApp.</h2><p>Open the live demo and watch Sellora sell, recover carts and hand over to humans.</p><button class="btn" onclick="authView()">Try the live demo →</button></div>
 </div></section>
 <footer><div class="wrap" style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">${logo(34)}<span>Sellora — WhatsApp AI Sales Agent · Demo data fictional · Messaging & payments simulated</span><span style="margin-left:auto">Built by Mo Ali · Full-Stack Developer</span></div></footer>`;
}
function landSend(e){e.preventDefault();const v=$('#landInput').value.trim();if(!v)return false;landChat.push(['in',v]);landing();const c=$('#landChat');c.scrollTop=c.scrollHeight;
 setTimeout(()=>{const r=aiReply(v);landChat.push(['out',typeof r==='string'?r:r.text]);landing();const c2=$('#landChat');if(c2)c2.scrollTop=c2.scrollHeight;$('#landInput')?.focus()},650);return false}
/* ---------- Auth ---------- */
function authView(){
 $('#app').innerHTML=`<div class="auth"><div class="authside">${logo(54)}<h2 style="color:#fff">Sell on WhatsApp while you sleep.</h2><p style="color:#b9cdc5;line-height:1.6">AI product recommendations, checkout links, order tracking and cart recovery — with human handoff whenever it matters.</p><p class="small" style="color:#8fa8a0">Demo store “${esc(S.store.name)}” is fictional. Messaging & payments are simulated.</p></div>
 <div class="authform"><div class="authbox"><button class="btn ghost sm" onclick="landing()">← Back to site</button><h2 style="font-size:30px">Welcome to Sellora</h2><p class="muted">Log in, create your store workspace, or jump into the demo.</p>
 <form onsubmit="return login(event)"><div class="field"><label>Email</label><input id="em" type="email" required placeholder="you@store.com"></div><div class="field"><label>Password</label><input id="pw" type="password" required placeholder="••••••••"></div><button class="btn" style="width:100%">Log in</button></form>
 <form onsubmit="return signup(event)" style="margin-top:18px"><div class="field"><label>New store name</label><input id="sn" placeholder="Your Store Co."></div><button class="btn ghost" style="width:100%">Create store workspace</button></form>
 <div class="demo"><b class="small muted">ONE-CLICK DEMO ACCOUNTS</b>
 ${[['Owner/Admin','Full access — catalog, campaigns, billing'],['Support Agent','Inbox, orders and customers'],['Viewer','Read-only reports and dashboard']].map(r=>`<button onclick="demoLogin('${r[0]}')">${r[0]}<small>${r[1]}</small></button>`).join('')}
 </div></div></div></div>`;
}
function enter(name,role){S.user={name,role};S.page='dashboard';save();app();toast(`Welcome, ${name} (${role})`)}
function demoLogin(role){enter(role==='Owner/Admin'?'Mo Ali':role==='Support Agent'?'Sara Khan':'Ben Carter',role)}
function login(e){e.preventDefault();enter($('#em').value.split('@')[0]||'Store Owner','Owner/Admin');return false}
function signup(e){e.preventDefault();const n=$('#sn').value.trim();if(n)S.store.name=n;enter('Store Owner','Owner/Admin');return false}
function logout(){S.user=null;save();landing()}
/* ---------- App shell ---------- */
const PAGES=[['dashboard','▦','Dashboard'],['inbox','💬','Inbox'],['catalog','🛍️','Catalog'],['orders','📦','Orders'],['campaigns','📣','Campaigns'],['ai','🧠','AI Studio'],['reports','📊','Reports'],['team','👥','Team & Billing'],['integrations','🔌','Integrations'],['settings','⚙️','Settings']];
function app(){
 const unread=S.notifs.filter(n=>!n.read).length;
 $('#app').innerHTML=`<div class="shell">
 <aside class="side">${logo(44)}<div class="store"><b>${esc(S.store.name)}</b>${S.store.plan} plan · Demo data</div>
 <nav class="snav">${PAGES.map(p=>`<button class="${S.page===p[0]?'on':''}" onclick="go('${p[0]}')"><span>${p[1]}</span>${p[2]}${p[0]==='inbox'&&S.convs.some(c=>c.unread)?` <span class="pill" style="margin-left:auto">${S.convs.reduce((a,c)=>a+c.unread,0)}</span>`:''}</button>`).join('')}</nav>
 <div class="sidefoot">${esc(S.user.name)}<br>${esc(S.user.role)}<br><button class="btn ghost sm" style="margin-top:10px" onclick="logout()">Log out</button></div></aside>
 <main class="main"><div class="topbar"><h2>${PAGES.find(p=>p[0]===S.page)[2]}</h2><span class="pill">Demo · simulated messaging</span><div class="sp"></div>
 <button class="bell" onclick="toggleNotifs()" aria-label="Notifications">🔔${unread?`<i>${unread}</i>`:''}</button>
 <button class="btn ghost sm" onclick="landing()">View site</button></div>
 ${S.notifOpen?`<div class="panel" style="margin:0 0 16px"><h3>Notifications</h3>${S.notifs.map(n=>`<div class="row"><span>${n.read?'○':'●'}</span><div class="grow">${esc(n.t)}</div></div>`).join('')}<button class="btn sm" style="margin-top:12px" onclick="markRead()">Mark all read</button></div>`:''}
 <div id="page"></div></main></div>
 <nav class="bottomnav">${PAGES.slice(0,5).map(p=>`<button class="${S.page===p[0]?'on':''}" onclick="go('${p[0]}')"><span>${p[1]}</span>${p[2]}</button>`).join('')}</nav>`;
 renderPage();
}
function go(p){S.page=p;save();app();window.scrollTo(0,0)}
function toggleNotifs(){S.notifOpen=!S.notifOpen;app()}
function markRead(){S.notifs.forEach(n=>n.read=true);save();app()}
function renderPage(){({dashboard,inbox,catalog,orders,campaigns,ai:aiStudio,reports,team,integrations,settings}[S.page]||dashboard)()}
/* ---------- Dashboard ---------- */
function dashboard(){
 const rev=S.orders.filter(o=>o.status!=='Refunded').reduce((a,o)=>a+o.total,0);
 $('#page').innerHTML=`
 <div class="kpis">
  ${[['AI chats today','128','▲ 18% vs yesterday'],['Orders via WhatsApp',S.orders.length,'▲ 12% this week'],['Revenue (demo)',money(rev),'▲ 9% this week'],['Carts recovered','23','▲ $1,642 recovered']].map(k=>`<div class="kpi"><span>${k[0]}</span><b>${k[1]}</b><small>${k[2]}</small></div>`).join('')}
 </div>
 <div class="cols2"><div class="panel"><h3>WhatsApp revenue — last 7 days</h3><div class="bars">${[42,58,50,74,66,92,84].map(h=>`<div class="bar" style="height:${h}%"></div>`).join('')}</div><div class="barlab">${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<span>${d}</span>`).join('')}</div></div>
 <div class="panel"><h3>Sales funnel</h3>${[['Chats started',128],['Product recommended',96],['Checkout sent',61],['Paid orders',38]].map((f,i)=>`<div class="row"><div class="grow">${f[0]}</div><b>${f[1]}</b><span class="pill gray">${Math.round(f[1]/128*100)}%</span></div>`).join('')}
 <h3 style="margin-top:20px">Needs attention</h3>${S.carts.filter(c=>!c.done).map(c=>`<div class="row"><div class="grow"><b>${esc(c.cust)}</b><p>${esc(c.item)} · ${money(c.total)} · ${c.age}</p></div><button class="btn sm" onclick="recoverCart('${c.id}')">Recover</button></div>`).join('')||'<p class="muted">All carts recovered 🎉</p>'}</div></div>
 <div class="cols2"><div class="panel"><h3>Recent orders</h3><table><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr>${S.orders.slice(0,5).map(o=>`<tr><td><b>${o.id}</b></td><td>${esc(o.cust)}</td><td>${money(o.total)}</td><td>${statusPill(o.status)}</td></tr>`).join('')}</table></div>
 <div class="panel"><h3>Live activity</h3>${S.activity.map(a=>`<div class="row"><span>●</span><div class="grow small">${esc(a)}</div></div>`).join('')}</div></div>`;
}
const statusPill=s=>`<span class="pill ${s==='Delivered'?'':s==='Refunded'?'red':s==='Shipped'?'amber':'gray'}">${s}</span>`;
/* ---------- Inbox ---------- */
function inbox(){
 const c=S.convs.find(x=>x.id===S.convId)||S.convs[0];
 const custOrders=S.orders.filter(o=>o.cust===c.name);
 $('#page').innerHTML=`<div class="inbox">
 <div class="convlist">${S.convs.map(x=>`<div class="conv ${x.id===c.id?'on':''}" onclick="openConv('${x.id}')"><b>${esc(x.name)} ${x.unread?`<span class="pill">${x.unread}</span>`:''}</b><p>${esc(x.msgs[x.msgs.length-1][1])}</p><span class="pill ${x.ai?'':'amber'}">${x.ai?'AI handling':'Human'}</span> <span class="pill gray">${esc(x.tag)}</span></div>`).join('')}</div>
 <div class="thread"><div class="wahead"><img src="assets/sellora-icon.png" alt=""><div><b>${esc(c.name)}</b><div class="small">${esc(c.phone)} · WhatsApp (simulated)</div></div>
 <button class="btn sm" style="margin-left:auto;background:${c.ai?'#f5a623':'var(--green)'}" onclick="takeover()">${c.ai?'Take over':'Resume AI'}</button></div>
 <div class="chat" id="threadChat">${c.msgs.map(m=>`<div class="msg ${m[0]}">${esc(m[1])}<small>${m[0]==='out'?(c.ai?'Sellora AI':'You')+' ✓✓':'Customer'}</small></div>`).join('')}</div>
 <form class="chatform" onsubmit="return sendMsg(event)"><input id="msgInput" placeholder="${c.ai?'Simulate a customer message…':'Reply as human…'}" autocomplete="off"><button class="send">➤</button></form></div>
 <div class="panel" style="margin:0"><h3>Customer profile</h3><p><b>${esc(c.name)}</b><br><span class="muted small">${esc(c.phone)}</span></p><span class="pill">${esc(c.tag)}</span>
 <h3 style="margin-top:18px">Order history</h3>${custOrders.length?custOrders.map(o=>`<div class="row"><div class="grow"><b>${o.id}</b><p>${esc(o.item)}</p></div><b>${money(o.total)}</b></div>`).join(''):'<p class="muted small">No orders yet — AI is working on the first one.</p>'}
 <button class="btn ghost sm" style="margin-top:14px" onclick="toast('Checkout link sent to ${esc(c.name)} (simulated)')">Send checkout link</button></div></div>`;
 const t=$('#threadChat');if(t)t.scrollTop=t.scrollHeight;
}
function openConv(id){S.convId=id;const c=S.convs.find(x=>x.id===id);c.unread=0;save();app()}
function takeover(){if(guard())return;const c=S.convs.find(x=>x.id===S.convId);c.ai=!c.ai;S.activity.unshift(c.ai?`AI resumed chat with ${c.name}`:`Human took over ${c.name} chat`);save();app();toast(c.ai?'AI resumed — it will reply automatically':'You took over — AI paused for this chat')}
function sendMsg(e){e.preventDefault();if(guard())return false;const v=$('#msgInput').value.trim();if(!v)return false;const c=S.convs.find(x=>x.id===S.convId);
 if(c.ai){c.msgs.push(['in',v]);save();app();setTimeout(()=>{const r=aiReply(v);c.msgs.push(['out',typeof r==='string'?r:r.text]);if(/human|connecting you/.test(c.msgs[c.msgs.length-1][1]))c.ai=false;save();if(S.page==='inbox')app()},700)}
 else{c.msgs.push(['out',v]);save();app()}
 return false}
/* ---------- Catalog ---------- */
let catQ='';
// Rows render on their own so typing in the search box never replaces the input.
function productRows(){
 const list=S.products.filter(p=>(p.name+p.cat).toLowerCase().includes(catQ.toLowerCase()));
 return `<tr><th>Product</th><th class="hideM">Category</th><th>Price</th><th>Stock</th><th class="hideM">Sold</th><th></th></tr>
 ${list.map(p=>`<tr><td><div style="display:flex;gap:12px;align-items:center"><div class="prodthumb" style="background:${p.color};width:44px;height:44px">${p.emoji}</div><div><b>${esc(p.name)}</b><div class="small muted">${esc(p.desc)}</div></div></div></td><td class="hideM">${esc(p.cat)}</td><td><b>${money(p.price)}</b></td>
 <td>${p.stock<25?`<span class="pill amber">${p.stock} low</span>`:p.stock} <button class="btn ghost sm" onclick="stock('${p.id}',10)">+10</button></td><td class="hideM">${p.sold}</td>
 <td class="right"><button class="btn ghost sm" onclick="productForm('${p.id}')">Edit</button> <button class="btn ghost sm" onclick="delProduct('${p.id}')">Delete</button></td></tr>`).join('')||'<tr><td colspan="6" class="muted">No products match.</td></tr>'}`;
}
function catalog(){
 $('#page').innerHTML=`<div class="toolbar"><input placeholder="Search products…" value="${esc(catQ)}" oninput="catQ=this.value;$('#productRows').innerHTML=productRows()">
 <button class="btn ghost" onclick="shopifySync()">↻ Sync Shopify (simulated)</button><button class="btn" onclick="productForm()">+ Add product</button></div>
 <div class="panel" style="margin:0"><table id="productRows">${productRows()}
 </table></div>
 <div class="panel"><h3>Import products (CSV)</h3><p class="muted small">Paste rows as <b>name,price,stock</b> — one per line.</p><div class="field"><textarea id="csv" rows="3" placeholder="Rose Water Mist,26,80"></textarea></div><button class="btn sm" onclick="importCsv()">Import</button></div>`;
}
function stock(id,n){if(guard())return;S.products.find(p=>p.id===id).stock+=n;save();app();toast('Stock updated')}
function delProduct(id){if(guard())return;S.products=S.products.filter(p=>p.id!==id);save();app();toast('Product deleted')}
function shopifySync(){if(guard())return;S.activity.unshift(`Shopify catalog synced — ${S.products.length} products`);save();toast(`Shopify sync complete (simulated) — ${S.products.length} products, prices & stock up to date`)}
function importCsv(){if(guard())return;const rows=$('#csv').value.trim().split('\n').filter(Boolean);let n=0;rows.forEach(r=>{const[a,b,c]=r.split(',');if(a&&b){S.products.push({id:uid(),name:a.trim(),price:+b||0,stock:+c||0,cat:'Imported',emoji:'🛍️',color:'#e7f6ef',sold:0,desc:'Imported product.'});n++}});save();app();toast(n?`Imported ${n} product(s)`:'Nothing imported — check format name,price,stock')}
function productForm(id){if(guard())return;const p=S.products.find(x=>x.id===id)||{name:'',price:'',stock:'',cat:'Skincare',emoji:'🧴',desc:''};
 modal(`<h3>${id?'Edit':'Add'} product</h3><form onsubmit="return saveProduct(event,'${id||''}')">
 ${[['name','Product name',p.name],['price','Price ($)',p.price],['stock','Stock',p.stock],['cat','Category',p.cat],['emoji','Emoji',p.emoji],['desc','Short description',p.desc]].map(f=>`<div class="field"><label>${f[1]}</label><input id="pf_${f[0]}" value="${esc(f[2])}" required></div>`).join('')}
 <button class="btn" style="width:100%">${id?'Save changes':'Add product'}</button></form>`)}
function saveProduct(e,id){e.preventDefault();const v=k=>$('#pf_'+k).value.trim();
 const data={name:v('name'),price:+v('price')||0,stock:+v('stock')||0,cat:v('cat'),emoji:v('emoji')||'🛍️',desc:v('desc')};
 if(id)Object.assign(S.products.find(p=>p.id===id),data);else S.products.unshift({id:uid(),color:'#e7f6ef',sold:0,...data});
 save();closeModal();app();toast('Product saved — AI can recommend it now');return false}
/* ---------- Orders ---------- */
let ordQ='';
function orderRows(){
 const list=S.orders.filter(o=>(o.id+o.cust+o.item+o.status).toLowerCase().includes(ordQ.toLowerCase()));
 return `<tr><th>Order</th><th>Customer</th><th class="hideM">Item</th><th>Total</th><th>Status</th><th></th></tr>
 ${list.map(o=>`<tr><td><b>${o.id}</b><div class="small muted">${o.date}</div></td><td>${esc(o.cust)}</td><td class="hideM">${esc(o.item)}</td><td><b>${money(o.total)}</b></td><td>${statusPill(o.status)}</td><td class="right"><button class="btn ghost sm" onclick="orderDetail('${o.id}')">View</button></td></tr>`).join('')||'<tr><td colspan="6" class="muted">No orders match.</td></tr>'}`;
}
function orders(){
 $('#page').innerHTML=`<div class="toolbar"><input placeholder="Search orders, customers…" value="${esc(ordQ)}" oninput="ordQ=this.value;$('#orderRows').innerHTML=orderRows()"><button class="btn ghost" onclick="exportOrders()">Export CSV</button></div>
 <div class="panel" style="margin:0"><table id="orderRows">${orderRows()}</table></div>`;
}
function orderDetail(id){const o=S.orders.find(x=>x.id===id);const next={Paid:'Shipped',Shipped:'Delivered'}[o.status];
 modal(`<h3>Order ${o.id}</h3><p><b>${esc(o.cust)}</b> · ${o.date}</p><div class="row"><div class="grow">${esc(o.item)}</div><b>${money(o.total)}</b></div>
 <div class="row"><div class="grow">Payment (simulated)</div>${o.status==='Refunded'?statusPill('Refunded'):'<span class="pill">Paid via checkout link</span>'}</div>
 <div class="row"><div class="grow">Tracking</div><b>${esc(o.track)}</b></div><div class="row"><div class="grow">Status</div>${statusPill(o.status)}</div>
 ${next&&!ro()?`<button class="btn" style="width:100%;margin-top:16px" onclick="advanceOrder('${o.id}','${next}')">Mark as ${next} + WhatsApp update</button>`:''}
 <button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Close</button>`)}
function advanceOrder(id,st){if(guard())return;const o=S.orders.find(x=>x.id===id);o.status=st;if(st==='Shipped')o.track='TRK-'+Math.floor(100000+Math.random()*899999);S.activity.unshift(`Order ${id} ${st.toLowerCase()} — WhatsApp update sent (simulated)`);save();closeModal();app();toast(`Order ${id} marked ${st}. Customer notified on WhatsApp (simulated).`)}
function exportOrders(){const csv='order,customer,item,total,status\n'+S.orders.map(o=>[o.id,o.cust,'"'+o.item+'"',o.total,o.status].join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='sellora-orders.csv';a.click();toast('Orders CSV downloaded')}
/* ---------- Campaigns ---------- */
function campaigns(){
 $('#page').innerHTML=`<div class="cols2"><div class="panel" style="margin:0"><h3>Abandoned carts</h3>
 ${S.carts.map(c=>`<div class="row"><div class="grow"><b>${esc(c.cust)}</b><p>${esc(c.item)} · ${c.age}</p></div><b>${money(c.total)}</b>${c.done?'<span class="pill">Recovered ✓</span>':`<button class="btn sm" onclick="recoverCart('${c.id}')">Send recovery</button>`}</div>`).join('')}
 <p class="small muted">Recovery messages are simulated in this demo. Production sends via WhatsApp Business API to opted-in customers only.</p></div>
 <div class="panel" style="margin:0"><h3>New broadcast</h3><form onsubmit="return sendCampaign(event)">
 <div class="field"><label>Campaign name</label><input id="cn" required placeholder="Weekend Glow Sale"></div>
 <div class="field"><label>Segment (opted-in only)</label><select id="cs"><option>All opted-in (2,418)</option><option>Repeat buyers (312)</option><option>Past sunscreen buyers (864)</option><option>Cart abandoners (148)</option></select></div>
 <div class="field"><label>Message template</label><textarea id="cm" rows="3" required>Hi {{name}}! Your glow routine is waiting — 15% off this weekend with code GLOW15. Shop here: {{checkout_link}}</textarea></div>
 <button class="btn" style="width:100%">Send broadcast (simulated)</button></form></div></div>
 <div class="panel"><h3>Campaign history</h3><table><tr><th>Campaign</th><th class="hideM">Segment</th><th>Sent</th><th>Opened</th><th>Revenue</th><th>Status</th></tr>
 ${S.campaigns.map(m=>`<tr><td><b>${esc(m.name)}</b></td><td class="hideM">${esc(m.seg)}</td><td>${m.sent.toLocaleString()}</td><td>${m.opened}</td><td><b>${money(m.rev)}</b></td><td>${statusPill(m.status==='Sent'?'Delivered':'Paid').replace('Delivered','Sent').replace('Paid','Draft')}</td></tr>`).join('')}</table></div>`;
}
function recoverCart(id){if(guard())return;const c=S.carts.find(x=>x.id===id);if(!c||c.done)return;c.done=true;
 S.orders.unshift({id:'SL-'+(1049+S.orders.length),cust:c.cust,item:c.item,total:c.total,status:'Paid',date:'Today',track:'Preparing'});
 S.notifs.unshift({t:`Cart recovered: ${c.cust} paid ${money(c.total)}`,read:false});S.activity.unshift(`Cart recovered — ${c.cust} ${money(c.total)}`);
 save();app();toast(`Recovery message sent — ${c.cust} completed checkout ${money(c.total)} (simulated)`)}
function sendCampaign(e){e.preventDefault();if(guard())return false;const seg=$('#cs').value;const sent=+seg.match(/\(([\d,]+)\)/)[1].replace(',','');
 S.campaigns.unshift({id:uid(),name:$('#cn').value,seg,sent,opened:'—',rev:0,status:'Sent'});save();app();toast(`Broadcast sent to ${sent.toLocaleString()} opted-in customers (simulated)`);return false}
/* ---------- AI Studio ---------- */
let playChat=[['in','Can you do 50% off the Vitamin C Serum?']];
function aiStudio(){
 $('#page').innerHTML=`<div class="cols2"><div>
 <div class="panel" style="margin:0"><h3>Store knowledge — what the AI may say</h3>
 ${S.knowledge.map(k=>`<div class="row"><div class="grow"><b>${esc(k.q)}</b><p>${esc(k.a)}</p></div><button class="btn ghost sm" onclick="editKnowledge('${k.id}')">Edit</button></div>`).join('')}
 <form onsubmit="return addKnowledge(event)" style="margin-top:14px"><div class="field"><input id="kq" placeholder="Topic (e.g. Gift wrapping)" required></div><div class="field"><textarea id="ka" rows="2" placeholder="Exact answer the AI should give…" required></textarea></div><button class="btn sm">Teach the AI</button></form></div>
 <div class="panel"><h3>Guardrails</h3>
 <div class="row"><div class="grow"><b>AI agent active</b><p>When off, all chats wait for humans.</p></div><button class="toggle ${S.store.aiOn?'on':''}" onclick="toggleAi()" aria-label="Toggle AI"></button></div>
 <div class="row"><div class="grow"><b>Maximum discount AI may offer</b><p>Hard cap — AI refuses anything above this.</p></div><b>${S.store.discountCap}%</b><button class="btn ghost sm" onclick="setCap()">Change</button></div>
 <div class="row"><div class="grow"><b>Medical / sensitive topics</b><p>Always hand over to a human.</p></div><span class="pill">Enforced</span></div>
 <div class="row"><div class="grow"><b>Tone</b><p>${esc(S.store.tone)}</p></div><button class="btn ghost sm" onclick="setTone()">Change</button></div></div></div>
 <div class="thread" style="align-self:start"><div class="wahead"><img src="assets/sellora-icon.png" alt=""><div><b>AI Playground</b><div class="small">Test replies before customers see them</div></div></div>
 <div class="chat" id="playChat">${playChat.map(m=>`<div class="msg ${m[0]}">${esc(m[1])}<small>${m[0]==='out'?'Sellora AI ✓✓':'Test customer'}</small></div>`).join('')}</div>
 <form class="chatform" onsubmit="return playSend(event)"><input id="playInput" placeholder="Try: 50% off? shipping? dry skin?" autocomplete="off"><button class="send">➤</button></form>
 <div style="padding:12px;background:#fff"><button class="btn ghost sm" onclick="playChat=[['in','Hi! What do you recommend for dry skin?']];aiStudio()">Reset test</button> <span class="small muted">Demo AI is rule-based + catalog grounded, labelled honestly.</span></div></div></div>`;
 const c=$('#playChat');if(c)c.scrollTop=c.scrollHeight;
}
function playSend(e){e.preventDefault();const v=$('#playInput').value.trim();if(!v)return false;playChat.push(['in',v]);aiStudio();
 setTimeout(()=>{const r=aiReply(v);playChat.push(['out',typeof r==='string'?r:r.text]);if(S.page==='ai')aiStudio()},600);return false}
function toggleAi(){if(guard())return;S.store.aiOn=!S.store.aiOn;save();app();toast(S.store.aiOn?'AI agent active':'AI paused — chats wait for humans')}
function setCap(){if(guard())return;modal(`<h3>Discount cap</h3><form onsubmit="return saveCap(event)"><div class="field"><label>Maximum % the AI may offer</label><input id="cap" type="number" min="0" max="50" value="${S.store.discountCap}" required></div><button class="btn" style="width:100%">Save cap</button></form>`)}
function saveCap(e){e.preventDefault();S.store.discountCap=Math.min(50,Math.max(0,+$('#cap').value||0));S.knowledge[2].a=`Maximum discount the AI may offer is ${S.store.discountCap}%. Never promise more. Free shipping over $50 instead.`;save();closeModal();app();toast(`Discount cap set to ${S.store.discountCap}%`);return false}
function setTone(){if(guard())return;modal(`<h3>AI tone</h3>${['Friendly expert','Playful & casual','Premium & minimal','Direct & sales-focused'].map(t=>`<div class="row"><div class="grow"><b>${t}</b></div><button class="btn ${S.store.tone===t?'':'ghost'} sm" onclick="S.store.tone='${t}';save();closeModal();app();toast('Tone updated')">${S.store.tone===t?'Active':'Use'}</button></div>`).join('')}`)}
function editKnowledge(id){if(guard())return;const k=S.knowledge.find(x=>x.id===id);modal(`<h3>${esc(k.q)}</h3><form onsubmit="return saveKnowledge(event,'${id}')"><div class="field"><textarea id="ka2" rows="4" required>${esc(k.a)}</textarea></div><button class="btn" style="width:100%">Save answer</button></form>`)}
function saveKnowledge(e,id){e.preventDefault();S.knowledge.find(x=>x.id===id).a=$('#ka2').value;save();closeModal();app();toast('Knowledge updated — AI uses it immediately');return false}
function addKnowledge(e){e.preventDefault();if(guard())return false;S.knowledge.push({id:uid(),q:$('#kq').value,a:$('#ka').value});save();app();toast('AI taught a new answer');return false}
/* ---------- Reports ---------- */
function reports(){
 const top=[...S.products].sort((a,b)=>b.sold*b.price-a.sold*a.price).slice(0,5);const max=top[0].sold*top[0].price;
 $('#page').innerHTML=`<div class="kpis">${[['Chat → order conversion','29.7%','▲ 4.1 pts'],['Avg. order value','$52','▲ $6'],['Cart recovery rate','31%','▲ 5 pts'],['AI resolution rate','86%','14% human handoff']].map(k=>`<div class="kpi"><span>${k[0]}</span><b>${k[1]}</b><small>${k[2]}</small></div>`).join('')}</div>
 <div class="cols2"><div class="panel"><h3>Revenue by product (demo)</h3>${top.map(p=>`<div class="row"><div class="grow"><b>${esc(p.name)}</b><div style="height:10px;background:#eef3f1;border-radius:99px;margin-top:6px"><div style="height:10px;border-radius:99px;background:var(--green);width:${Math.round(p.sold*p.price/max*100)}%"></div></div></div><b>${money(p.sold*p.price)}</b></div>`).join('')}</div>
 <div class="panel"><h3>Channel & agent performance</h3>${[['WhatsApp AI',86],['Human agents',14]].map(c=>`<div class="row"><div class="grow">${c[0]} handled</div><b>${c[1]}%</b></div>`).join('')}
 ${[['Avg. first reply','4 sec'],['Avg. human takeover','3 min'],['Customer satisfaction','4.8 / 5'],['Campaign revenue','$3,136']].map(r=>`<div class="row"><div class="grow">${r[0]}</div><b>${r[1]}</b></div>`).join('')}
 <p class="small muted">Illustrative demo metrics from fictional store data.</p></div></div>`;
}
/* ---------- Team & Billing ---------- */
function team(){
 $('#page').innerHTML=`<div class="cols2"><div class="panel" style="margin:0"><h3>Team</h3>
 ${S.team.map(t=>`<div class="row"><div class="prodthumb" style="background:var(--wa);width:42px;height:42px;font-size:16px;font-weight:800">${esc(t.name[0])}</div><div class="grow"><b>${esc(t.name)}</b><p>${esc(t.email)}</p></div><span class="pill gray">${esc(t.role)}</span></div>`).join('')}
 <form onsubmit="return invite(event)" style="margin-top:14px"><div class="field"><input id="inv" type="email" placeholder="teammate@store.com" required></div><button class="btn sm">Invite teammate (simulated)</button></form></div>
 <div class="panel" style="margin:0"><h3>Billing — ${esc(S.store.plan)} plan</h3>
 ${[['Starter',49],['Growth',99],['Scale',199]].map(p=>`<div class="row"><div class="grow"><b>${p[0]}</b><p>${money(p[1])}/month</p></div>${S.store.plan===p[0]?'<span class="pill">Current</span>':`<button class="btn ghost sm" onclick="switchPlan('${p[0]}',${p[1]})">Switch</button>`}</div>`).join('')}
 <h3 style="margin-top:20px">Invoices (simulated)</h3>${[['Jun 2026','$99 · Paid'],['May 2026','$99 · Paid'],['Apr 2026','$49 · Paid']].map(i=>`<div class="row"><div class="grow">${i[0]}</div><b>${i[1]}</b></div>`).join('')}</div></div>`;
}
function invite(e){e.preventDefault();if(guard())return false;S.team.push({name:$('#inv').value.split('@')[0],role:'Support Agent',email:$('#inv').value});save();app();toast('Invite sent (simulated)');return false}
function switchPlan(name,price){if(guard())return;modal(`<h3>Switch to ${name} — ${money(price)}/month</h3><p class="muted">Simulated checkout. No real payment is taken in this demo. Production uses Stripe.</p><button class="btn" style="width:100%" onclick="S.store.plan='${name}';save();closeModal();app();toast('Plan switched to ${name} (simulated)')">Confirm simulated checkout</button><button class="btn ghost" style="width:100%;margin-top:10px" onclick="closeModal()">Cancel</button>`)}
/* ---------- Integrations / Settings ---------- */
function integrations(){
 const desc={WhatsApp:'WhatsApp Business API number & templates',Shopify:'Catalog, stock and order sync',Stripe:'Checkout links & payments','Meta Catalog':'Product catalog for WhatsApp shop',Zapier:'Connect 5,000+ apps'};
 $('#page').innerHTML=`<div class="panel" style="margin:0;max-width:760px"><h3>Integrations</h3>
 ${Object.keys(S.integrations).map(k=>`<div class="row"><div class="grow"><b>${k}</b><p>${desc[k]} · ${S.integrations[k]?'Connected (simulated)':'Not connected'}</p></div><button class="toggle ${S.integrations[k]?'on':''}" onclick="toggleInt('${k}')" aria-label="Toggle ${k}"></button></div>`).join('')}
 <p class="small muted">Demo toggles only — no real accounts are connected and no keys are stored. Production keys live in hosting environment variables, never in chat or code.</p></div>`;
}
function toggleInt(k){if(guard())return;S.integrations[k]=!S.integrations[k];save();app();toast(`${k} ${S.integrations[k]?'connected':'disconnected'} (simulated)`)}
function settings(){
 $('#page').innerHTML=`<div class="panel" style="margin:0;max-width:680px"><h3>Store settings</h3>
 <form onsubmit="return saveSettings(event)"><div class="field"><label>Store name</label><input id="stName" value="${esc(S.store.name)}" required></div>
 <div class="field"><label>AI tone</label><select id="stTone">${['Friendly expert','Playful & casual','Premium & minimal','Direct & sales-focused'].map(t=>`<option ${S.store.tone===t?'selected':''}>${t}</option>`).join('')}</select></div>
 <button class="btn">Save settings</button></form>
 <div class="row" style="margin-top:18px"><div class="grow"><b>Reset demo data</b><p>Restore the fictional demo store, chats and orders.</p></div><button class="btn ghost sm" onclick="resetDemo()">Reset</button></div>
 <p class="small muted">Honest limits: static HTML/CSS/JS + localStorage demo. Fictional data, simulated WhatsApp messaging/payments, rule-based demo AI. Production: Next.js + Supabase + WhatsApp Business API + Shopify + Stripe + OpenAI/Claude server-side.</p></div>`;
}
function saveSettings(e){e.preventDefault();if(guard())return false;S.store.name=$('#stName').value;S.store.tone=$('#stTone').value;save();app();toast('Settings saved');return false}
function resetDemo(){const u=S.user;S=seed();S.user=u;save();app();toast('Demo data reset')}
/* ---------- Boot ---------- */
if(S.user)app();else landing();
