const express = require("express");
const path = require("path");
const { createServer } = require("http");

const productsRouter = require("./server/routes/products.router");
const usersRouter = require("./server/routes/users.router");
const ordersRouter = require("./server/routes/orders.router");
const postsRouter = require("./server/routes/posts.router");

const PORT = 5050;

const app = express();
const httpServer = createServer(app);

// Middlewares
app.use(express.json());
app.use("/app", express.static(path.join(__dirname, "app")));

// Routes
app.use("/products", productsRouter);
app.use("/users", usersRouter);
app.use("/orders", ordersRouter);
app.use("/posts", postsRouter);



httpServer.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);