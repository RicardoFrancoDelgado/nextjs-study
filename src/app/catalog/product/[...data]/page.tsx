"use client";

import { use } from "react";

// localhost:3000/catalog/product/:id
// páginas internas precisam referenciar a rota de fora*
interface ProductProps {
  params: Promise<{
    data: string[];
  }>;
}

// Server Component => Não usa javascript do lado do cliente
// Client Component => O javascript é enviado ao navegador (cliente)

export default function Product({ params }: ProductProps) {
  const { data } = use(params);
  const [productId, size, color] = data;

  console.log(data);

  function addToCart() {
    console.log("adicionou ao carrinho");
  }

  return (
    <div>
      <h1>Product: {productId}</h1>
      <p>size: {size}</p>
      <p>color: {color}</p>

      <button onClick={addToCart}>Adicionar ao carrinho</button>
    </div>
  );
}

// tipos primitivos
// string, number(float e int), boolean, (arrays, objects)
// type -> Tipo personalizado => Pessoa (nome(string), idade(number), cpf(string))
// se eu quiser criar um Ricardo o Ricardo é do tipo Pessoa
