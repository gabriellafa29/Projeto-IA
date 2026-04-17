import express from "express";
import { getWeather } from "./weatherService.js";

const app = express();
const PORT = 3000;

// Rota para múltiplas cidades (recurso avançado)
app.get("/weather", async (req, res) => {
  try {
    const cities = req.query.cities?.split(",") || [];
    if (cities.length === 0) {
      return res.status(400).json({ error: "Informe ao menos uma cidade." });
    }

    const results = await Promise.all(cities.map(getWeather));
    res.json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao obter dados do tempo." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});

export default app;