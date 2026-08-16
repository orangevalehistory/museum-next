export function Section({ sectionTitle, children }) {
  return (
    <>
      <div className="text-center text-2xl py-4 lg:my-8">
        <h1 className="block-title uppercase">{sectionTitle}</h1>
      </div>
      <div className="text-center">
        <div className="row">{children}</div>
      </div>
    </>
  );
}
