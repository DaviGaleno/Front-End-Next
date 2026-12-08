export default function LayoutInstitucional({
  children,
}: {
  children: React.ReactNode;
}) {
 return <article className="max-w-[60ch]">{children}</article>;
}
