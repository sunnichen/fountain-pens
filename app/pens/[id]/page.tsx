import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import pens from "../../../data/pens.json";

type Params = { id: string };

export function generateStaticParams(): Params[] {
  return pens.map((pen) => ({ id: pen.id }));
}

function findPen(id: string) {
  return pens.find((pen) => pen.id === id);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const pen = findPen((await params).id);
  if (!pen) return {};
  return { title: pen.name, description: pen.overview };
}

export default async function PenPage({ params }: { params: Promise<Params> }) {
  const pen = findPen((await params).id);
  if (!pen) notFound();

  const details = [
    ["Filling system", pen.fillingSystem],
    ["Nib", pen.nib],
    ["Body material", pen.bodyMaterial],
    ["Country of origin", pen.country],
    ["Popular use", pen.popularUse],
  ];

  return (
    <main className="pen-page">
      <Link href="/" className="pen-page__back">
        ← All pens
      </Link>

      <header className="pen-page__header">
        <p className="pen-page__eyebrow">{pen.brand}</p>
        <h1 className="pen-page__title">{pen.name}</h1>
        <p className="pen-page__cost" aria-label={`Price tier ${pen.cost}`}>
          {pen.cost}
        </p>
      </header>

      <p className="pen-page__overview">{pen.overview}</p>

      <dl className="pen-page__details">
        {details.map(([label, value]) => (
          <div key={label} className="pen-page__detail">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <section className="pen-page__notes">
        <div>
          <h2>Highlights</h2>
          <p>{pen.highlights}</p>
        </div>
        <div>
          <h2>Good to know</h2>
          <p>{pen.goodToKnow}</p>
        </div>
      </section>

      <figure className="pen-page__quote">
        <blockquote>{pen.quote}</blockquote>
        <figcaption>
          {pen.quoteAuthor}, {pen.quoteRole}
          <span className="pen-page__sample"> (sample quote)</span>
        </figcaption>
      </figure>
    </main>
  );
}
