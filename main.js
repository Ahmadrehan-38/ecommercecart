const products = [
        { id: 1, name: "Laptop", price: 800 },
        { id: 2, name: "Headphones", price: 100 },
        { id: 3, name: "Keyboard", price: 50 },
        { id: 4, name: "Mouse", price: 30 }
    ];

    let cart = [];

    const productContainer = document.getElementById("products");

    products.forEach(product => {

        
        const { id, name, price } = product;

        productContainer.innerHTML += `
            <div class="product">
                <div>
                    <h3>${name}</h3>
                    <p>Price: $${price}</p>
                </div>
                <button onclick="addToCart(${id})">
                    Add to Cart
                </button>
            </div>
        `;
    });

    function addToCart(productId) {

        const selectedProduct =
            products.find(product => product.id === productId);

        
        cart = [...cart, selectedProduct];

        displayCart();
    }

    function displayCart() {

        const cartItems = document.getElementById("cartItems");

        cartItems.innerHTML = "";

        let total = 0;

        cart.forEach(item => {

           
            const { name, price } = item;

            total += price;

            cartItems.innerHTML += `
                <div class="cart-item">
                    ${name} - $${price}
                </div>
            `;
        });

        document.getElementById("totalPrice").textContent =
            `Total: $${total}`;
    }
