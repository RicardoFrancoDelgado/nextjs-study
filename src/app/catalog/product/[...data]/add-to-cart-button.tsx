"use client";

import { useState } from "react";

export default function AddToCartButton() {
  const [count, setCount] = useState(0);

  function addToCart() {
    setCount((state) => state + 1);
  }

  return <button onClick={addToCart}>Adicionar ao carrinho ({count})</button>;
}
