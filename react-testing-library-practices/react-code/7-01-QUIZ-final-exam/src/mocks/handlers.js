import { http, HttpResponse, delay } from "msw";

export const handlers = [
  http.get("http://localhost:3030/scoops", async () => {
    return HttpResponse.json([
      { name: "Chocolate", imagePath: "/images/chocolate.png" },
      { name: "Vanilla", imagePath: "/images/vanilla.png" },
    ]);
  }),

  http.get("http://localhost:3030/toppings", () => {
    return HttpResponse.json([
      { name: "Cherries", imagePath: "/images/cherries.png" },
      { name: "M&Ms", imagePath: "/images/m-and-ms.png" },
      { name: "Hot fudge", imagePath: "/images/hot-fudge.png" },
    ]);
  }),

  http.post("http://localhost:3030/order", async () => {
    // 讓 loading 有時間顯示，避免被 Thank You 頁面蓋掉。
    // 100 ms 只是 safe buffer，其實給多少都可以，只是要確保 POST .then() 不會在 loading 渲染之前就執行。
    await delay(100);
    return HttpResponse.json({ orderNumber: 123456789 }, { status: 201 });
  }),
];
