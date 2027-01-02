import Hero from "../components/Hero";
import Card from "../components/Card";

const features = [
  { title: "URL Scanner", text: "Check a link for phishing signs." },
  { title: "Risk Score", text: "See whether a link is safe, suspicious or dangerous." },
  { title: "AI Explainer", text: "Understand why a link looks risky." },
];

export default function Home() {
  return (
    <>
      <Hero />
      <section className="mx-auto grid max-w-5xl gap-4 p-6 md:grid-cols-3">
        {features.map((f) => <Card key={f.title} {...f} />)}
      </section>
    </>
  );
}
