// Alle opplysninger om hytta. Kilde: Airbnb-annonsen og oppgitt kontakt.
export const cabin = {
  name: "Nytt havhus i Steigen",
  tagline: "Havhus med utsikt mot Lofotveggen. Midnattsol og nordlys.",
  location: "Nordskot, Steigen, Nordland",
  intro:
    "Et nybygd havhus rett ved vannkanten. Store vinduer gir utsikt over fjorden og fjelltoppene, og huset har alt du trenger for en ro- eller eventyrferie.",
  facts: [
    { label: "Størrelse", value: "8 gjester" },
    { label: "Soverom", value: "3" },
    { label: "Senger", value: "5" },
    { label: "Bad", value: "2" },
  ],
  features: [
    {
      title: "Rett ved vannkanten",
      text: "Huset ligger på Nordskot brygge, med utsikt over fjorden og tilgang til stranden i nærheten.",
    },
    {
      title: "Naturen rundt",
      text: "Fiske, kajakk, fjellturer, ørnesafari, dykking og RIB-turer. Overfart til Lofoten på under en time.",
    },
    {
      title: "Kjøkken for en familie",
      text: "Godt utstyrt kjøkken med spisebord til ti personer, oppvaskmaskin og bålsted ute.",
    },
  ],
  amenities: [
    "Tilgang til felles strand",
    "Kjøkken",
    "Trådløst nettverk",
    "Arbeidsplass",
    "Parkering på stedet uten kostnad",
    "Oppvaskmaskin",
    "Bålsted ute",
    "Store vinduer med utsikt",
  ],
  pricing: [
    { label: "Eksempel: 1.–6. januar 2027", value: "15 957 kr for 5 netter" },
    { label: "Pris per natt (samme periode)", value: "ca. 3 191 kr" },
  ],
  minStay: "Kontakt oss for minimum antall netter",
  checkIn: "fra kl. 15:00",
  checkOut: "til kl. 11:00",
  contact: {
    email: "kjetil@Exponova.no",
    phone: "+47 909 76 857",
  },
  faq: [
    {
      q: "Hvor ligger hytta?",
      a: "Huset ligger på Nordskot brygge i Steigen, ved siden av fergeleiet, kystmuseet og en døgnåpen dagligvarebutikk.",
    },
    {
      q: "Kan jeg bestille for andre datoer?",
      a: "Ja. Prisen varierer med sesong og dato. Ta kontakt for ledige datoer.",
    },
    {
      q: "Hvordan avbestiller jeg?",
      a: "Avbestillingsvilkårene følger bookingen. Ta kontakt for detaljer.",
    },
  ],
  photos: Array.from({ length: 14 }, (_, i) => ({
    src: `/images/cabin/photo-${String(i + 1).padStart(2, "0")}.jpg`,
    alt: `${"Nytt havhus i Steigen"} – bilde ${i + 1}`,
  })),
};
