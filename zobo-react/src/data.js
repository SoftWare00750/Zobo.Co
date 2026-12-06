/* Mock data + BACKEND PLACEHOLDERS: replace each api stub with a real fetch() */
export const api={
  getProducts:async()=>FLAVOURS,                          // TODO GET /api/products
  getDelivery:async(city)=>CITIES[city],                  // TODO GET /api/delivery?city=
  addToCart:async(item)=>({ok:true,item}),                // TODO POST /api/cart
  quoteCrate:async(counts)=>null,                         // TODO POST /api/crate/quote (priced client-side for now)
  subscribe:async(email)=>({ok:true,email}),              // TODO POST /api/newsletter
  checkout:async(cart)=>alert('Checkout placeholder: connect payment backend.') // TODO POST /api/checkout
};
export const FLAVOURS=[
{k:'c',n:'Classic Hibiscus',d:'The one you grew up on, brewed slower.',p:1500,bg:'#4d0019',w:'#f9a8c4',l:'#a50030',pt:'#f06a9a',e:'🌺',r:'60% 0 60% 0',cr:18000,cc:'#a50030'},
{k:'g',n:'Ginger Kick',d:'Fresh Kaduna ginger that catches the throat.',p:1600,bg:'#b33d12',w:'#fbeed0',l:'#8f1f10',pt:'#f1d58a',e:'🫚',r:'50%',cr:19200,cc:'#b33d12'},
{k:'p',n:'Pineapple Glow',d:'Ripe, golden and gentle on the tart side.',p:1700,bg:'#f0b822',w:'#1f7a35',l:'#b8341c',pt:'#fff0a0',e:'🍍',r:'20%',cr:20400,cc:'#1f7a35'},
{k:'z',n:'Zero Sugar',d:'All the hibiscus, with nothing added to soften it.',p:1600,bg:'#3b0a52',w:'#c9b3ff',l:'#7a0f5a',pt:'#6fbf73',e:'🌿',r:'50% 0',cr:19200,cc:'#8a3fb8'}];
export const CITIES={Lagos:'Same day delivery for ₦1,500, free from ₦20,000. Order before 2pm for delivery today.',Abuja:'Next day delivery for ₦1,800, free from ₦20,000. Order before 5pm for delivery tomorrow.','Port Harcourt':'Next day delivery for ₦2,000, free from ₦25,000. Order before 4pm for delivery tomorrow.'};
export const N=n=>'₦'+Math.round(n).toLocaleString('en-NG');
