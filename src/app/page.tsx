import Image from "next/image";
import { cabin } from "@/content/cabin";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col bg-[#f6f3ec] text-[#26301f]">
      <header className="flex items-center justify-between px-6 py-5 md:px-12">
        <span className="font-semibold tracking-wide">{cabin.name}</span>
        <nav className="hidden gap-8 text-sm md:flex">
          <a href="#om">Om hytta</a>
          <a href="#fasiliteter">Fasiliteter</a>
          <a href="#priser">Priser</a>
          <a href="#spm">Spørsmål</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
      </header>

      <section className="flex flex-col gap-6 px-6 pb-16 pt-12 md:px-12 md:pt-24">
        <p className="text-sm uppercase tracking-[0.2em] text-[#5b6b4c]">
          {cabin.location}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
          {cabin.tagline}
        </h1>
        <p className="max-w-xl text-lg text-[#44503c]">{cabin.intro}</p>
        <a
          href="#kontakt"
          className="mt-2 w-fit rounded-full bg-[#26301f] px-6 py-3 text-sm font-medium text-[#f6f3ec]"
        >
          Send forespørsel
        </a>
      </section>

      <section className="grid grid-cols-2 gap-3 px-6 pb-16 md:grid-cols-4 md:px-12">
        {cabin.photos.map((p, i) => (
          <div
            key={p.src}
            className={`relative overflow-hidden rounded-xl bg-[#d9d3c3] ${
              i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[4/3]"
            }`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </section>

      <section id="om" className="grid gap-10 px-6 py-16 md:grid-cols-3 md:px-12">
        {cabin.features.map((f) => (
          <div key={f.title} className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold">{f.title}</h2>
            <p className="text-[#44503c]">{f.text}</p>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-2 gap-px bg-[#d9d3c3] md:grid-cols-4">
        {cabin.facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-1 bg-[#f6f3ec] p-6">
            <span className="text-sm text-[#5b6b4c]">{f.label}</span>
            <span className="text-lg font-semibold">{f.value}</span>
          </div>
        ))}
      </section>

      <section id="fasiliteter" className="px-6 py-16 md:px-12">
        <h2 className="mb-8 text-3xl font-semibold">Fasiliteter</h2>
        <ul className="grid gap-3 text-lg md:grid-cols-3">
          {cabin.amenities.map((a) => (
            <li key={a} className="border-b border-[#d9d3c3] pb-3">
              {a}
            </li>
          ))}
        </ul>
      </section>

      <section id="priser" className="bg-[#26301f] px-6 py-16 text-[#f6f3ec] md:px-12">
        <h2 className="mb-8 text-3xl font-semibold">Priser</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {cabin.pricing.map((p) => (
            <div key={p.label} className="rounded-2xl border border-[#5b6b4c] p-6">
              <p className="text-sm text-[#c9d3b8]">{p.label}</p>
              <p className="mt-2 text-2xl font-semibold">{p.value}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-[#c9d3b8]">
          {cabin.minStay}. Innsjekk {cabin.checkIn}, utsjekk {cabin.checkOut}.
        </p>
      </section>

      <section id="spm" className="px-6 py-16 md:px-12">
        <h2 className="mb-8 text-3xl font-semibold">Spørsmål</h2>
        <div className="flex max-w-2xl flex-col gap-6">
          {cabin.faq.map((f) => (
            <details key={f.q} className="border-b border-[#d9d3c3] pb-4">
              <summary className="cursor-pointer text-lg font-medium">{f.q}</summary>
              <p className="mt-3 text-[#44503c]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="kontakt" className="px-6 py-16 md:px-12">
        <h2 className="text-3xl font-semibold">Kontakt</h2>
        <p className="mt-4 text-lg">
          <a className="underline" href={`mailto:${cabin.contact.email}`}>
            {cabin.contact.email}
          </a>
          <br />
          {cabin.contact.phone}
        </p>
      </section>

      <footer className="px-6 pb-10 text-sm text-[#5b6b4c] md:px-12">
        © {new Date().getFullYear()} {cabin.name}
      </footer>
    </main>
  );
}
