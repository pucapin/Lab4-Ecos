import { makeRequest } from "../app.js";

export default function renderScreen1() {
    const app = document.getElementById("app");
    app.innerHTML = `
      <div id="screen1">
        <h2>Products</h2>
        <button id="get-btn">Get Products</button>
        <button id="filter-btn">Products less than $50</button>
        <button id="catprice-btn">Electronics more than $30</button>
        <button id="order-btn">Products in Descending order</button>
        <h2>Users</h2>
        <button id="users-btn">Get Users</button>
    </div>
      `;

    document.getElementById("get-btn").addEventListener("click", getProducts);
    document.getElementById("filter-btn").addEventListener("click", filterProducts);
    document.getElementById("users-btn").addEventListener("click", getUsers);
    document.getElementById("order-btn").addEventListener("click", getOrdersOrdered);
    document.getElementById("catprice-btn").addEventListener("click", getProductsCategoryPrice);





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

}