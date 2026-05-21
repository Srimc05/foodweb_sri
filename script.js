const menuItems = [
  {
    id: 1,
    name: "Paneer Tikka",
    price: 220,
    category: "Starters",
    image: "assets/image1.jpg",
    description: "Spicy grilled paneer cubes",
    isVeg: true
  },
  {
    id: 2,
    name: "Chicken Wings",
    price: 280,
    category: "Starters",
    image: "assets/image1.jpg",
    description: "Crispy spicy chicken wings",
    isVeg: false
  },
  {
    id: 3,
    name: "Butter Chicken",
    price: 350,
    category: "Main Course",
    image: "assets/image1.jpg",
    description: "Creamy butter chicken curry",
    isVeg: false
  },
  {
    id: 4,
    name: "Paneer Butter Masala",
    price: 300,
    category: "Main Course",
   image: "assets/image1.jpg",
    description: "Rich paneer tomato gravy",
    isVeg: true
  },
  {
    id: 5,
    name: "Veg Biryani",
    price: 250,
    category: "Biryani",
    image: "assets/image1.jpg",
    description: "Aromatic vegetable biryani",
    isVeg: true
  },
  {
    id: 6,
    name: "Chicken Biryani",
    price: 320,
    category: "Biryani",
   image: "assets/image1.jpg",
    description: "Hyderabadi chicken biryani",
    isVeg: false
  },
  {
    id: 7,
    name: "Gulab Jamun",
    price: 120,
    category: "Desserts",
    image: "assets/image1.jpg",
    description: "Sweet syrup-soaked balls",
    isVeg: true
  },
  {
    id: 8,
    name: "Ice Cream",
    price: 150,
    category: "Desserts",
   image: "assets/image1.jpg",
    description: "Vanilla ice cream scoop",
    isVeg: true
  },
  {
    id: 9,
    name: "Mango Shake",
    price: 130,
    category: "Beverages",
    image: "assets/image1.jpg",
    description: "Fresh mango milkshake",
    isVeg: true
  },
  {
    id: 10,
    name: "Cold Coffee",
    price: 140,
    category: "Beverages",
   image: "assets/image1.jpg",
    description: "Chilled creamy coffee",
    isVeg: true
  },
  {
    id: 11,
    name: "Fish Curry",
    price: 380,
    category: "Main Course",
    image: "assets/image1.jpg",
    description: "Traditional spicy fish curry",
    isVeg: false
  },
  {
    id: 12,
    name: "Spring Rolls",
    price: 180,
    category: "Starters",
   image: "assets/image1.jpg",
    description: "Crispy vegetable rolls",
    isVeg: true
  }
];

const menuContainer = document.getElementById("menuContainer");
const filterButtons = document.querySelectorAll(".filter-btn");

let cart = {};

function renderMenu(items) {
  menuContainer.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">

      <div class="card-content">
        <div class="item-top">
          <h3>${item.name}</h3>
          <div class="veg-indicator ${item.isVeg ? "veg" : "nonveg"}"></div>
        </div>

        <p class="description">${item.description}</p>
        <p class="price">₹${item.price}</p>

        <button class="add-btn" data-id="${item.id}">
          Add to Cart
        </button>
      </div>
    `;

    menuContainer.appendChild(card);
  });

  addCartListeners();
}

function addCartListeners() {
  const buttons = document.querySelectorAll(".add-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const itemId = button.dataset.id;

      if (cart[itemId]) {
        cart[itemId].quantity++;
      } else {
        const item = menuItems.find(i => i.id == itemId);

        cart[itemId] = {
          ...item,
          quantity: 1
        };
      }

      updateCart();

      const oldText = button.innerText;
      button.innerText = "Added!";
      setTimeout(() => {
        button.innerText = oldText;
      }, 1000);
    });
  });
}

function updateCart() {
  let totalItems = 0;
  let totalAmount = 0;

  Object.values(cart).forEach(item => {
    totalItems += item.quantity;
    totalAmount += item.quantity * item.price;
  });

  document.getElementById("cartCount").innerText = totalItems;
  document.getElementById("cartTotal").innerText = totalAmount;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {

    document.querySelector(".active").classList.remove("active");
    button.classList.add("active");

    const category = button.dataset.category;

    if (category === "All") {
      renderMenu(menuItems);
    } else {
      const filteredItems = menuItems.filter(
        item => item.category === category
      );

      renderMenu(filteredItems);
    }
  });
});

renderMenu(menuItems);