/* « 1er mars 2027 » avec le « er » en exposant, comme à l'imprimerie. */
export default function DateFr({ children }: { children: string }) {
  const m = children.match(/^(.*?\b1)er\b(.*)$/i);
  if (!m) return <>{children}</>;
  return (
    <>
      {m[1]}
      <sup className="ordinal">er</sup>
      {m[2]}
    </>
  );
}
