import styles from './privacy.module.css';
import Header from '../components/header';
import Footer from '../components/footer';

export default function Privacy() {
  return (
    <div>
      <Header />
      <div className={styles.container}>
        <div className={styles.content}>
        <h1>Privacy- en Cookieverklaring</h1>
        
        <section className={styles.section}>
          <p>
            Deze website maakt uitsluitend gebruik van functionele cookies.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Wat zijn functionele cookies?</h2>
          <p>
            Functionele cookies zijn essentieel voor het technisch functioneren van de website. Ze zorgen ervoor dat de website correct werkt en dat u de gewenste pagina&apos;s kunt bereiken. Deze cookies verwerken geen persoonsgegevens. Ze kunnen niet gebruikt worden voor tracking of profilering van gebruikers.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Geen toestemming vereist</h2>
          <p>
            Aangezien deze website enkel functionele cookies gebruikt, is het niet nodig om uw toestemming te vragen voor het plaatsen ervan. De wetgeving vereist enkel een informatieplicht, die wij via deze verklaring nakomen.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Hoe kunt u de website raadplegen zonder cookies?</h2>
          <p>
            U kunt de cookies in uw browserinstellingen beheren of uitschakelen. Houd er rekening mee dat het uitschakelen van functionele cookies de werking van de website kan beïnvloeden.
          </p>
        </section>

        <section className={styles.section}>
          <h2>Contact</h2>
          <p>
            Voor vragen over deze privacy- en cookieverklaring kunt u contact opnemen met:
          </p>
          <p><strong>Vigilis Law Consult</strong></p>
          <ul>
            <li>Filip Scheemaker</li>
            <li>18-oktoberstraat 27, 8000 Brugge</li>
            <li>Telefoon: +32 470 84 69 32</li>
            <li>E-mail: &#105;&#110;&#102;&#111;&#64;&#118;&#105;&#103;&#105;&#108;&#105;&#115;&#108;&#97;&#119;&#99;&#111;&#110;&#115;&#117;&#108;&#116;&#46;&#98;&#101;</li>
            <li>Ondernemingsnummer: BE0804.955.587</li>
            <li>RPR Gent: afdeling Brugge</li>
          </ul>
        </section>
      </div>
    </div>
    <Footer />
  </div>
  );
}
