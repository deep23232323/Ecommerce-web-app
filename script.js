
let search_box = document.querySelector(".search-form");

document.querySelector("#search-btn").onclick = () => {
    search_box.classList.toggle('active');
    shopping_cart.classList.remove('active');
    login_form.classList.remove('active');
    navbar.classList.remove('active');
}

let shopping_cart = document.querySelector(".shopping-cart");

document.querySelector("#cart-btn").onclick = () => {

    search_box.classList.remove('active');
    shopping_cart.classList.toggle('active');
    login_form.classList.remove('active');
    navbar.classList.remove('active');
}

let login_form = document.querySelector(".login-form");

document.querySelector("#login-btn").onclick = () => {

    search_box.classList.remove('active');
    shopping_cart.classList.remove('active');
    login_form.classList.toggle('active');
    navbar.classList.remove('active');
}
let navbar = document.querySelector(".navbar");

document.querySelector("#menu-btn").onclick = () => {

    search_box.classList.remove('active');
    shopping_cart.classList.remove('active');
    login_form.classList.remove('active');
    navbar.classList.toggle('active');
}

// window.onscroll=()=>{
//     search_box.classList.remove('active');
//     shopping_cart.classList.remove('active');
//     login_form.classList.remove('active');
//     navbar.classList.remove('active');
// }



const galleryDiv = document.getElementById('gallery');
galleryDiv.style.display = 'flex';
galleryDiv.style.flexWrap = 'wrap';
galleryDiv.style.gap = '20px';
galleryDiv.style.width = '100%';
galleryDiv.style.padding = '30px';

// Fetch ladies' clothing products
fetch("https://fakestoreapi.com/products/category/women's clothing")
    .then(res => res.json())
    .then(data => {
        data.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'gallery-item';

            // Image
            const imgElement = document.createElement('img');
            imgElement.src = item.image;
            imgElement.alt = item.title;
            imgElement.onerror = () => { imgElement.src = "images/fallback.png"; };

            // Title
            const titleElement = document.createElement('h3');
            titleElement.textContent = item.title;

            // Description
            const descElement = document.createElement('p');
            descElement.textContent = item.description;

            // Tooltip for full description
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = item.description;
            itemDiv.appendChild(tooltip);

            descElement.addEventListener('mouseenter', () => {
                tooltip.style.display = 'block';
            });

            descElement.addEventListener('mouseleave', () => {
                tooltip.style.display = 'none';
            });


            // Add to cart button
            const cartbtn = document.createElement('button');
            cartbtn.innerHTML = 'Add to Cart';
            cartbtn.className = 'cartbtn';
            cartbtn.addEventListener("click", () => {
                addToCart(item);
            });

            // Append
            itemDiv.appendChild(imgElement);
            itemDiv.appendChild(titleElement);
            itemDiv.appendChild(descElement);
            itemDiv.appendChild(cartbtn);
            galleryDiv.appendChild(itemDiv);
        });
    })
    .catch(err => console.error("Error loading products:", err));


let cartItems = {}; // Keeps track of cart data

function addToCart(item) {
  const cartContainer = document.querySelector(".shopping-cart");

  // Ensure basic layout styles for the container
  cartContainer.style.display = "flex";
  cartContainer.style.flexDirection = "column";
  cartContainer.style.gap = "10px";
  cartContainer.style.padding = "10px";

  // ✅ If item already exists, just increase quantity
  if (cartItems[item.id]) {
    cartItems[item.id].quantity += 1;
    document.querySelector(`#qty-${item.id}`).textContent = cartItems[item.id].quantity;
    return;
  }

  // ✅ Create new cart item entry
  cartItems[item.id] = { ...item, quantity: 1 };

  const cartItem = document.createElement("div");
  cartItem.className = "cart-item";
  cartItem.setAttribute("data-id", item.id);

  // Image
  const img = document.createElement("img");
  img.src = item.image || item.imageUrl || "images/fallback.png";
  img.alt = item.title;

  // Info section
  const info = document.createElement("div");
  info.className = "cart-info";
  info.innerHTML = `
    <p class="cart-title">${item.title}</p>
    <p class="cart-qty">Qty: <span id="qty-${item.id}">1</span></p>
  `;

  // Remove button
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.className = "remove-btn";
  removeBtn.addEventListener("click", () => {
    delete cartItems[item.id];
    cartItem.remove();
  });

  // Append
  cartItem.appendChild(img);
  cartItem.appendChild(info);
  cartItem.appendChild(removeBtn);
  cartContainer.appendChild(cartItem);
}






let cart = document.querySelector(".shopping-cart");
let closeCart = document.querySelector(".close");
let itemimg = document.querySelector(".item-img")
let Listcart = document.querySelector(".Listcart");
let item_product = document.querySelector(".product");
let Price = document.querySelector(".price");
let minus = document.querySelector(".minus")
let quantity = document.querySelector(".quantity");
let plus = document.querySelector(".plus");


minus.onclick = () => {
    --quantity.innerHTML;
}

plus.onclick = () => {
    ++quantity.innerHTML;

}
// function getData (dataid , getnextdata) {
//     setTimeout(() => {
//         console.log("data", dataid);
//         if(getnextdata){
//             getnextdata();
//         }
// },2000);
// }
// getData(1,()=>{
//     getData(2);
// });


let promise = new Promise((resolve, reject) => {
    console.log("I am a promise");
    reject("unsuccessfull");
})

function getdata(dataid, getnextdata) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataid);
            resolve("successfull");
            if (getnextdata) {
                getnextdata();
            }
        }, 5000);
    })
}

