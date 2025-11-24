(function(){
  const products = [
    {id:1, name:'Darckmoon Nova 15"', price:9041.04},
    {id:2, name:'Darckmoon ProTower', price:17393.04},
    {id:3, name:'Darckmoon Ultrabook X', price:6257.04}
  ];

  // LocalStorage keys
  const CART_KEY = 'dm_cart';
  const USERS_KEY = 'dm_users';
  const USER_KEY = 'dm_user';
  const THEME_KEY = 'dm_theme';

  // State
  let cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  let users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  let currentUser = JSON.parse(localStorage.getItem(USER_KEY) || 'null');

  // Helpers
  function saveCart(){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
  function saveUsers(){ localStorage.setItem(USERS_KEY, JSON.stringify(users)); }
  function saveUser(){ localStorage.setItem(USER_KEY, JSON.stringify(currentUser)); }

  function findProduct(id){ return products.find(p => p.id === Number(id)); }

  // UI renderers
  function renderCartCount(){
    const el = document.getElementById('cartCount');
    if(el) el.textContent = cart.reduce((s,i)=>s+i.qty,0);
  }

  function renderCartItems(){
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    if(!container) return;
    container.innerHTML = '';

    if(cart.length===0){ container.innerHTML = '<div class="text-center text-muted">Tu carrito está vacío</div>'; totalEl.textContent = '0'; return; }

    const table = document.createElement('div');
    table.className = 'table-responsive';
    let html = '<table class="table table-borderless align-middle"><tbody>';
    let total = 0;
    cart.forEach(item =>{
      const prod = findProduct(item.id);
      const line = prod.price * item.qty;
      total += line;
      html += `<tr data-id="${item.id}"><td style="width:80px"><img src="assets/product${item.id}.svg" style="height:60px;object-fit:contain"/></td><td>${prod.name}<div class=\"text-muted small\">$${prod.price} c/u</div></td><td style=\"width:170px\">`+
        `<div class=\"input-group input-group-sm\"><button class=\"btn btn-outline-secondary btn-decr\">-</button><input class=\"form-control qty-input text-center\" value=\"${item.qty}\" style=\"width:50px\" /><button class=\"btn btn-outline-secondary btn-incr\">+</button></div>`+
        `</td><td class=\"text-end\">$${line}</td><td style=\"width:40px\"><button class=\"btn btn-sm btn-danger btn-remove\">✕</button></td></tr>`;
    });
    html += '</tbody></table>';
    table.innerHTML = html;
    container.appendChild(table);
    totalEl.textContent = total.toFixed(2);

    // attach events
    container.querySelectorAll('.btn-incr').forEach(b=>b.addEventListener('click', (e)=>{
      const tr = e.target.closest('tr'); const id = tr.dataset.id; changeQty(id,1);
    }));
    container.querySelectorAll('.btn-decr').forEach(b=>b.addEventListener('click', (e)=>{
      const tr = e.target.closest('tr'); const id = tr.dataset.id; changeQty(id,-1);
    }));
    container.querySelectorAll('.btn-remove').forEach(b=>b.addEventListener('click', (e)=>{
      const tr = e.target.closest('tr'); const id = tr.dataset.id; removeItem(id);
    }));
    container.querySelectorAll('.qty-input').forEach(input=>input.addEventListener('change', (e)=>{
      const tr = e.target.closest('tr'); const id = tr.dataset.id; const v = Number(e.target.value) || 1; setQty(id, v);
    }));
  }

  function changeQty(id, delta){
    const it = cart.find(i=>i.id==id);
    if(!it) return;
    it.qty = Math.max(1, it.qty + delta);
    saveCart(); renderCartItems(); renderCartCount();
  }
  function setQty(id, qty){ const it = cart.find(i=>i.id==id); if(!it) return; it.qty = Math.max(1, qty); saveCart(); renderCartItems(); renderCartCount(); }
  function removeItem(id){ cart = cart.filter(i=>i.id!=id); saveCart(); renderCartItems(); renderCartCount(); }

  function addToCart(id){ const idn = Number(id); const it = cart.find(i=>i.id===idn); if(it){ it.qty++; } else { cart.push({id:idn, qty:1}); } saveCart(); renderCartItems(); renderCartCount(); }

  // Authentication (cliente, localStorage)
  async function hashPassword(pw){
    const enc = new TextEncoder().encode(pw);
    const hash = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(hash)).map(b=>b.toString(16).padStart(2,'0')).join('');
  }

  async function registerUser(name,email,password){
    const exists = users.find(u=>u.email===email);
    if(exists) throw new Error('Usuario ya registrado');
    const pwd = await hashPassword(password);
    const user = {id:Date.now(), name, email, password:pwd, created: new Date().toISOString()};
    users.push(user); saveUsers(); return user;
  }

  async function loginUser(email,password){
    const pwd = await hashPassword(password);
    const user = users.find(u=>u.email===email && u.password===pwd);
    if(!user) throw new Error('Credenciales inválidas');
    currentUser = {id:user.id, name:user.name, email:user.email}; saveUser(); return currentUser;
  }

  function logout(){ currentUser = null; localStorage.removeItem(USER_KEY); updateAuthUI(); }

  function updateAuthUI(){
    const openLoginBtn = document.getElementById('openLoginBtn');
    if(!openLoginBtn) return;
    if(currentUser){ openLoginBtn.textContent = currentUser.name; openLoginBtn.classList.remove('btn-outline-light'); openLoginBtn.classList.add('btn-light'); }
    else { openLoginBtn.textContent = 'Entrar'; openLoginBtn.classList.remove('btn-light'); openLoginBtn.classList.add('btn-outline-light'); }
  }

  // Checkout: fill form with user info if logged
  function openCheckout(){
    const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    const custName = document.getElementById('custName');
    const custEmail = document.getElementById('custEmail');
    if(currentUser){ custName.value = currentUser.name; custEmail.value = currentUser.email; }
    modal.show();
  }

  // Generate PDF invoice
  async function generatePDFInvoice(customer){
    // load jsPDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const date = new Date().toLocaleString();
    doc.setFontSize(18); doc.text('Factura Darckmoon',14,20);
    doc.setFontSize(11); doc.text(`Fecha: ${date}`,14,28);
    doc.text(`Cliente: ${customer.name}`,14,34);
    doc.text(`Email: ${customer.email}`,14,40);
    doc.text(`Dirección: ${customer.address}`,14,46);

    let y = 58;
    doc.setFontSize(12); doc.text('Productos:',14,y); y+=6;
    doc.setFontSize(10);
    doc.text('Cantidad',14,y); doc.text('Descripción',40,y); doc.text('Total',160,y,'right'); y+=6;
    let total = 0;
    cart.forEach(item=>{
      const prod = findProduct(item.id);
      const line = prod.price * item.qty; total += line;
      doc.text(String(item.qty),14,y); doc.text(prod.name,40,y); doc.text(`$${line.toFixed(2)}`,160,y,'right'); y+=6;
      if(y>270){ doc.addPage(); y=20; }
    });
    y+=6; doc.setFontSize(12); doc.text(`Total a pagar: $${total.toFixed(2)}`,14,y);

    // Save
    doc.save(`Factura_Darckmoon_${Date.now()}.pdf`);
  }

  // Events wiring
  document.addEventListener('DOMContentLoaded', ()=>{
    // attach buy buttons
    document.querySelectorAll('.btn-buy').forEach(b=>{
      b.addEventListener('click', ()=>{
        addToCart(b.dataset.id);
        // open cart modal
        const modal = new bootstrap.Modal(document.getElementById('cartModal'));
        modal.show();
      });
    });

    // open cart button
    const openCartBtn = document.getElementById('openCartBtn');
    if(openCartBtn) openCartBtn.addEventListener('click', ()=>{
      renderCartItems();
      const modal = new bootstrap.Modal(document.getElementById('cartModal'));
      modal.show();
    });

    // checkout button
    const checkoutBtn = document.getElementById('checkoutBtn');
    if(checkoutBtn) checkoutBtn.addEventListener('click', ()=>{
      const cartModalEl = document.getElementById('cartModal');
      const cartModal = bootstrap.Modal.getInstance(cartModalEl);
      if(cartModal) cartModal.hide();
      openCheckout();
    });

    // theme toggle
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem(THEME_KEY) || 'light';
    if(savedTheme==='dark') document.body.classList.add('dark-mode');
    if(themeToggle) themeToggle.addEventListener('click', ()=>{
      document.body.classList.toggle('dark-mode');
      const active = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, active);
      themeToggle.textContent = active==='dark' ? 'Modo: Oscuro' : 'Modo: Claro';
    });
    // set initial label
    if(themeToggle) themeToggle.textContent = document.body.classList.contains('dark-mode') ? 'Modo: Oscuro' : 'Modo: Claro';

    // login/register flow
    const openLoginBtn = document.getElementById('openLoginBtn');
    if(openLoginBtn) openLoginBtn.addEventListener('click', ()=>{
      const modal = new bootstrap.Modal(document.getElementById('authModal'));
      modal.show();
    });

    document.getElementById('registerForm')?.addEventListener('submit', async (e)=>{
      e.preventDefault();
      try{
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const pw = document.getElementById('regPassword').value;
        await registerUser(name,email,pw);
        alert('Cuenta creada correctamente. Ahora puedes entrar.');
        // switch to login tab
        const loginTab = document.querySelector('#login-tab');
        loginTab.click();
      }catch(err){ alert(err.message); }
    });

    document.getElementById('loginForm')?.addEventListener('submit', async (e)=>{
      e.preventDefault();
      try{
        const email = document.getElementById('loginEmail').value.trim();
        const pw = document.getElementById('loginPassword').value;
        await loginUser(email,pw);
        alert('Inicio de sesión correcto.');
        const modalEl = document.getElementById('authModal');
        const modal = bootstrap.Modal.getInstance(modalEl);
        if(modal) modal.hide();
        updateAuthUI();
      }catch(err){ alert(err.message); }
    });

    // checkout form submit
    document.getElementById('checkoutForm')?.addEventListener('submit', async (e)=>{
      e.preventDefault();
      if(cart.length===0){ alert('Tu carrito está vacío'); return; }
      const customer = {
        name: document.getElementById('custName').value.trim(),
        email: document.getElementById('custEmail').value.trim(),
        address: document.getElementById('custAddress').value.trim(),
        city: document.getElementById('custCity').value.trim(),
        phone: document.getElementById('custPhone').value.trim()
      };
      await generatePDFInvoice(customer);
      // clear cart
      cart = []; saveCart(); renderCartItems(); renderCartCount();
      const modalEl = document.getElementById('checkoutModal');
      const modal = bootstrap.Modal.getInstance(modalEl);
      if(modal) modal.hide();
      alert('Factura generada y descargada. Gracias por tu compra.');
    });

    // initialize UI
    renderCartCount(); renderCartItems(); updateAuthUI();
  });

})();
