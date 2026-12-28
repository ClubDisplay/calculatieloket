export const scenarios = {
  mortgage: {
    title: "Wat scheelt een ander renteaanbod?",
    fields: ["Lening (€)", "Rente A (%)", "Rente B (%)"],
    values: [250000, 3.5, 4],
    labels: ["Bruto per maand bij A", "Bruto per maand bij B", "B min A per maand"],
    note: "Vergelijk dezelfde annuïtaire lening over 360 maanden. We rekenen met de jaarrente gedeeld door twaalf, zonder belastingeffect of bijkomende kosten. Bij 0% delen we de lening door 360.",
    example: "Bij € 250.000 stijgt de bruto maandlast van € 1.122,61 bij 3,5% naar € 1.193,54 bij 4%. Vergelijk ook de rentevaste periode van beide offertes.",
    link: "/kennisbank/hypotheekrente-uitleg/", more: "Hoe werkt hypotheekrente?"
  },
  car: {
    title: "Hoe hoog mag je bod in het buitenland zijn?",
    fields: ["Prijs vergelijkbare auto in Nederland (€)", "Alle importkosten zonder aankoop (€)", "Reserve voor tegenvallers (€)"],
    values: [24000, 3200, 800],
    labels: ["Maximaal bod binnen budget", "Totale kostenruimte incl. reserve"],
    note: "Trek de bijkomende kosten en je reserve af van de Nederlandse prijs. Neem de bpm, het vervoer en alle andere kosten uit je berekening hierboven mee. Een negatief bod betekent dat je budget al is overschreden.",
    example: "Bij een Nederlandse prijs van € 24.000, € 3.200 kosten en € 800 reserve blijft € 20.000 over. Vergelijk ook kilometerstand, garantievoorwaarden en onderhoudshistorie.",
    link: "/kennisbank/auto-importkosten-uitleg/", more: "Welke importkosten tel je mee?"
  },
  vat: {
    title: "Controleer een factuur met twee btw-tarieven",
    fields: ["Exclusief btw bij 21% (€)", "Exclusief btw bij 9% (€)"],
    values: [200, 100],
    labels: ["Btw bij 21%", "Btw bij 9%", "Totaal inclusief btw"],
    note: "Tel de bedragen exclusief btw per tarief op. We berekenen de btw per tariefgroep en ronden die af op centen. Afronden per factuurregel kan een cent verschil geven.",
    example: "€ 200 tegen 21% en € 100 tegen 9% geven € 42 en € 9 btw. De klant betaalt € 351. Wie over alle regels 21% rekent, komt € 12 hoger uit.",
    link: "/btw-terugrekenen/", more: "Btw uit een totaalbedrag halen"
  },
  benefits: {
    title: "Vergelijk je voorschot met een nieuwe schatting",
    fields: ["Ontvangen voorschot per maand (€)", "Nieuwe schatting per maand (€)", "Aantal ontvangen maanden"],
    values: [180, 155, 8],
    labels: ["Voorschot min schatting per maand", "Verschil over deze maanden"],
    note: "Gebruik voor beide bedragen dezelfde toeslag en hetzelfde jaar. Vermenigvuldig het maandverschil met het aantal maanden waarin de bedragen gelijk bleven. Een positieve uitkomst wijst op mogelijk te veel ontvangen voorschot. Dit is geen definitieve afrekening.",
    example: "Bij € 180 voorschot en een nieuwe schatting van € 155 is het verschil na acht maanden € 200. Veranderde je huishouden tussentijds? Reken elke periode apart door.",
    link: "/kennisbank/toeslagen-berekenen-uitleg/", more: "Bekijk de toeslagenkaart en bronnen"
  }
} as const;

export type Scenario = keyof typeof scenarios;
export function compare(kind: Scenario, [a,b,c]: number[]) {
  switch (kind) {
    case "mortgage": {
      const payment = (rate: number) => rate === 0 ? a/360 :
        (a * rate/1200) / -Math.expm1(-360 * Math.log1p(rate/1200));
      const first = payment(b), second = payment(c);
      return [first, second, second-first];
    }
    case "car": return [a-b-c, b+c];
    case "benefits": return [a-b, (a-b)*c];
    case "vat": {
      const high = Math.round(a*100), low = Math.round(b*100);
      const x = Math.round(high*21/100), y = Math.round(low*9/100);
      return [x/100, y/100, (high+low+x+y)/100];
    }
  }
}
