// localhost:3000/catalog/product/:id
import AddToCartButton from "./add-to-cart-button";

// páginas internas precisam referenciar a rota de fora*
interface ProductProps {
  params: Promise<{
    data: string[];
  }>;
}

// Server Component => Não usa javascript do lado do cliente
// Client Component => O javascript é enviado ao navegador (cliente)

export default async function Product({ params }: ProductProps) {
  const [productId, size, color] = (await params).data;

  const response = await fetch(
    "https://api.github.com/users/RicardoFrancoDelgado",
  );
  const user = await response.json();

  return (
    <div>
      <h1>Product: {productId}</h1>
      <p>size: {size}</p>
      <p>color: {color}</p>
      <pre>{JSON.stringify(user)}</pre>
      <AddToCartButton />
    </div>
  );
}

// tipos primitivos
// string, number(float e int), boolean, (arrays, objects)
// type -> Tipo personalizado => Pessoa (nome(string), idade(number), cpf(string))
// se eu quiser criar um Ricardo o Ricardo é do tipo Pessoa
