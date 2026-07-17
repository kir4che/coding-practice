import { fireEvent, render, screen } from "@testing-library/react";
import SummaryForm from "../SummaryForm";

test('checkbox enables and disables the submit button', () => {
  render(<SummaryForm />);

  const checkbox = screen.getByRole('checkbox', { name: /terms and conditions/i });
  const submitButton = screen.getByRole('button', { name: /confirm order/i });

  expect(checkbox).not.toBeChecked();
  expect(submitButton).toBeDisabled();

  fireEvent.click(checkbox);
  expect(checkbox).toBeChecked();
  expect(submitButton).toBeEnabled();

  fireEvent.click(checkbox);
  expect(checkbox).not.toBeChecked();
  expect(submitButton).toBeDisabled();
});
