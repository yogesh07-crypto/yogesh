let api = "https://dummyjson.com/carts";

let parentContainer = document.getElementById("parent-container");

async function datafetch() {
    try {
        let res = await fetch(api);
        let data = await res.json();

        data.carts.forEach((item) => {
            let card = document.createElement("div");

            card.innerHTML = `
                <h2>Cart ID: ${item.id}</h2>
                <p>User ID: ${item.userId}</p>
                <p>Total Products: ${item.totalProducts}</p>
                <p>Total Quantity: ${item.totalQuantity}</p>
                <p>Total Price: $${item.total}</p>
                <p>Discounted Total: $${item.discountedTotal}</p>

                ${item.products.map(product => `
                    <hr>
                    <h3>${product.title}</h3>
                    <img src="${product.thumbnail}" alt="${product.title}">
                    <p>Price: $${product.price}</p>
                    <p>Quantity: ${product.quantity}</p>
                `).join("")}
            `;

            parentContainer.appendChild(card);
        });

    } catch (error) {
        console.log(error);
    }
}

datafetch();
