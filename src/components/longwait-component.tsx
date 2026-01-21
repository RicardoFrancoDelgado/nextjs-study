export default async function LongWaitComponent() {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return <p>Long Wait component</p>;
}
