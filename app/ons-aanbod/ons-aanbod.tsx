import styles from './ons-aanbod.module.css';

interface AanbodItem {
    title: string;
    description: string;
    list: string[];
}

const aanbod: AanbodItem[] = [
    {
        title: "Docent bewakingswetgeving",
        description: "Expertise in bewakingswetgeving en wetgeving privaat onderzoek met inbegrip van privacy wetgeving",
        list: ["Rechtsvakken", "Bijscholing", "Praktijkgericht"],
    },
    {
        title: "Werkenvoor.be (SELOR) coaching",
        description: "Professionele begeleiding bij de werkenvoor.be-examens",
        list: ["Persoonlijke aanpak", "Examenvoorbereiding", "Praktische tips"],
    },
    {
        title: "Vergunningsaanvragen",
        description: "Begeleiding bij vergunningsaanvragen voor bewaking, beveiliging en privaat onderzoek",
        list: ["Complete begeleiding", "Dossieropvolging", "Expertise"],
    },
    {
        title: "Juridisch advies",
        description: "Gespecialiseerd juridisch advies aan o.a. advocatuur, bewakingsondernemingen, ondernemingen alarm- en camerasystemen en privaat onderzoek",
        list: ["Bewakingssector", "Privaat onderzoek", "Rechtszaken"],
    },
    {
        title: "Overheidconsultancy",
        description: "Advies aan overheden over het veiligheidsbeleid",
        list: ["Gemeenschapswachten", "Politiecodexen", "Bestuurlijke handhaving", "Inzet private veiligheid", "Samenwerking politie en private bewaking"],
    },
    {
        title: "Studiemateriaal",
        description: "Ontwikkeling van lesmateriaal en publicaties",
        list: ["Cursussen", "Vakartikelen", "Studieboeken", "Lezingen"],
    },
    {
        title: "Kennisdeling",
        description: "Lezingen en studiedagen over private veiligheid en privaat onderzoek",
        list: ["Workshops", "Conferenties", "Seminars"],
    },
];

export default function OnsAanbod() {
    return (
        <section id='ons-aanbod' className={styles.onsAanbod}>
            <h2>Ons Aanbod</h2>
            <div className={styles.content}>
                {aanbod.map((item) => (
                    <div key={item.title} className={styles.gridItem}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <ul>
                            {item.list.map((listItem) => (
                                <li key={listItem}>{listItem}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}