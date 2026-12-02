// Cedar & Stone menu, cart, and WhatsApp order handoff

const menuItems = [
  // Starters
  {
    id: 1,
    name: "Paneer Tikka",
    desc: "Smoky paneer, peppers and house spices.",
    price: 280,
    cat: "Starters",
    emoji: "🍢"
  },
  {
    id: 2,
    name: "Crispy Corn",
    desc: "Golden corn with herbs and a little chilli.",
    price: 180,
    cat: "Starters",
    emoji: "🌽"
  },
  {
    id: 3,
    name: "Tandoori Mushroom",
    desc: "Mushrooms marinated in tandoori spices.",
    price: 240,
    cat: "Starters",
    emoji: "🍄"
  },
  {
    id: 4,
    name: "Peri Peri Fries",
    desc: "Crispy fries tossed in peri peri seasoning.",
    price: 160,
    cat: "Starters",
    emoji: "🍟"
  },
  {
    id: 5,
    name: "Hara Bhara Kebab",
    desc: "Green vegetable patties with herbs and spices.",
    price: 220,
    cat: "Starters",
    emoji: "🥬"
  },

  // Mains
  {
    id: 6,
    name: "Paneer Butter Masala",
    desc: "Paneer in a creamy tomato gravy.",
    price: 260,
    cat: "Mains",
    emoji: "🍛"
  },
  {
    id: 7,
    name: "Dal Tadka",
    desc: "Yellow lentils tempered with garlic and spices.",
    price: 210,
    cat: "Mains",
    emoji: "🥣"
  },
  {
    id: 8,
    name: "Veg Biryani",
    desc: "Fragrant rice, vegetables and warming spices.",
    price: 220,
    cat: "Mains",
    emoji: "🍲"
  },
  {
    id: 9,
    name: "Masala Dosa",
    desc: "Crisp dosa with potato masala and chutney.",
    price: 120,
    cat: "Mains",
    emoji: "🥞"
  },
  {
    id: 10,
    name: "Veg Hakka Noodles",
    desc: "Stir-fried noodles with vegetables and soy.",
    price: 200,
    cat: "Mains",
    emoji: "🍜"
  },
  {
    id: 11,
    name: "Butter Naan",
    desc: "Soft naan brushed with butter.",
    price: 50,
    cat: "Mains",
    emoji: "🫓"
  },
  {
    id: 12,
    name: "Jeera Rice",
    desc: "Basmati rice tempered with cumin.",
    price: 140,
    cat: "Mains",
    emoji: "🍚"
  },

  // Drinks
  {
    id: 13,
    name: "Lime Soda",
    desc: "Fresh lime, soda and a hint of mint.",
    price: 50,
    cat: "Drinks",
    emoji: "🍋"
  },
  {
    id: 14,
    name: "Mango Lassi",
    desc: "Chilled mango yoghurt drink.",
    price: 90,
    cat: "Drinks",
    emoji: "🥭"
  },
  {
    id: 15,
    name: "Masala Chaas",
    desc: "Cool buttermilk with roasted cumin.",
    price: 60,
    cat: "Drinks",
    emoji: "🥛"
  },
  {
    id: 16,
    name: "Cold Coffee",
    desc: "Chilled coffee blended with milk.",
    price: 120,
    cat: "Drinks",
    emoji: "☕"
  },
  {
    id: 17,
    name: "Iced Tea",
    desc: "Refreshing chilled tea with lemon.",
    price: 100,
    cat: "Drinks",
    emoji: "🧋"
  },

  // Desserts
  {
    id: 18,
    name: "Gulab Jamun",
    desc: "Two soft dumplings in cardamom syrup.",
    price: 100,
    cat: "Desserts",
    emoji: "🍮"
  },
  {
    id: 19,
    name: "Chocolate Brownie",
    desc: "Rich chocolate brownie.",
    price: 160,
    cat: "Desserts",
    emoji: "🍫"
  },
  {
    id: 20,
    name: "Sizzling Brownie",
    desc: "Warm brownie served on a sizzling plate.",
    price: 220,
    cat: "Desserts",
    emoji: "🍰"
  },
  {
    id: 21,
    name: "Kulfi",
    desc: "Traditional Indian frozen dessert.",
    price: 90,
    cat: "Desserts",
    emoji: "🍦"
  }
];

const categories = ["All", "Starters", "Mains", "Drinks", "Desserts"];

let activeCategory = "All";
let cart = {};

const money = amount => "₹" + amount.toLocaleString("en-IN");
const getElement = id => document.getElementById(id);


// Show a short message
function showToast(message) {
  const toast = getElement("toast");

  toast.textContent = message;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2200);
}


// Render category buttons
function renderCategories() {
  getElement("categories").innerHTML = categories
    .map(category => `
      <button
        class="cat ${activeCategory === category ? "active" : ""}"
        data-cat="${category}"
      >
        ${category}
      </button>
    `)
    .join("");

  document.querySelectorAll("[data-cat]").forEach(button => {
    button.onclick = () => {
      activeCategory = button.dataset.cat;
      renderCategories();
      renderMenu();
    };
  });
}


// Render menu items
function renderMenu() {
  const visibleItems = activeCategory === "All"
    ? menuItems
    : menuItems.filter(item => item.cat === activeCategory);

  getElement("menu").innerHTML = visibleItems
    .map(item => `
      <article class="item">
        <div class="food-art">
  <img
    src="images/${item.id}.jpg"
    alt="${item.name}"
    loading="lazy"
  />
</div>

        <div class="item-body">
          <h3>${item.name}</h3>
          <p class="desc">${item.desc}</p>

          <div class="item-bottom">
            <span class="price">${money(item.price)}</span>
            <button class="add" data-add="${item.id}">
              + Add
            </button>
          </div>
        </div>
      </article>
    `)
    .join("");

  document.querySelectorAll("[data-add]").forEach(button => {
    button.onclick = () => {
      const itemId = Number(button.dataset.add);

      cart[itemId] = (cart[itemId] || 0) + 1;

      renderCart();
      showToast("Added to your order");
    };
  });
}


// Render cart and update total
function renderCart() {
  const cartItems = menuItems.filter(item => cart[item.id]);

  if (cartItems.length === 0) {
    getElement("cart").innerHTML = `
      <div class="empty">
        Your cart is empty.<br>
        Add a dish to get started.
      </div>
    `;
  } else {
    getElement("cart").innerHTML = cartItems
      .map(item => `
        <div class="cart-row">
          <div>
            <strong>${item.name}</strong>
            <small>
              ${money(item.price)} each ·
              ${money(item.price * cart[item.id])}
            </small>
          </div>

          <div class="qty">
            <button
              aria-label="Decrease ${item.name}"
              data-minus="${item.id}"
            >
              −
            </button>

            <span>${cart[item.id]}</span>

            <button
              aria-label="Increase ${item.name}"
              data-plus="${item.id}"
            >
              +
            </button>
          </div>
        </div>
      `)
      .join("");
  }

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * cart[item.id],
    0
  );

  getElement("subtotal").textContent = money(total);
  getElement("total").textContent = money(total);

  // Decrease item quantity
  document.querySelectorAll("[data-minus]").forEach(button => {
    button.onclick = () => {
      const itemId = Number(button.dataset.minus);

      cart[itemId]--;

      if (cart[itemId] <= 0) {
        delete cart[itemId];
      }

      renderCart();
    };
  });

  // Increase item quantity
  document.querySelectorAll("[data-plus]").forEach(button => {
    button.onclick = () => {
      const itemId = Number(button.dataset.plus);

      cart[itemId]++;
      renderCart();
    };
  });
}


// Build WhatsApp order message
function buildOrderMessage() {
  const tableNumber = getElement("table").value.trim() || "Not specified";
  const cartItems = menuItems.filter(item => cart[item.id]);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * cart[item.id],
    0
  );

  const orderLines = [
    "*NEW DINE-IN ORDER*",
    "Restaurant: Cedar & Stone",
    "Table: " + tableNumber,
    "",
    "Items:",
    ...cartItems.map(item =>
      `${cart[item.id]} × ${item.name} — ${money(item.price * cart[item.id])}`
    ),
    "",
    "*Total: " + money(total) + "*",
    "",
    "Please confirm this order."
  ];

  return orderLines.join("\n");
}


// Update displayed table number
getElement("table").addEventListener("input", () => {
  getElement("tableLabel").textContent =
    getElement("table").value.trim() || "—";
});


// Open order preview
getElement("checkout").onclick = () => {
  if (Object.keys(cart).length === 0) {
    showToast("Add at least one item first");
    return;
  }

  getElement("orderText").textContent = buildOrderMessage();

  getElement("modalHint").textContent =
    "You must press Send in WhatsApp. This demo does not send orders automatically.";

  getElement("modal").style.display = "flex";
};


// Close order preview
getElement("closeModal").onclick = () => {
  getElement("modal").style.display = "none";
};


// Close preview when clicking outside it
getElement("modal").addEventListener("click", event => {
  if (event.target === getElement("modal")) {
    getElement("modal").style.display = "none";
  }
});


// Open WhatsApp with the order message filled in
getElement("sendWhatsApp").onclick = () => {
  const phoneNumber = getElement("phone").value.replace(/\D/g, "");

  if (phoneNumber.length < 10) {
    getElement("modalHint").textContent =
      "Enter the restaurant WhatsApp number in Demo setup, including country code, then try again.";

    return;
  }

  const whatsappUrl =
    "https://wa.me/" +
    phoneNumber +
    "?text=" +
    encodeURIComponent(buildOrderMessage());

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
};


// Start the demo
renderCategories();
renderMenu();
renderCart();