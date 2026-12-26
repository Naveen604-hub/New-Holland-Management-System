
const tractors = [
  {
    id: "NH-3600 TX",
    name: "New Holland 3600",
    series: "Compact Series",
    hp: 36,
    drive: "2WD",
    price: 338000,
    priceRange: "₹3.38 Lakh*",
    idealFor: "Orchards & vineyards",
    engine: "Compact diesel engine",
    rigCompatible: false,
    image: "3600.png"
  },
  {
    id: "NH-4510",
    name: "New Holland 4510",
    series: "NX Series",
    hp: 35,
    drive: "2WD",
    price: 537000,
    priceRange: "₹5.37 – 5.57 Lakh*",
    idealFor: "Small to medium farms",
    engine: "45 HP fuel-efficient engine",
    rigCompatible: false,
    image: "4510.png"
  },
  {
    id: "NH-5500",
    name: "New Holland 5500",
    series: "NX Series",
    hp: 42,
    drive: "2WD",
    price: 666000,
    priceRange: "₹6.66 – 6.86 Lakh*",
    idealFor: "Daily cultivation & haulage",
    engine: "50 HP engine",
    rigCompatible: false,
    image: "5500.png"
  },
  {
    id: "NH-5510",
    name: "New Holland 5510",
    series: "NX Series",
    hp: 55,
    drive: "2WD",
    price: 686000,
    priceRange: "₹6.86 – 7.06 Lakh*",
    idealFor: "All-round farming",
    engine: "55 HP engine",
    rigCompatible: false,
    image: "5510.png"
  },
  {
    id: "NH-7500",
    name: "New Holland 7500",
    series: "Turbo Series",
    hp: 75,
    drive: "4WD",
    price: 743000,
    priceRange: "₹7.43 Lakh*",
    idealFor: "Wet fields & light post-hole digging",
    engine: "75 HP with double metal face sealing",
    rigCompatible: true,
    image: "7500.png"
  },
  

 
  {
    id: "NH-5630-4wd",
    name: "New Holland 5630 TX Plus 4WD",
    series: "TX Plus Series",
    hp: 75,
    drive: "4WD",
    price: 1553000,
    priceRange: "₹15.53 – 15.73 Lakh*",
    idealFor: "Industrial DTH borewell & hard-rock rigs",
    engine: "75 HP Trem IV CRDI engine",
    rigCompatible: true,
    image: "5630.png"
  }
];

const rigs = [
  {
    id: "rig-dth-hardrock",
    name: "Tractor Mounted Hard Rock DTH Rig",
    type: "DTH Borewell",
    minHp: 65,
    hpLabel: "65 – 75 HP (5620 / 5630)",
    depth: "Up to 150 m (500 ft)",
    boreDiameter: "150 mm (6 inch)",
    drivePower: "PTO + Hydraulic Rotary Head",
    price: 925000,
    priceDisplay: "₹9.25 Lakh*",
    notes: "Heavy channel mast, 4 hydraulic leveling jacks, ideal for agricultural borewells.",
    image: "Mounting.png"
  },
  {
    id: "rig-waterwell-semi",
    name: "Semi-Automatic Water Well Drill Rig",
    type: "DTH Borewell",
    minHp: 65,
    hpLabel: "65 – 75 HP (5620 / 5630 4WD)",
    depth: "150 – 200 m (500 – 650 ft)",
    boreDiameter: "115 – 200 mm (4.5 – 8 inch)",
    drivePower: "Full Hydraulic (180–230 bar)",
    price: 1850000,
    priceDisplay: "₹18.50 Lakh*",
    notes: "Includes hydraulic pipe-lifting mast, mud pump provision, and heavy sub-frame.",
    image: "Mountingbore.png"
  },
  {
    id: "rig-piling-dth",
    name: "Tractor Mounted DTH Piling Rig",
    type: "Piling & Auger",
    minHp: 75,
    hpLabel: "75 HP ( 7500 4WD)",
    depth: "Up to 200 m",
    boreDiameter: "200 – 400 mm",
    drivePower: "High-Torque Hydraulic Mast",
    price: 2700000,
    priceDisplay: "₹27.00 Lakh*",
    notes: "Land-based foundation & solar piling rig mounted on reinforced New Holland chassis.",
    image: "Rigmounting.png"
  },
  
];

const spares = [
  {
    id: "sp-1",
    name: "NH-Engine ",
    code: "STY-31781",
    category: "Engine",
    model: "New Holland 3630 / 5630",
    price: 50000,
    image: "EngineTurbo.png"
  },
  {
    id: "sp-2",
    name: "NH-Clutch Plate",
    code: "STY-31782",
    category: "Clutch",
    model: "New Holland 3230 / 3600",
    price: 16520,
    image: "Clutch.png"
  },
  {
    id: "sp-3",
    name: "NH-Brake Disc",
    code: "MJ-6802",
    category: "Transmission",
    model: "New Holland Series",
    price: 4950,
    image: "Brakedisc.png"
  },
  {
    id: "sp-4",
    name: "NH-Air Filter Element",
    code: "MJ-6801",
    category: "Transmission",
    model: "New Holland Series",
    price: 4550,
    image: "AirFilter.png"
  },
  {
    id: "sp-5",
    name: "NH-Alternator",
    code: "STY-31786",
    category: "Starter / Alternator",
    model: "New Holland Series",
    price: 4945,
    image: "Alternator.png"
  },
  {
    id: "sp-6",
    name: "Tractor PTO Shaft (6/56/25 Teeth)",
    code: "MJ-6809",
    category: "Transmission",
    model: "New Holland Series",
    price: 1970,
    image: "PTO.png"
  },
  {
    id: "sp-7",
    name: "NH-Hydraulic Filter",
    code: "STY-31757",
    category: "Filter",
    model: "New Holland Series",
    price: 2265,
    image: "Hydraulic.png"
  },
  {
    id: "sp-8",
    name: "Engine Oil",
    code: "73347767",
    category: "Engine",
    model: "Confirm compatible model",
    price: 468,
    priceDisplay: "₹468 per litre",
    unitLabel: "litre",
    image: "EngineOil.png"
  },
  {
    id: "sp-9",
    name: "Transmission Oil",
    code: "73347768",
    category: "Gear Box",
    model: "Confirm compatible model",
    price: 468,
    priceDisplay: "₹467 per litre",
    unitLabel: "litre",
    image: "TransmissionOil.png"
  },
  
  {
    id: "sp-10",
    name: "Diesel Fuel Cap",
    code: "839663",
    category: "Diesel Tank",
    model: "Confirm compatible model",
    price: "₹480",
    image: "DieselCap.png"
  },
  {
    id: "sp-11",
    name: "Water Separator Filter",
    code: "896935",
    category: "Filter",
    model: "Confirm compatible model",
    price: "₹1081",
    image: "WaterSeparator.png"
  },
  {
    id: "sp-12",
    name: "Axle Shaft",
    code: "73347589",
    category: "Shaft / Axle",
    model: "Confirm compatible model",
    price: "₹12560",
    image: "AxleShaft.png"
  },
  {
    id: "sp-13",
    name: "RearAxle Shaft",
    code: "73347596",
    category: "Shaft / Axle",
    model: "Confirm compatible model",
    price: "₹12560",
    image: "RearShaft.png"
  },
  {
    id: "sp-14",
    name: "Fan Belt",
    code: "56312",
    category: "Belt",
    model: "Confirm compatible model",
    price: "₹550",
    image: "Fanbelt.png"
  }
];

const rotavators = [
  {
    id: "rotavator-1",
    name: "Chain Rotavator",
    image: "rotavator.png",
    price: 135000,
    priceDisplay: "₹45000*"
  },
  {
    id: "rotavator-2",
    name: "Plane Rotavator",
    image: "rotavator 2.png",
    price: 135000,
    priceDisplay: "₹50000*"
  }
];

let activeSection = "tractors";
let cart = [];

const navBtns = document.querySelectorAll(".nav-btn");
const navLinks = document.getElementById("navLinks");
const menuToggle = document.getElementById("menuToggle");
const welcomeScreen = document.getElementById("welcomeScreen");
const enterManagementBtn = document.getElementById("enterManagementBtn");
const appSections = ["appNavbar", "appHero", "appMain", "appFooter"].map((id) =>
  document.getElementById(id)
);

const tractorsSection = document.getElementById("tractorsSection");
const rigsSection = document.getElementById("rigsSection");
const rotavatorsSection = document.getElementById("rotavatorsSection");
const sparesSection = document.getElementById("sparesSection");

const tractorFilters = document.getElementById("tractorFilters");
const rigFilters = document.getElementById("rigFilters");
const spareFilters = document.getElementById("spareFilters");

const searchInput = document.getElementById("searchInput");
const hpFilter = document.getElementById("hpFilter");
const driveFilter = document.getElementById("driveFilter");
const rigTypeFilter = document.getElementById("rigTypeFilter");
const rigHpFilter = document.getElementById("rigHpFilter");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");

const tractorGrid = document.getElementById("tractorGrid");
const rigGrid = document.getElementById("rigGrid");
const rotavatorTableBody = document.getElementById("rotavatorTableBody");
const sparesTableBody = document.getElementById("sparesTableBody");

const tractorCount = document.getElementById("tractorCount");
const rigCount = document.getElementById("rigCount");
const rotavatorCount = document.getElementById("rotavatorCount");
const spareCount = document.getElementById("spareCount");

const detailModal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModalBtn");

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const openCartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const clearCartBtn = document.getElementById("clearCartBtn");

const formatINR = (num) => "₹" + num.toLocaleString("en-IN");

window.handleImgError = function (img, label) {
  img.parentElement.innerHTML = `<div class="img-fallback">${label}</div>`;
};

document.getElementById("statTractors").textContent = tractors.length;
document.getElementById("statRigs").textContent = rigs.length;
document.getElementById("statSpares").textContent = spares.length;

enterManagementBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  appSections.forEach((section) => section.classList.remove("hidden"));
  tractorsSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

navBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeSection = btn.dataset.section;
    navBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    navLinks.classList.remove("open");

    tractorsSection.classList.toggle("hidden", activeSection !== "tractors");
    rigsSection.classList.toggle("hidden", activeSection !== "rigs");
    rotavatorsSection.classList.toggle("hidden", activeSection !== "rotavators");
    sparesSection.classList.toggle("hidden", activeSection !== "spares");

    tractorFilters.classList.toggle("hidden", activeSection !== "tractors");
    rigFilters.classList.toggle("hidden", activeSection !== "rigs");
    spareFilters.classList.toggle("hidden", activeSection !== "spares");
    sortSelect.classList.toggle("hidden", activeSection === "rotavators");

    render();
  });
});

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

function renderTractors() {
  const query = searchInput.value.trim().toLowerCase();
  const hp = hpFilter.value;
  const drive = driveFilter.value;
  const sort = sortSelect.value;

  let filtered = tractors.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(query) ||
      t.series.toLowerCase().includes(query) ||
      t.idealFor.toLowerCase().includes(query);

    const matchesHp =
      hp === "all" ||
      (hp === "low" && t.hp < 40) ||
      (hp === "mid" && t.hp >= 40 && t.hp <= 55) ||
      (hp === "high" && t.hp > 55);

    const matchesDrive = drive === "all" || t.drive === drive;
    return matchesSearch && matchesHp && matchesDrive;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  tractorCount.textContent = `${filtered.length} model${filtered.length === 1 ? "" : "s"} found`;

  if (filtered.length === 0) {
    tractorGrid.innerHTML = `<div class="empty-state">No tractor models match your search.</div>`;
    return;
  }

  tractorGrid.innerHTML = filtered
    .map(
      (t) => `
      <article class="tractor-card">
        <div class="card-media">
          <button
            type="button"
            class="card-image-button"
            aria-label="View details for ${t.name}"
            onclick="openTractorModal('${t.id}')"
          >
            <img
              src="${t.image}"
              alt=""
              class="card-img"
              loading="lazy"
              onerror="handleImgError(this, '${t.name}')"
            />
          </button>
          <div class="media-badges">
            <span class="badge-hp">${t.hp} HP</span>
            ${t.rigCompatible ? `<span class="badge-rig-ready">Rig Ready</span>` : ""}
            <span class="badge-drive">${t.drive}</span>
          </div>
        </div>
        <div class="card-body">
          <div>
            <h3 class="card-title">${t.name}</h3>
            <p class="card-series">${t.series}</p>
          </div>
          <div class="spec-row">
            <span>Best For:</span>
            <strong>${t.idealFor}</strong>
          </div>
          <p class="card-price">${t.priceRange}</p>
          <div class="card-actions">
            <button class="btn btn-outline full-width" onclick="openTractorModal('${t.id}')">
              View Specs
            </button>
            <button class="btn btn-primary full-width" onclick="addToCart('${t.id}', 'tractor')">
              + Estimate
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderRigs() {
  const query = searchInput.value.trim().toLowerCase();
  const rigType = rigTypeFilter.value;
  const rigHp = rigHpFilter.value;
  const sort = sortSelect.value;

  let filtered = rigs.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(query) ||
      r.type.toLowerCase().includes(query) ||
      r.hpLabel.toLowerCase().includes(query) ||
      r.notes.toLowerCase().includes(query);

    const matchesType = rigType === "all" || r.type === rigType;
    const matchesHp =
      rigHp === "all" ||
      (rigHp === "50" && r.minHp <= 50) ||
      (rigHp === "65" && r.minHp >= 65);

    return matchesSearch && matchesType && matchesHp;
  });

  if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);

  rigCount.textContent = `${filtered.length} rig system${filtered.length === 1 ? "" : "s"} found`;

  if (filtered.length === 0) {
    rigGrid.innerHTML = `<div class="empty-state">No rig mounting systems match your search.</div>`;
    return;
  }

  rigGrid.innerHTML = filtered
    .map(
      (r) => `
      <article class="rig-card">
        <div class="card-media rig-media">
          <button
            type="button"
            class="card-image-button"
            aria-label="View details for ${r.name}"
            onclick="openRigModal('${r.id}')"
          >
            <img
              src="${r.image}"
              alt=""
              class="card-img"
              loading="lazy"
              onerror="handleImgError(this, '${r.name}')"
            />
          </button>
          <div class="media-badges">
            <span class="rig-type-pill">${r.type}</span>
            <span class="badge-drive">${r.hpLabel}</span>
          </div>
        </div>
        <div class="card-body">
          <h3 class="card-title">${r.name}</h3>
          <div class="spec-row">
            <span>Drilling Depth:</span>
            <strong>${r.depth}</strong>
          </div>
          <div class="spec-row">
            <span>Bore Diameter:</span>
            <strong>${r.boreDiameter}</strong>
          </div>
          <div class="spec-row">
            <span>Power System:</span>
            <strong>${r.drivePower}</strong>
          </div>
          <p class="card-price">${r.priceDisplay}</p>
          <div class="card-actions">
            <button class="btn btn-outline full-width" onclick="openRigModal('${r.id}')">
              Rig Details
            </button>
            <button class="btn btn-primary full-width" onclick="addToCart('${r.id}', 'rig')">
              + Add Rig
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderRotavators() {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = rotavators.filter((item) =>
    item.name.toLowerCase().includes(query)
  );

  rotavatorCount.textContent = `${filtered.length} item${filtered.length === 1 ? "" : "s"} found`;

  if (filtered.length === 0) {
    rotavatorTableBody.innerHTML = `
      <tr>
        <td colspan="4" class="empty-state">No Rotavator items match your search.</td>
      </tr>
    `;
    return;
  }

  rotavatorTableBody.innerHTML = filtered
    .map(
      (item) => `
      <tr>
        <td>
          <button
            type="button"
            class="spare-image-button"
            aria-label="View image of ${item.name}"
            onclick="openRotavatorImage('${item.id}')"
          >
            <img src="${item.image}" alt="${item.name}" class="spare-img" loading="lazy" />
          </button>
        </td>
        <td><strong>${item.name}</strong></td>
        <td><strong>${item.priceDisplay}</strong></td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="addToCart('${item.id}', 'rotavator')">
            + Estimate
          </button>
        </td>
      </tr>
    `
    )
    .join("");
}

function renderSpares() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const sort = sortSelect.value;

  let filtered = spares.filter((s) => {
    const matchesSearch =
      s.name.toLowerCase().includes(query) ||
      s.code.toLowerCase().includes(query) ||
      s.model.toLowerCase().includes(query);

    const matchesCategory = category === "all" || s.category === category;
    return matchesSearch && matchesCategory;
  });

  if (sort === "price-asc") {
    filtered.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return a.price - b.price;
    });
  }
  if (sort === "price-desc") {
    filtered.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return b.price - a.price;
    });
  }

  spareCount.textContent = `${filtered.length} part${filtered.length === 1 ? "" : "s"} found`;

  if (filtered.length === 0) {
    sparesTableBody.innerHTML = `
      <tr>
        <td colspan="7" class="empty-state">No spare parts match your search.</td>
      </tr>
    `;
    return;
  }

  sparesTableBody.innerHTML = filtered
    .map(
      (s) => `
      <tr>
        <td>
          ${
            s.image
              ? `
          <button
            type="button"
            class="spare-image-button"
            aria-label="View image of ${s.name}"
            onclick="openSpareImage('${s.id}')"
          >
            <img src="${s.image}" alt="" class="spare-img" loading="lazy" />
          </button>
          `
              : `<span class="spare-img-placeholder">Image unavailable</span>`
          }
        </td>
        <td><strong>${s.name}</strong></td>
        <td><span class="code-pill">${s.code}</span></td>
        <td>${s.category}</td>
        <td>${s.model}</td>
        <td><strong>${s.priceDisplay || formatINR(s.price)}</strong></td>
        <td>
          ${
            s.price === null
              ? `<button class="btn btn-primary btn-sm" disabled title="A confirmed price is needed to add this part to an estimate">Price needed</button>`
              : `<button class="btn btn-primary btn-sm" onclick="addToCart('${s.id}', 'spare')">+ Add</button>`
          }
        </td>
      </tr>
    `
    )
    .join("");
}

window.openTractorModal = function (id) {
  const t = tractors.find((item) => item.id === id);
  if (!t) return;

  const compatibleRigs = rigs.filter((r) => t.hp >= r.minHp);

  modalBody.innerHTML = `
    <img
      src="${t.image}"
      alt="${t.name}"
      class="modal-img"
      onerror="this.style.display='none'"
    />
    <h2>${t.name}</h2>
    <p class="card-series">${t.series}</p>
    <div class="modal-specs">
      <div class="modal-spec-item"><span>Power Output</span><strong>${t.hp} HP</strong></div>
      <div class="modal-spec-item"><span>Drive Type</span><strong>${t.drive}</strong></div>
      <div class="modal-spec-item"><span>Engine / Setup</span><strong>${t.engine}</strong></div>
      <div class="modal-spec-item"><span>Recommended Use</span><strong>${t.idealFor}</strong></div>
      <div class="modal-spec-item"><span>Rig Mounting</span><strong>${t.rigCompatible ? "Supported (PTO + Sub-Frame)" : "Not Recommended (<47 HP)"}</strong></div>
      <div class="modal-spec-item"><span>Ex-Showroom Price</span><strong>${t.priceRange}</strong></div>
    </div>

    ${
      compatibleRigs.length > 0
        ? `
      <div class="compat-box">
        <h4>Compatible Rig Mountings for ${t.name}</h4>
        <ul class="compat-list">
          ${compatibleRigs
            .map(
              (r) => `
            <li>
              <span>${r.name} (<strong>${r.priceDisplay}</strong>)</span>
              <button class="btn btn-outline btn-sm" onclick="addToCart('${r.id}', 'rig')">
                + Rig
              </button>
            </li>
          `
            )
            .join("")}
        </ul>
      </div>
    `
        : ""
    }

    <button class="btn btn-primary full-width" onclick="addToCart('${t.id}', 'tractor'); closeModal();">
      Add Tractor to Estimate Cart
    </button>
  `;
  detailModal.classList.remove("hidden");
};

window.openRigModal = function (id) {
  const r = rigs.find((item) => item.id === id);
  if (!r) return;

  modalBody.innerHTML = `
    <img
      src="${r.image}"
      alt="${r.name}"
      class="modal-img"
      onerror="this.style.display='none'"
    />
    <span class="rig-type-pill">${r.type}</span>
    <h2 style="margin-top:0.5rem;">${r.name}</h2>
    <p class="card-series">Compatible with ${r.hpLabel}</p>
    <div class="modal-specs">
      <div class="modal-spec-item"><span>Drilling Depth</span><strong>${r.depth}</strong></div>
      <div class="modal-spec-item"><span>Bore Diameter</span><strong>${r.boreDiameter}</strong></div>
      <div class="modal-spec-item"><span>Drive Power</span><strong>${r.drivePower}</strong></div>
      <div class="modal-spec-item"><span>Setup Notes</span><strong>${r.notes}</strong></div>
      <div class="modal-spec-item"><span>Indicative Price</span><strong>${r.priceDisplay}</strong></div>
    </div>
    <button class="btn btn-primary full-width" onclick="addToCart('${r.id}', 'rig'); closeModal();">
      Add Rig System to Estimate Cart
    </button>
  `;
  detailModal.classList.remove("hidden");
};

window.openSpareImage = function (id) {
  const spare = spares.find((item) => item.id === id);
  if (!spare || !spare.image) return;

  modalBody.innerHTML = `
    <img src="${spare.image}" alt="${spare.name}" class="spare-modal-img" />
    <h2>${spare.name}</h2>
  `;
  detailModal.classList.remove("hidden");
};

window.openRotavatorImage = function (id) {
  const item = rotavators.find((rotavator) => rotavator.id === id);
  if (!item) return;

  modalBody.innerHTML = `
    <img src="${item.image}" alt="${item.name}" class="spare-modal-img" />
    <h2>${item.name}</h2>
    <p class="card-series">Price on request</p>
  `;
  detailModal.classList.remove("hidden");
};

function closeModal() {
  detailModal.classList.add("hidden");
}

closeModalBtn.addEventListener("click", closeModal);
detailModal.addEventListener("click", (e) => {
  if (e.target === detailModal) closeModal();
});

window.addToCart = function (id, type) {
  const map = {
    tractor: { list: tractors, label: "Tractor" },
    rig: { list: rigs, label: "Rig Mounting" },
    spare: { list: spares, label: "Spare Part" },
    rotavator: { list: rotavators, label: "Rotavator" }
  };

  const entry = map[type];
  if (!entry) return;

  const item = entry.list.find((x) => x.id === id);
  if (!item) return;
  if (typeof item.price !== "number" || !Number.isFinite(item.price)) {
    window.alert("A confirmed price is required before this part can be added to an estimate.");
    return;
  }

  const existing = cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      type: entry.label,
      price: item.price,
      unitLabel: item.unitLabel,
      qty: 1
    });
  }
  updateCartUI();
  toggleCart(true);
};

window.removeFromCart = function (id) {
  cart = cart.filter((c) => c.id !== id);
  updateCartUI();
};

function updateCartUI() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCount.textContent = totalQty;
  cartTotal.textContent = formatINR(totalCost);

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="empty-state">Your estimate cart is empty. Add a tractor, rig system, Rotavator, or spare part to calculate total cost.</div>`;
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => {
        const unitPrice = item.unitLabel
          ? `${formatINR(item.price)} per ${item.unitLabel}`
          : formatINR(item.price);
        const quantity = item.unitLabel
          ? `${item.qty} ${item.unitLabel}${item.qty === 1 ? "" : "s"}`
          : item.qty;
        return `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${item.type} • ${unitPrice} × ${quantity}</p>
        </div>
        <button class="btn btn-outline btn-sm" onclick="removeFromCart('${item.id}')">
          Remove
        </button>
      </div>
    `;
      }
    )
    .join("");
}

function toggleCart(open) {
  cartDrawer.classList.toggle("hidden", !open);
  cartBackdrop.classList.toggle("hidden", !open);
}

openCartBtn.addEventListener("click", () => toggleCart(true));
closeCartBtn.addEventListener("click", () => toggleCart(false));
cartBackdrop.addEventListener("click", () => toggleCart(false));
clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCartUI();
});

function render() {
  renderTractors();
  renderRigs();
  renderRotavators();
  renderSpares();
}

searchInput.addEventListener("input", render);
hpFilter.addEventListener("change", render);
driveFilter.addEventListener("change", render);
rigTypeFilter.addEventListener("change", render);
rigHpFilter.addEventListener("change", render);
categoryFilter.addEventListener("change", render);
sortSelect.addEventListener("change", render);

render();
updateCartUI();