import { getWeather } from "../src/weatherService.js";

test("Retorna clima para cidade válida", async () => {
  const result = await getWeather("sao_paulo");
  expect(result).toHaveProperty("temperature");
});

test("Falha para cidade inválida", async () => {
  await expect(getWeather("cidade_fake")).rejects.toThrow();
});