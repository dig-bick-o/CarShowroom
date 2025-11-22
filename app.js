var Product = Backbone.Model.extend({
    defaults: { name: "", price: 0, image: "" }
});

var ProductList = Backbone.Collection.extend({ model: Product });

var Client = Backbone.Model.extend({
    defaults: { buyer: "", card: "", address: "", product: "" }
});

var ClientList = Backbone.Collection.extend({ model: Client });

var products = new ProductList();
var clients = new ClientList();

var selectedProduct = null;
var deleteTarget = null;

function renderProducts() {
    var container = document.getElementById("product-list");
    container.innerHTML = "";

    products.each(function(p) {
        var div = document.createElement("div");
        div.className = "product";

        div.innerHTML =
            `<img src="${p.get('image')}">
             <h3>${p.get('name')}</h3>
             <p>₱${p.get('price')}</p>
             <button class="buy-btn">Buy</button>
             <button class="update-btn">Update</button>
             <button class="delete-btn">Delete</button>`;

        div.querySelector(".buy-btn").onclick = function () {
            selectedProduct = p;
            document.getElementById("buy-product-name").innerText = p.get("name");
            openModal("buy-modal");
        };

        div.querySelector(".update-btn").onclick = function () {
            selectedProduct = p;
            document.getElementById("update-name").value = p.get("name");
            document.getElementById("update-price").value = p.get("price");
            document.getElementById("update-img").value = p.get("image");
            openModal("update-modal");
        };

        div.querySelector(".delete-btn").onclick = function () {
            deleteTarget = p;
            openModal("delete-modal");
        };

        container.appendChild(div);
    });
}

function renderClients() {
    var container = document.getElementById("client-list");
    container.innerHTML = "";

    clients.each(function(c) {
        var div = document.createElement("div");
        div.className = "client";
        div.innerHTML =
            `<strong>${c.get('buyer')}</strong><br>
             ${c.get('address')}<br>
             Card: ${c.get('card')}<br>
             Bought: ${c.get('product')}`;
        container.appendChild(div);
    });
}

function openModal(id) {
    document.getElementById("modal-overlay").style.display = "block";
    document.getElementById(id).style.display = "block";
}

function closeModals() {
    document.getElementById("modal-overlay").style.display = "none";
    document.querySelectorAll(".modal").forEach(m => m.style.display = "none");
}

document.querySelectorAll(".close-modal").forEach(btn => {
    btn.onclick = closeModals;
});

document.getElementById("add-product").onclick = function () {
    var nameField = document.getElementById("p-name");
    var priceField = document.getElementById("p-price");
    var imgField = document.getElementById("p-img");

    products.add(new Product({
        name: nameField.value,
        price: priceField.value,
        image: imgField.value
    }));

    renderProducts();

    nameField.value = "";
    priceField.value = "";
    imgField.value = "";
};

document.getElementById("confirm-buy").onclick = function () {
    clients.add(new Client({
        buyer: document.getElementById("buyer-name").value,
        card: document.getElementById("buyer-card").value,
        address: document.getElementById("buyer-address").value,
        product: selectedProduct.get("name")
    }));
    closeModals();
    renderClients();
};

document.getElementById("confirm-update").onclick = function () {
    selectedProduct.set({
        name: document.getElementById("update-name").value,
        price: document.getElementById("update-price").value,
        image: document.getElementById("update-img").value
    });
    closeModals();
    renderProducts();
};

document.getElementById("confirm-delete").onclick = function () {
    products.remove(deleteTarget);
    closeModals();
    renderProducts();
};

renderProducts();
renderClients();
