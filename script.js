const apiEndpoint = "https://fakestoreapi.com/products";

let allItems = [];
let cartCount = 0;

/* LOAD DATA */
async function loadProducts() {
  try {
    document.getElementById("loading").style.display = "block";

    const res = await fetch(apiEndpoint);
    const data = await res.json();

    allItems = data;

    renderProducts(allItems);
    setupCategories(allItems);

    document.getElementById("loading").style.display = "none";

  } catch {
    document.getElementById("error").innerText = "Error loading products!";
  }
}

/* RENDER PRODUCTS */
function renderProducts(items) {
  const area = document.getElementById("productArea");
  area.innerHTML = "";

  items.forEach(item => {
    area.innerHTML += `
      <div class="col-md-3">
        <div class="product-card glass">

          <img src="${item.image}">
          <h6>${item.title.slice(0,30)}...</h6>
          <p>₹${item.price}</p>

          <div class="btn-group">
            <button class="add-btn" onclick="addCart()">Add</button>
            <button class="view-btn" onclick="showDetails(${item.id})">View</button>
          </div>

        </div>
      </div>
    `;
  });
}

/* CATEGORY */
function setupCategories(data) {
  const categories = [...new Set(data.map(p => p.category))];
  const dropdown = document.getElementById("categoryBox");

  categories.forEach(cat => {
    dropdown.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
}

/* FILTER */
categoryBox.addEventListener("change", function() {
  const val = this.value;

  if (val === "all") {
    renderProducts(allItems);
  } else {
    renderProducts(allItems.filter(p => p.category === val));
  }
});

/* SEARCH */
searchBox.addEventListener("input", function() {
  const val = this.value.toLowerCase();

  renderProducts(
    allItems.filter(p => p.title.toLowerCase().includes(val))
  );
});

/* SORT */
sortBox.addEventListener("change", function() {
  let sorted = [...allItems];

  if (this.value === "asc") sorted.sort((a,b)=>a.price-b.price);
  if (this.value === "desc") sorted.sort((a,b)=>b.price-a.price);

  renderProducts(sorted);
});

/* CART */
function addCart() {
  cartCount++;
  document.getElementById("cartValue").innerText = cartCount;
}

/* MODAL VIEW */
function showDetails(id) {
  const p = allItems.find(x => x.id === id);

  document.getElementById("modalTitle").innerText = p.title;
  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalPrice").innerText = p.price;
  document.getElementById("modalCategory").innerText = p.category;
  document.getElementById("modalDesc").innerText = p.description;
  document.getElementById("modalRating").innerText = p.rating.rate;

  const modal = new bootstrap.Modal(document.getElementById("productModal"));
  modal.show();
}

/* DARK MODE */
function switchTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}


loadProducts();