import express from "express";
import { Configurerouter } from "./infraetructure/router.js";

const app = express();
const PORT = 3000;

Configurerouter(app);

app.listen(PORT, () => {
console.log("server is running on https://localhost:3000");
})