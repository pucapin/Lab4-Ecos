import { makeRequest } from "../app.js";

export default function renderScreen1() {
    const app = document.getElementById("app");
    app.innerHTML = `
      <div id="screen1">
        <h2>Products</h2>
        <button id="get-btn">Get Products</button>
        <button id="products-btn">Get 10 Products</button>
        <button id="filter-btn">Products less than $50</button>
        <button id="catprice-btn">Electronics more than $30</button>
        <button id="order-btn">Products in Descending order</button>
        <h2>Users</h2>
        <button id="users-btn">Get Users</button>
        <button id="user-btn">Get User 3 Products</button>
        <h2>Posts</h2>
        <button id="post-btn">Get Tutorial Posts</button>

    </div>
      `;

    document.getElementById("get-btn").addEventListener("click", getProducts);
    document.getElementById("filter-btn").addEventListener("click", filterProducts);
    document.getElementById("users-btn").addEventListener("click", getUsers);
    document.getElementById("order-btn").addEventListener("click", getOrdersOrdered);
    document.getElementById("catprice-btn").addEventListener("click", getProductsCategoryPrice);
    document.getElementById("post-btn").addEventListener("click", getPostsByTitle);
    document.getElementById("products-btn").addEventListener("click", getTenProducts);
    document.getElementById("user-btn").addEventListener("click", getUserProducts);








    async function getProducts() {
        const response = await makeRequest("/products", "GET");
        console.log("response", response);
    }

    async function filterProducts() {
    const response = await makeRequest("/products/filterprice", "POST", { number: 50 });
    console.log("response", response);
    }

    async function getUsers() {
    const response = await makeRequest("/users/data", "GET");
    console.log("response", response);
    }

    async function getOrdersOrdered() {
    const response = await makeRequest("/orders/descending", "GET");
    console.log("response", response);
    }

    async function getProductsCategoryPrice() {
    const response = await makeRequest("/products/electronics/30", "GET");
    console.log("response", response);
    }

    async function getPostsByTitle() {
    const response = await makeRequest("/posts/tutorial", "GET");
    console.log("response", response);
    }

    async function getTenProducts() {
    const response = await makeRequest("/products/ten", "GET");
    console.log("response", response);
    }
    async function getUserProducts() {
    const response = await makeRequest("/products/232a4ea0-d794-4389-a2a9-473c8658bc28", "GET");
    console.log("response", response);
    }

}