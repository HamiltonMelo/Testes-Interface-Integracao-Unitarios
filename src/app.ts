import express from "express";
import { soma } from "./service";

const app = express();

app.get("/soma", (req, res) => {
const { a, b } = req.query;

const resultado = soma(Number(a), Number(b));

res.json({ resultado });
});

export default app;