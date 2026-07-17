import { useState } from "react";
import Options from "./pages/entry/Options";
import SummaryForm from "./pages/summary/SummaryForm";
import OrderSummary from "./pages/summary/OrderSummary";

export default function App() {
  const [view, setView] = useState("home");

  return (
    <div>
      <h1>Sundaes on Demand</h1>
      <nav style={{ display: "flex", gap: 8, marginTop: 12 }}>
        <button onClick={() => setView("optionsScoops")}>Scoops</button>
        <button onClick={() => setView("optionsToppings")}>Toppings</button>
        <button onClick={() => setView("summaryForm")}>Summary Form</button>
        <button onClick={() => setView("orderSummary")}>Order Summary</button>
      </nav>

      <div style={{ marginTop: 16 }}>
        {view === "optionsScoops" && <Options optionType="scoops" />}
        {view === "optionsToppings" && <Options optionType="toppings" />}
        {view === "summaryForm" && <SummaryForm />}
        {view === "orderSummary" && <OrderSummary />}
      </div>
    </div>
  );
}
