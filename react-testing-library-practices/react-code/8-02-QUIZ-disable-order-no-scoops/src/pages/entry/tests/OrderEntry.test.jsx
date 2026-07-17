import { render, screen } from "../../../test-utils/testing-library-utils";
import { HttpResponse, http } from "msw";
import { server } from "../../../mocks/server";
import OrderEntry from "../OrderEntry";
import userEvent from "@testing-library/user-event";

test("handles error for scoops and toppings routes", async () => {
  server.resetHandlers(
    http.get("http://localhost:3030/scoops", () => {
      return new HttpResponse(null, { status: 500 });
    }),
    http.get("http://localhost:3030/toppings", () => {
      return new HttpResponse(null, { status: 500 });
    }),
  );

  render(<OrderEntry />);

  const alerts = await screen.findAllByRole("alert");
  expect(alerts).toHaveLength(2);
});

test("disables order button when no scoops", async () => {
  const user = userEvent.setup();
  render(<OrderEntry />);

  const orderSummaryButton = screen.getByRole("button", {
    name: /order sundae/i,
  });
  expect(orderSummaryButton).toBeDisabled();

  const vanillaInput = await screen.findByRole("spinbutton", {
    name: "Vanilla",
  });
  await user.clear(vanillaInput);
  await user.type(vanillaInput, "1");
  expect(orderSummaryButton).toBeEnabled();

  await user.clear(vanillaInput);
  await user.type(vanillaInput, "0"); // 補回 0 不然會被判定 NaN
  expect(orderSummaryButton).toBeDisabled();
});
