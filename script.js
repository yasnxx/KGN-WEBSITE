/* ============================================================
   DATA
   ============================================================ */
const CARS = [
  {brand:"TATA ",model:"SAFARI",year:2024,price:195000,kms:290000,trans:"MANUAl",fuel:"PETROL",img:"https://kgn-cars.s3.ap-south-1.amazonaws.com/Resources/TataSafari.jpg"},
  {brand:"Honda",model:"CR-V",year:2019,price:24800,kms:38000,trans:"Automatic",fuel:"Hybrid",img:"photo-1568605114967-8130f3a36994"},
  {brand:"Ford",model:"F-150",year:2021,price:32000,kms:25000,trans:"Automatic",fuel:"Diesel",img:"photo-1533473359331-0135ef1b58bf"},
  {brand:"Toyota",model:"Corolla",year:2018,price:15900,kms:52000,trans:"Manual",fuel:"Petrol",img:"photo-1502877338535-766e1452684a"},
  {brand:"Honda",model:"Civic",year:2021,price:19400,kms:18000,trans:"Automatic",fuel:"Petrol",img:"photo-1541899481282-d53bffe3c35d"},
  {brand:"Ford",model:"Mustang",year:2017,price:27300,kms:41000,trans:"Manual",fuel:"Petrol",img:"photo-1511919884226-fd3cad34687c"},
  {brand:"Toyota",model:"RAV4",year:2022,price:28900,kms:12000,trans:"Automatic",fuel:"Hybrid",img:"photo-1525609004556-c46c7d6cf023"},
  {brand:"Honda",model:"Accord",year:2016,price:14200,kms:61000,trans:"Automatic",fuel:"Petrol",img:"photo-1547038577-da80abbc4f19"},
  {brand:"Ford",model:"Explorer",year:2014,price:11800,kms:78000,trans:"Automatic",fuel:"Petrol",img:"photo-1580273916550-e323be2ae537"},
];

const TRAVEL = [
  {emoji:"🏖️",name:"Goa Beach Holiday",days:"5 Days / 4 Nights",price:499,flag:"🔥 Popular",items:["5-star beach resort","All meals included","Airport transfers","Water sports activities","Sunset cruise"]},
  {emoji:"🏔️",name:"Manali Adventure",days:"7 Days / 6 Nights",price:699,items:["Mountain resort stay","Adventure activities","Local guide included","River rafting","Camping experience"]},
  {emoji:"🌴",name:"Kerala Backwaters",days:"4 Days / 3 Nights",price:399,items:["Houseboat stay","Ayurvedic spa","All transfers","Kathakali show","Tea plantation visit"]},
  {emoji:"🏛️",name:"Rajasthan Heritage",days:"6 Days / 5 Nights",price:599,items:["Heritage hotel stay","Fort and palace tours","Camel safari","Cultural shows","All meals included"]},
  {emoji:"🏝️",name:"Andaman Islands",days:"5 Days / 4 Nights",price:799,items:["Beach resort stay","Scuba diving","Island hopping","Glass bottom boat","All transfers"]},
  {emoji:"🏔️",name:"Ladakh Expedition",days:"8 Days / 7 Nights",price:999,flag:"💎 Premium",items:["Luxury camp stay","Pangong Lake visit","Monastery tours","Mountain biking","Professional guide"]},
];

const TESTIMONIALS = [
  {text:"Great experience buying my first car. The team was very helpful!",name:"John D."},
  {text:"Booked a Kerala trip for my family. Everything was perfectly organized!",name:"Sarah M."},
  {text:"Best prices in town for used cars. Highly recommended!",name:"Mike R."},
];

const img = (id,w=800) => id;

/* ============================================================
   CARD BUILDERS
   ============================================================ */
function carCardHTML(c){
  return `
  <div class="car-card reveal in-view" data-brand="${c.brand.toLowerCase()}" data-price="${c.price}" data-year="${c.year}" data-name="${c.brand.toLowerCase()} ${c.model.toLowerCase()}">
    <div class="car-media">
      <img src="${img(c.img)}" alt="${c.brand} ${c.model}">
      <span class="car-badge">${c.year}</span>
    </div>
    <div class="car-info">
      <h3>${c.brand} ${c.model}</h3>
      <p class="car-price">₹${c.price.toLocaleString()}</p>
      <div class="car-specs">
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>${c.kms.toLocaleString()} kms</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/></svg>${c.trans}</span>
        <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2v6h6M8 22V10M8 10 3 15M8 10l5 5"/></svg>${c.fuel}</span>
      </div>
      <a href="#" class="btn btn-teal btn-sm btn-block" data-nav="contact">Inquire Now</a>
    </div>
  </div>`;
}

function travelCardHTML(t){
  return `
  <div class="travel-card reveal in-view ${t.flag ? 'featured' : ''}">
    ${t.flag ? `<span class="travel-flag">${t.flag}</span>` : ''}
    <h3>${t.emoji} ${t.name}</h3>
    <p class="travel-duration">${t.days}</p>
    <p class="travel-price">₹${t.price}<span> per person</span></p>
    <ul class="travel-list">
      ${t.items.map(i => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>${i}</li>`).join("")}
    </ul>
    <a href="#" class="btn btn-teal btn-block" data-nav="contact">Book Now</a>
  </div>`;
}

function testiCardHTML(t){
  return `
  <div class="testi-card reveal in-view">
    <p class="testi-stars">★★★★★</p>
    <p>"${t.text}"</p>
    <p class="testi-name">— ${t.name}</p>
  </div>`;
}

/* ============================================================
   RENDER STATIC CONTENT
   ============================================================ */
document.getElementById("homeFeaturedCars").innerHTML = CARS.slice(0,3).map(carCardHTML).join("");
document.getElementById("homeFeaturedTravel").innerHTML = TRAVEL.slice(0,3).map(travelCardHTML).join("");
document.getElementById("testimonials").innerHTML = TESTIMONIALS.map(testiCardHTML).join("");
document.getElementById("allTravelGrid").innerHTML = TRAVEL.map(travelCardHTML).join("");

const allCarsGrid = document.getElementById("allCarsGrid");
allCarsGrid.innerHTML = CARS.map(carCardHTML).join("");

/* ============================================================
   CAR FILTERING
   ============================================================ */
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const yearFilter = document.getElementById("yearFilter");
const sortCars = document.getElementById("sortCars");
const carSearch = document.getElementById("carSearch");
const carsCount = document.getElementById("carsCount");
const carsEmpty = document.getElementById("carsEmpty");

function applyCarFilters(){
  const brand = brandFilter.value;
  const price = priceFilter.value;
  const year = yearFilter.value;
  const q = carSearch.value.trim().toLowerCase();

  let visibleCount = 0;
  const cards = Array.from(allCarsGrid.children);

  cards.forEach(card => {
    let show = true;
    if (brand && card.dataset.brand !== brand) show = false;
    if (q && !card.dataset.name.includes(q)) show = false;

    if (price && show){
      const p = parseInt(card.dataset.price);
      if (price === "30000+"){ if (p < 30000) show = false; }
      else {
        const [min, max] = price.split("-").map(Number);
        if (p < min || p > max) show = false;
      }
    }
    if (year && show){
      const y = parseInt(card.dataset.year);
      if (year === "2020+" && y < 2020) show = false;
      if (year === "2015-2019" && (y < 2015 || y > 2019)) show = false;
      if (year === "2010-2014" && (y < 2010 || y > 2014)) show = false;
      if (year === "older" && y >= 2010) show = false;
    }
    card.style.display = show ? "" : "none";
    if (show) visibleCount++;
  });

  // sorting
  const sortVal = sortCars.value;
  if (sortVal){
    const sorted = cards.filter(c => c.style.display !== "none").sort((a,b) => {
      if (sortVal === "price-asc") return a.dataset.price - b.dataset.price;
      if (sortVal === "price-desc") return b.dataset.price - a.dataset.price;
      if (sortVal === "year-desc") return b.dataset.year - a.dataset.year;
      return 0;
    });
    sorted.forEach(c => allCarsGrid.appendChild(c));
  }

  carsCount.textContent = `${visibleCount} car${visibleCount !== 1 ? "s" : ""} found`;
  carsEmpty.style.display = visibleCount === 0 ? "block" : "none";
}
[brandFilter, priceFilter, yearFilter, sortCars].forEach(el => el.addEventListener("change", applyCarFilters));
carSearch.addEventListener("input", applyCarFilters);
applyCarFilters();

/* ============================================================
   NAV / PAGE ROUTING
   ============================================================ */
const navLinks = document.querySelectorAll("[data-nav]");
const pages = document.querySelectorAll(".page");
const navMenu = document.getElementById("navMenu");
const hamburger = document.getElementById("hamburger");

function goToPage(name){
  pages.forEach(p => p.classList.toggle("active", p.dataset.page === name));
  document.querySelectorAll(".nav-menu a").forEach(a => a.classList.toggle("active", a.dataset.nav === name));
  window.scrollTo({top:0, behavior:"instant" in window ? "instant" : "auto"});
  navMenu.classList.remove("open");
  hamburger.classList.remove("open");
  document.title = name === "home" ? "KGN Cars — Quality Used Cars & Curated Travel Packages" : `${name.charAt(0).toUpperCase()+name.slice(1)} — KGN Cars`;
  runReveal();
}
navLinks.forEach(link => link.addEventListener("click", (e) => {
  e.preventDefault();
  goToPage(link.dataset.nav);
}));

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navMenu.classList.toggle("open");
});

/* ============================================================
   CONTACT FORM
   ============================================================ */
const contactForm = document.getElementById("contactForm");
const formBody = document.getElementById("formBody");
const formSuccess = document.getElementById("formSuccess");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formBody.classList.add("hide");
  formSuccess.classList.add("show");
});
document.getElementById("sendAnother").addEventListener("click", () => {
  contactForm.reset();
  formSuccess.classList.remove("show");
  formBody.classList.remove("hide");
});

/* ============================================================
   ANIMATED STAT COUNTERS (About page)
   ============================================================ */
let statsAnimated = false;
function animateStats(){
  if (statsAnimated) return;
  statsAnimated = true;
  const targets = [
    {el:document.getElementById("statCars"), val:350, suf:"+"},
    {el:document.getElementById("statTrips"), val:800, suf:"+"},
    {el:document.getElementById("statCustomers"), val:1200, suf:"+"},
    {el:document.getElementById("statYears"), val:6, suf:"+"},
  ];
  targets.forEach(t => {
    let start = null;
    const duration = 1200;
    function step(ts){
      if (!start) start = ts;
      const progress = Math.min((ts-start)/duration, 1);
      t.el.textContent = Math.round(t.val * (1 - Math.pow(1-progress,3))) + t.suf;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
function runReveal(){
  const els = document.querySelectorAll(".reveal:not(.in-view)");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      }
    });
  }, {threshold:0.15});
  els.forEach(el => obs.observe(el));

  const aboutSection = document.querySelector('[data-page="about"] .about-stats');
  if (aboutSection){
    const statsObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) animateStats(); });
    }, {threshold:0.4});
    statsObs.observe(aboutSection);
  }
}
runReveal();

/* ============================================================
   SCROLL TO TOP BUTTON
   ============================================================ */
const scrollTopBtn = document.getElementById("scrollTop");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("show", window.scrollY > 500);
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
