// para que um arquivo seja reconhecido como rota, além da pasta
// ele precisa ser nomeado como page.tsx

// o nome da função fica como o nome da pasta e o arquivo fica como page

// localhost:3000/catalog
// o nome da rota é composto pelo nome da pasta
export default async function Catalog() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return <h1>Catalogo</h1>;
}
