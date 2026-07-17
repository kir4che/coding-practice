import { render } from "@testing-library/react";
import { OrderDetailsProvider } from "../contexts/OrderDetails";

// 自訂 render：自動用 OrderDetailsProvider 包裹測試元件
const renderWithContext = (ui, options) =>
  render(ui, { wrapper: OrderDetailsProvider, ...options });

// 重新 export @testing-library/react 的所有工具（screen, fireEvent, waitFor...）
export * from "@testing-library/react";

// 覆蓋預設 render
export { renderWithContext as render };
