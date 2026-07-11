export default async function Home() {
  await new Promise((r) => setTimeout(r, 5000));

  return <div></div>;
}
