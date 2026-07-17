import { createContext, useContext, useState } from "react";
import { pricePerItem } from "../constants";

const OrderDetails = createContext();

export function useOrderDetails() {
  const contextValue = useContext(OrderDetails);

  if (!contextValue) {
    throw new Error(
      "useOrderDetails must be called from within an OrderDetailsProvider"
    );
  }

  return contextValue;
}

export function OrderDetailsProvider(props) {
  const [optionCounts, setOptionCounts] = useState({
    scoops: {},
    toppings: {},
  });

  function updateItemCount(itemName, newItemCount, optionType) {
    const newOptionCounts = { ...optionCounts };
    newOptionCounts[optionType][itemName] = newItemCount;

    setOptionCounts(newOptionCounts);

    // 另一種寫法：用 updater function 保證每次都基於最新 state
    // setOptionCounts((prev) => ({
    //   ...prev,
    //   [optionType]: {
    //     ...prev[optionType],
    //     [itemName]: newItemCount,
    //   },
    // }));
  }

  // 重置訂單：清空所有選項
  function resetOrder() {
    setOptionCounts({ scoops: {}, toppings: {} });
  }

  // 計算某選項類型（scoops / toppings）的總價
  function calculateTotal(optionType) {
    // 取出該類型所有項目的數量陣列，例如 [1, 2]
    const countsArray = Object.values(optionCounts[optionType]);

    // 加總數量（不直接用 length 是因為同一項目可能選多份）
    const totalCount = countsArray.reduce((total, value) => total + value, 0);

    // 數量 × 單價
    return totalCount * pricePerItem[optionType];
  }

  // 將各類型總價存在物件中，避免每次 render 重複計算
  const totals = {
    scoops: calculateTotal("scoops"),
    toppings: calculateTotal("toppings"),
  };

  const value = { optionCounts, totals, updateItemCount, resetOrder };
  return <OrderDetails.Provider value={value} {...props} />;
}
