export default function Card({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-slate-200 p-5 shadow-sm">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-slate-600">{text}</p>
    </div>
  );
}
