import Image from "next/image";

const highlights = [
  { value: "Åre", label: "Fjällby, konferens och afterwork inom gångavstånd" },
  { value: "3 dagar", label: "Tid för strategi, relationer och återhämtning" },
  { value: "2 nätter", label: "Boende nära bykärnan och fjällupplevelserna" },
  { value: "Lagom tempo", label: "Gemensamt program med luft mellan passen" },
];

const agenda = [
  {
    day: "Dag 1",
    title: "Ankomst och gemensam riktning",
    text: "Incheckning, välkomstfika och ett första pass där vi landar syfte, mål och förväntningar för resan.",
  },
  {
    day: "Dag 2",
    title: "Konferens, fjälluft och middag",
    text: "Fokuserade workshops på förmiddagen, aktivitet ute i Åre under eftermiddagen och gemensam middag på kvällen.",
  },
  {
    day: "Dag 3",
    title: "Summering och hemresa",
    text: "Kort avslutande session med beslut, nästa steg och en tydlig överlämning innan hemresan.",
  },
];

const experiences = [
  "Fjällaktivitet anpassad efter väder och grupp",
  "Gemensamma måltider med lokal karaktär",
  "Tid för mindre samtal mellan programpunkterna",
  "Konferenspass med tydligt fokus på året framåt",
];

const practicalInfo = [
  { label: "Resa", text: "Samlad information om transport, tider och uppsamlingsplats skickas i inbjudan." },
  { label: "Boende", text: "Hotell och konferensytor planeras nära Åre by för smidiga förflyttningar." },
  { label: "Packning", text: "Ta med varma lager, skor för vinterväglag och kläder för både konferens och middag." },
  { label: "Tillgänglighet", text: "Behov kring mat, boende eller aktivitet samlas in i samband med anmälan." },
];

export default function Home() {
  return (
    <main>
      <header className="siteHeader">
        <a className="brand" href="#top" aria-label="Konferensresa till Åre">
          <span className="brandMark" aria-hidden="true" />
          <span>Åre</span>
        </a>
        <nav className="navLinks" aria-label="Huvudnavigation">
          <a href="#resa">Resan</a>
          <a href="#program">Program</a>
          <a href="#praktiskt">Praktiskt</a>
          <a className="navCta" href="#anmalan">Anmälan</a>
        </nav>
      </header>

      <section className="hero" id="top" aria-label="Konferensresa till Åre">
        <Image
          className="heroImage"
          src="/are-conference-hero.png"
          alt="Konferensresenärer anländer till ett fjällhotell i Åre med snöklädda berg i bakgrunden"
          fill
          priority
          sizes="100vw"
        />
        <div className="heroShade" />
        <div className="heroContent">
          <p className="eyebrow">Konferensresa till Åre</p>
          <h1>Tre dagar för riktning, relationer och fjälluft.</h1>
          <p className="heroLead">
            Vi samlas i Åre för att kombinera fokuserade konferenspass med
            gemensamma upplevelser, god mat och tid att prata klart.
          </p>
          <div className="heroActions" aria-label="Primära länkar">
            <a className="primaryButton" href="#anmalan">Visa intresse</a>
            <a className="secondaryButton" href="#program">Se upplägg</a>
          </div>
        </div>
      </section>

      <section className="quickFacts" id="resa" aria-label="Snabbfakta">
        <div className="sectionInner factGrid">
          {highlights.map((item) => (
            <article className="fact" key={item.value}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="introSection">
        <div className="sectionInner introGrid">
          <div>
            <p className="sectionKicker">Varför vi åker</p>
            <h2>En resa som gör plats för både fokus och sammanhang.</h2>
          </div>
          <div className="introCopy">
            <p>
              Åre ger oss en tydlig paus från vardagens tempo. Under resan
              arbetar vi med prioriteringar, samarbete och nästa steg, men
              lämnar också utrymme för det som bygger ett starkare team:
              samtal, upplevelser och gemensamma minnen.
            </p>
            <p>
              Upplägget är skapat för att kännas genomarbetat utan att bli
              pressat. Konferenspassen är korta och tydliga, aktiviteterna är
              valda för att passa gruppen och kvällarna får vara sociala.
            </p>
          </div>
        </div>
      </section>

      <section className="agendaSection" id="program">
        <div className="sectionInner">
          <div className="sectionHeading">
            <p className="sectionKicker">Program</p>
            <h2>Preliminärt upplägg</h2>
          </div>
          <div className="agendaList">
            {agenda.map((item) => (
              <article className="agendaItem" key={item.day}>
                <div className="agendaDay">{item.day}</div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experienceSection">
        <div className="sectionInner experienceGrid">
          <div className="imagePanel" aria-hidden="true" />
          <div>
            <p className="sectionKicker">På plats</p>
            <h2>Fjällmiljö, samtal och upplevelser som sitter kvar.</h2>
            <ul className="checkList">
              {experiences.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="practicalSection" id="praktiskt">
        <div className="sectionInner">
          <div className="sectionHeading">
            <p className="sectionKicker">Praktiskt</p>
            <h2>Det viktigaste inför resan</h2>
          </div>
          <div className="infoGrid">
            {practicalInfo.map((item) => (
              <article className="infoCard" key={item.label}>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ctaSection" id="anmalan">
        <div className="sectionInner ctaLayout">
          <div>
            <p className="sectionKicker">Anmälan</p>
            <h2>Redo att följa med till Åre?</h2>
            <p>
              Svara på inbjudan när den skickas ut. Om du redan nu vet att du
              har behov kring resa, mat, boende eller aktivitet kan du meddela
              reseansvarig så tar vi med det i planeringen.
            </p>
          </div>
          <a className="primaryButton darkButton" href="#top">Till toppen</a>
        </div>
      </section>
    </main>
  );
}
