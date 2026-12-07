// The original REST backend remains available for local development.
// The public portfolio demo uses a browser-only dataset with no network writes.
export const DEMO_MODE = !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  || new URLSearchParams(location.search).has('demo')
  || new URLSearchParams(location.search).has('preview');
const PREVIEW_MODE = new URLSearchParams(location.search).has('preview');
const STATE_KEY = 'shopease-demo-v1';
const customer = { name: 'Demo Customer', email: 'demo@example.com', phone: '0600000000', address: 'Demo Street', city: 'Youssoufia', postalCode: '46300' };
const catalog = [
  { id: 1, name: 'Studio Headphones', description: 'Wireless over-ear headphones with soft cushions.', price: 89, stock: 12, categoryId: 1, categoryName: 'Electronics', icon: 'headphones', color: '#536c92' },
  { id: 2, name: 'Mechanical Keyboard', description: 'Compact keyboard with comfortable tactile keys.', price: 74, stock: 8, categoryId: 1, categoryName: 'Electronics', icon: 'keyboard', color: '#758399' },
  { id: 3, name: 'Everyday Backpack', description: 'A versatile everyday bag with a padded laptop pocket.', price: 39, stock: 15, categoryId: 2, categoryName: 'Accessories', icon: 'bag', color: '#82755b' },
  { id: 4, name: 'Travel Bottle', description: 'Reusable insulated bottle for work and travel.', price: 24, stock: 20, categoryId: 2, categoryName: 'Accessories', icon: 'bottle', color: '#527e72' },
  { id: 5, name: 'Desk Lamp', description: 'Minimal lamp with a warm adjustable light.', price: 48, stock: 0, categoryId: 3, categoryName: 'Home & Office', icon: 'lamp', color: '#9a775d' },
  { id: 6, name: 'Wireless Mouse', description: 'A compact ergonomic mouse for daily productivity.', price: 32, stock: 18, categoryId: 1, categoryName: 'Electronics', icon: 'mouse', color: '#637482' },
  { id: 7, name: 'Daily Notebook', description: 'A hardcover notebook made for planning and ideas.', price: 14, stock: 30, categoryId: 3, categoryName: 'Home & Office', icon: 'book', color: '#8b6e87' },
  { id: 8, name: 'Desk Clock', description: 'A understated analog clock for your workspace.', price: 29, stock: 5, categoryId: 3, categoryName: 'Home & Office', icon: 'clock', color: '#87927a' },
  { id: 9, name: 'Portable Speaker', description: 'Small Bluetooth speaker with clear audio.', price: 55, stock: 10, categoryId: 1, categoryName: 'Electronics', icon: 'speaker', color: '#657f91' }
];
const drawings = {
 headphones:'<path d="M95 143V116a65 65 0 0 1 130 0v27" fill="none" stroke="currentColor" stroke-width="21" stroke-linecap="round"/><rect x="80" y="127" width="39" height="75" rx="16" fill="currentColor"/><rect x="201" y="127" width="39" height="75" rx="16" fill="currentColor"/>',
 keyboard:'<rect x="58" y="79" width="204" height="124" rx="13" fill="currentColor"/><g fill="#fff" opacity=".65">'+Array.from({length:48},(_,i)=>'<rect x="'+(72+(i%12)*15)+'" y="'+(93+Math.floor(i/12)*19)+'" width="11" height="14" rx="2"/>').join('')+'<rect x="115" y="173" width="95" height="14" rx="3"/></g>',
 bag:'<rect x="106" y="66" width="108" height="140" rx="24" fill="currentColor"/><path d="M137 66v-8q0-25 23-25t23 25v8" stroke="currentColor" stroke-width="12" fill="none"/><rect x="119" y="141" width="82" height="50" rx="12" stroke="#fff" stroke-opacity=".65" fill="none" stroke-width="3"/>',
 bottle:'<rect x="132" y="54" width="56" height="28" rx="7" fill="currentColor"/><rect x="110" y="77" width="100" height="135" rx="25" fill="currentColor"/><path d="M125 101v73" stroke="#fff" stroke-width="5" stroke-opacity=".28" stroke-linecap="round"/>',
 lamp:'<path d="M160 75v124M116 203h88" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"/><path d="M111 54h98l26 66H85Z" fill="currentColor"/><ellipse cx="160" cy="120" rx="75" ry="6" fill="#ffdfac"/>',
 mouse:'<rect x="113" y="45" width="94" height="168" rx="46" fill="currentColor"/><path d="M160 50v56" stroke="#fff" stroke-opacity=".55" stroke-width="3"/><rect x="154" y="71" width="12" height="25" rx="6" fill="#fff" opacity=".7"/>',
 book:'<rect x="100" y="51" width="120" height="164" rx="8" fill="currentColor"/><path d="M116 55v156M135 110h55M135 125h45" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3"/><rect x="189" y="52" width="9" height="164" fill="#fff" opacity=".2"/>',
 clock:'<circle cx="160" cy="133" r="76" fill="currentColor"/><circle cx="160" cy="133" r="62" fill="#f7f8fb"/><path d="M160 87v46l35 22" stroke="currentColor" stroke-width="6" stroke-linecap="round" fill="none"/>',
 speaker:'<rect x="91" y="67" width="138" height="139" rx="28" fill="currentColor"/><circle cx="160" cy="136" r="46" fill="#182537" opacity=".6"/><circle cx="160" cy="136" r="35" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="3"/><circle cx="160" cy="85" r="4" fill="#fff"/>'
};
function imageFor(product) {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 250"><rect width="320" height="250" rx="20" fill="#f0f3f7"/><ellipse cx="160" cy="220" rx="107" ry="10" fill="#1d3046" opacity=".08"/><g color="'+product.color+'">'+drawings[product.icon]+'</g></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
function freshState() {
  return { products: catalog.map(p=>({...p,image:imageFor(p)})), reservations: [] };
}
let state;
function readState() {
  if (PREVIEW_MODE) return freshState();
  if (state) return state;
  try { const stored=JSON.parse(localStorage.getItem(STATE_KEY)); if (stored && Array.isArray(stored.products) && Array.isArray(stored.reservations)) return state=stored; } catch {}
  return state=freshState();
}
function saveState(next) {
  state=next;
  try { localStorage.setItem(STATE_KEY,JSON.stringify(next)); } catch {}
}
export function productImage(image) {
  if (DEMO_MODE) return image && image.startsWith('data:image/svg+xml') ? image : imageFor(catalog[0]);
  return new URL(image, 'http://localhost:3000').href;
}
const send=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json'}});
export async function apiFetch(path, options={}) {
  if (!DEMO_MODE) return fetch(new URL(path, 'http://localhost:3000'), options);
  const url = new URL(path, 'https://demo.invalid');
  const data = readState();
  const method = (options.method || 'GET').toUpperCase();
  if (url.pathname === '/api/products' && method === 'GET') {
    const q = (url.searchParams.get('search') || '').toLowerCase();
    const category = url.searchParams.get('categoryId');
    const max = url.searchParams.get('maxPrice');
    const min = url.searchParams.get('minPrice');
    const stock = url.searchParams.get('inStock');
    return send(data.products.filter(p => (!q || (p.name+' '+p.description).toLowerCase().includes(q)) &&
      (!category || String(p.categoryId)===category) &&
      (max===null || p.price<=Number(max)) && (min===null || p.price>=Number(min)) &&
      (stock===null || (p.stock>0)===(stock==='true'))));
  }
  if (url.pathname === '/api/reservations' && method === 'GET') {
    const email = (url.searchParams.get('email') || '').toLowerCase().trim();
    return send(data.reservations.filter(r=>r.customer.email===email).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)));
  }
  if (PREVIEW_MODE) return send({message:'Open the live demo to make a reservation.'},403);
  if (url.pathname === '/api/reservations' && method === 'POST') {
    const body=JSON.parse(options.body || '{}');
    const p=data.products.find(p=>String(p.id)===String(body.productId));
    const qty=Number(body.quantity);
    if (!p || !Number.isInteger(qty) || qty<1 || qty>p.stock) return send({message:'Insufficient stock.'},409);
    const item={id: crypto.randomUUID(),productId:p.id,productName:p.name,quantity:qty,unitPrice:p.price,total:p.price*qty,status:'pending',customer:{...customer},notes:'',createdAt:new Date().toISOString()};
    p.stock-=qty;
    data.reservations.push(item);saveState(data);return send(item,201);
  }
  if (url.pathname.startsWith('/api/reservations/') && method === 'PATCH') {
    const r=data.reservations.find(r=>String(r.id)===url.pathname.split('/').pop());
    const status=JSON.parse(options.body || '{}').status;
    if (!r || r.status!=='pending' || !['confirmed','cancelled'].includes(status)) return send({message:'Only pending reservations may be updated.'},409);
    if (status==='cancelled') { const p=data.products.find(p=>p.id===r.productId);if(p) p.stock+=r.quantity; }
    r.status=status;saveState(data);return send(r);
  }
  return send({message:'Not found.'},404);
}

export function setupDemoNotice() {
  if (!DEMO_MODE) return;
  document.body.classList.add('demo-mode');
  if (PREVIEW_MODE) document.body.classList.add('preview-mode');
  const notice=document.createElement('aside');
  notice.className='demo-notice';
  notice.textContent='Portfolio demo · Sample products and fictional customer details. No payments or live orders. Data stays in this browser.';
  document.querySelector('header')?.after(notice);
  const form=document.getElementById('form-yellowPanel');
  if (form) {
    for (const [key,value] of Object.entries(customer)) {
      const field=form.elements.namedItem(key);
      if (field) { field.defaultValue=value; field.value=value; field.readOnly=true; }
    }
    if(form.elements.namedItem('notes')) {form.elements.namedItem('notes').placeholder='Notes disabled in demo';form.elements.namedItem('notes').readOnly=true;}
  }
  const email=document.getElementById('reservation-email');
  if(email) {
    email.placeholder='demo@example.com';
    const btn=document.createElement('button');btn.type='button';btn.className='demo-search';btn.textContent='Find demo reservations';
    btn.addEventListener('click',()=>{ email.value='demo@example.com';email.dispatchEvent(new Event('change')); });
    email.parentNode.append(btn);
  }
}
