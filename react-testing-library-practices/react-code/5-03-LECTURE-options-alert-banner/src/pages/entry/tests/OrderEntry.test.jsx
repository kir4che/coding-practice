import { render, screen } from "@testing-library/react";
import { HttpResponse, http } from "msw";
import { server } from "../../../mocks/server";
import OrderEntry from "../OrderEntry";

test("handles error for scoops and toppings routes", async () => {
  server.resetHandlers(
    http.get("http://localhost:3030/scoops", () => {
      return new HttpResponse(null, { status: 500 });
    }),
    http.get("http://localhost:3030/toppings", () => {
      return new HttpResponse(null, { status: 500 });
    })
  );

  render(<OrderEntry />);

  // Alert Banner 是 Axios catch 後才顯示，所以用 findAllByRole 加 await 等它出現再抓。
  const alerts = await screen.findAllByRole("alert");
  expect(alerts).toHaveLength(2);
});
