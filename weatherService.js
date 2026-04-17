import fetch from "node-fetch";
import { getFromCache, saveToCache } from "./cache.js";

// Mapeamento simples de cidades → coordenadas
const cityCoordinates = {
  sao_paulo: { lat: -23.55, lon: -46.63 },
  rio: { lat: -22.91, lon: -43.17 }
};

export async function getWeather(city) {
  const cached = getFromCache(city);
  if (cached) return cached;

  if (!cityCoordinates[city]) {
    throw new Error("Cidade não suportada.");
  }

  const { lat, lon } = cityCoordinates[city];
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Falha na API externa.");
  }

  const data = await response.json();
  const result = {
    city,
    temperature: data.current_weather.temperature
  };

  saveToCache(city, result);
  return result;
}