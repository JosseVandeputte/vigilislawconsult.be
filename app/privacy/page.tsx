import type { Metadata } from 'next';
import styles from './privacy.module.css';
import Header from '../components/header';
import Footer from '../components/footer';

export const metadata: Metadata = {
  title: 'Privacy- en cookieverklaring | Vigilis Law Consult',
  description: 'Hoe Vigilis Law Consult uw persoonsgegevens verwerkt, welke cookie de website gebruikt en welke rechten u hebt.',
};

// info@vigilislawconsult.be, als HTML-entities tegen eenvoudige e-mailscrapers
const EMAIL = '&#105;&#110;&#102;&#111;&#64;&#118;&#105;&#103;&#105;&#108;&#105;&#115;&#108;&#97;&#119;&#99;&#111;&#110;&#115;&#117;&#108;&#116;&#46;&#98;&#101;';

function Email() {
  return <a href={`mailto:${EMAIL}`} dangerouslySetInnerHTML={{ __html: EMAIL }} />;
}

export default function Privacy() {
  return (
    <div>
      <Header />
      <main className={styles.container}>
        <div className={styles.content}>
          <h1>Privacy- en cookieverklaring</h1>

          <section className={styles.section}>
            <p>
              Vigilis Law Consult hecht belang aan uw privacy. In deze verklaring leest u welke persoonsgegevens
              wij verwerken wanneer u deze website bezoekt, een afspraak boekt of contact met ons opneemt, waarom
              wij dat doen, hoelang wij ze bewaren en welke rechten u hebt. Wij verwerken uw gegevens volgens de
              Algemene Verordening Gegevensbescherming (AVG/GDPR) en de Belgische privacywetgeving.
            </p>
          </section>

          <section className={styles.section}>
            <h2>1. Wie is verantwoordelijk?</h2>
            <p>De verwerkingsverantwoordelijke is:</p>
            <ul>
              <li><strong>Vigilis Law Consult CommV</strong>, vertegenwoordigd door Filip Scheemaker</li>
              <li>Hoofdzetel: 18-oktoberstraat 27, 8000 Brugge</li>
              <li>Ondernemingsnummer: BE0804.955.587, RPR Gent: afdeling Brugge</li>
              <li>E-mail: <Email /></li>
              <li>Telefoon: <a href="tel:+32470846932">+32 470 84 69 32</a></li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>2. Welke gegevens verwerken wij en waarom?</h2>

            <h3>Bezoek aan de website</h3>
            <p>
              U kunt de website bezoeken zonder in te loggen en zonder gegevens achter te laten. Er worden geen
              analytische, advertentie- of trackingcookies gebruikt, en er worden geen gegevens gedeeld met
              sociale netwerken of advertentiebedrijven. De lettertypes en afbeeldingen komen van onze eigen
              server. Zoals bij elke website ontvangt de webserver technisch uw IP-adres om de pagina naar u te
              kunnen sturen; onze hostingprovider kan dit kortstondig bijhouden in logbestanden voor de
              beveiliging en het goed functioneren van de server.
            </p>

            <h3>Afspraken boeken</h3>
            <p>
              Om een afspraak te boeken, ontvangt u van ons een persoonlijke toegangscode. Daarvoor registreren
              wij uw <strong>naam en e-mailadres</strong>. Wanneer u een afspraak aanvraagt, verwerken wij ook de
              <strong> gekozen datum en het tijdstip</strong> en de <strong>beschrijving</strong> die u invult.
              U ontvangt per e-mail een ontvangstbevestiging en later een bericht over de status van uw aanvraag.
            </p>
            <p>
              <strong>Doel:</strong> uw aanvraag behandelen, de afspraak plannen en met u communiceren.<br />
              <strong>Rechtsgrond:</strong> de uitvoering van een overeenkomst of het nemen van precontractuele
              maatregelen op uw verzoek (art. 6.1.b AVG).
            </p>
            <p>
              Vermeld in de beschrijving enkel wat nodig is om uw vraag voor te bereiden, en geen gevoelige
              gegevens zoals gegevens over gezondheid of strafrechtelijke veroordelingen.
            </p>

            <h3>Contact per e-mail of telefoon</h3>
            <p>
              Wanneer u ons mailt of belt, verwerken wij uw naam, contactgegevens en de inhoud van uw vraag om u
              te kunnen antwoorden. <strong>Rechtsgrond:</strong> precontractuele maatregelen (art. 6.1.b AVG) of
              ons gerechtvaardigd belang om vragen te beantwoorden (art. 6.1.f AVG).
            </p>

            <h3>Beveiliging</h3>
            <p>
              Om misbruik van het boekingssysteem te voorkomen, wordt het aantal inlogpogingen per IP-adres
              tijdelijk beperkt. Dat IP-adres wordt daarvoor enkel kort in het werkgeheugen van de server
              gehouden en niet opgeslagen. <strong>Rechtsgrond:</strong> ons gerechtvaardigd belang om de
              website en uw gegevens te beveiligen (art. 6.1.f AVG).
            </p>
          </section>

          <section className={styles.section}>
            <h2>3. Cookies</h2>
            <p>
              Zolang u niet inlogt om een afspraak te boeken, plaatst deze website <strong>geen cookies</strong>.
            </p>
            <p>
              Wanneer u inlogt met uw toegangscode, wordt één <strong>strikt noodzakelijke cookie</strong>{' '}
              geplaatst. Die zorgt ervoor dat u ingelogd blijft terwijl u uw afspraak boekt. De cookie bevat een
              willekeurige code die op onze server gekoppeld is aan uw sessie en uw e-mailadres, en geldt daarom
              als persoonsgegeven. Hij wordt niet gebruikt om u te volgen of een profiel van u op te bouwen.
            </p>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Cookie</th>
                    <th scope="col">Doel</th>
                    <th scope="col">Bewaartermijn</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td data-label="Cookie"><code>reservationSession</code></td>
                    <td data-label="Doel">U ingelogd houden tijdens het boeken van een afspraak</td>
                    <td data-label="Bewaartermijn">24 uur, of tot u zich afmeldt</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Voor strikt noodzakelijke cookies is volgens de wet geen toestemming nodig; wij moeten u er enkel
              over informeren, wat wij met deze verklaring doen. Daarom ziet u op deze website geen cookiebanner.
              U kunt cookies blokkeren of verwijderen in de instellingen van uw browser. De website blijft dan
              gewoon raadpleegbaar, maar inloggen om een afspraak te boeken werkt niet.
            </p>
          </section>

          <section className={styles.section}>
            <h2>4. Met wie delen wij uw gegevens?</h2>
            <p>
              Wij verkopen of verhuren uw gegevens nooit. Wij doen enkel een beroep op dienstverleners/verwerkers
              (zoals onze hostingprovider en cloud infrastructuur) die nodig zijn om de website en het boekingssysteem te laten werken, en die uw
              gegevens alleen in onze opdracht mogen gebruiken.
            </p>
          </section>

          <section className={styles.section}>
            <h2>5. Hoelang bewaren wij uw gegevens?</h2>
            <ul>
              <li>Uw afspraakaanvragen: tot 2 jaar na de datum van de afspraak.</li>
              <li>Uw toegangscode met naam en e-mailadres: tot 6 maanden nadat de code verlopen is.</li>
              <li>De sessie achter de cookie: 24 uur, of tot u zich afmeldt.</li>
              <li>E-mails en andere contacten: zolang nodig om uw vraag af te handelen, en daarna maximaal 2 jaar.</li>
            </ul>
            <p>
              Als wij voor u een opdracht uitvoeren, bewaren wij de gegevens die wettelijk vereist zijn voor onze
              boekhouding (zoals facturen) gedurende de wettelijke termijn.
            </p>
          </section>

          <section className={styles.section}>
            <h2>6. Hoe beveiligen wij uw gegevens?</h2>
            <p>
              De website en het boekingssysteem zijn enkel bereikbaar via een versleutelde verbinding (HTTPS).
              Toegangscodes en sessies worden niet leesbaar maar enkel versleuteld opgeslagen, en alleen
              Vigilis Law Consult heeft toegang tot het beheer van de afspraken en de toegangscodes.
            </p>
          </section>

          <section className={styles.section}>
            <h2>7. Uw rechten</h2>
            <p>U hebt het recht om:</p>
            <ul>
              <li>uw gegevens in te kijken en er een kopie van te krijgen;</li>
              <li>onjuiste gegevens te laten verbeteren;</li>
              <li>uw gegevens te laten wissen;</li>
              <li>de verwerking te laten beperken;</li>
              <li>bezwaar te maken tegen een verwerking op basis van ons gerechtvaardigd belang;</li>
              <li>uw gegevens in een gangbaar formaat te ontvangen of te laten overdragen.</li>
            </ul>
            <p>
              Stuur hiervoor een e-mail naar <Email />. Wij antwoorden binnen één maand. Om te vermijden dat
              iemand anders uw gegevens opvraagt, kunnen wij u vragen uw identiteit te bevestigen.
            </p>
            <p>
              Bent u niet tevreden over hoe wij met uw gegevens omgaan, dan kunt u een klacht indienen bij de
              Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel,{' '}
              <a href="https://www.gegevensbeschermingsautoriteit.be" target="_blank" rel="noopener noreferrer">
                www.gegevensbeschermingsautoriteit.be
              </a>.
            </p>
          </section>

          <section className={styles.section}>
            <h2>8. Wijzigingen</h2>
            <p>
              Wij kunnen deze verklaring aanpassen, bijvoorbeeld wanneer wij een nieuwe dienstverlener
              inschakelen. De meest recente versie staat altijd op deze pagina.
            </p>
            <p className={styles.updated}>Laatst bijgewerkt: 1 januari 2027</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
