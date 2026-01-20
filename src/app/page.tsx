// page que vai ser a rota home localhost:3000/

export default async function Home() {
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const response = await fetch(
    "https://api.github.com/users/RicardoFrancoDelgado",
  );
  const user = await response.json();

  return <pre>{JSON.stringify(user, null, 2)}</pre>;
}
