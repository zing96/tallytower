export function ConceptBanner() {
  return (
    <div
      role="note"
      style={{ background: "#202923", color: "#f4f3ef" }}
      className="px-4 py-2.5 text-center text-xs leading-relaxed sm:text-sm"
    >
      <strong className="font-semibold">Exploratory concept only. Not a real product or business.</strong>{" "}
      Tallytower is a design exercise by Gavin Zingsheim. It is not for sale, has no customers, and is not
      affiliated with any company. Every name and figure is fictional.{" "}
      <a href="https://gavinz.work/#work" className="font-semibold underline underline-offset-2">
        Back to portfolio
      </a>
    </div>
  );
}
