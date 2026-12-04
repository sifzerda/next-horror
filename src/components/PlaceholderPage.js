export default function PlaceholderPage({ title, children = "If you have questions, please reach out!" }) {
  return (
    <section className="placeholder-panel">
      <h1 className="text-2xl font-bold mb-4">{title}</h1>
      <p>{children}</p>
    </section>
  );
}
