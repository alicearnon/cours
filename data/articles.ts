export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  benefits: string[];
  scientificReferences: string[];
  affiliateLink: string;
  affiliateButtonText: string;
  image: string;
  publishedAt: string;
  readTime: string;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Spiruline : La micro-algue aux super pouvoirs",
    slug: "spiruline-micro-algue-super-pouvoirs",
    excerpt: "Découvrez comment la spiruline, reconnue par l'OMS, peut améliorer votre santé grâce à sa richesse exceptionnelle en protéines et nutriments essentiels.",
    content: `
## Qu'est-ce que la spiruline ?

La spiruline (Arthrospira platensis) est une micro-algue bleu-vert consommée depuis des siècles. Reconnue par l'Organisation Mondiale de la Santé comme un super-aliment, elle contient jusqu'à 70% de protéines de haute qualité.

## Composition nutritionnelle

La spiruline est exceptionnellement riche en :
- **Protéines complètes** : tous les acides aminés essentiels
- **Vitamines** : B12, B1, B2, B3, fer
- **Antioxydants** : phycocyanine, chlorophylle
- **Acides gras essentiels** : oméga-3 et oméga-6

## Bienfaits scientifiquement prouvés

### 1. Renforce le système immunitaire
Des études montrent que la spiruline stimule la production d'anticorps et de cellules immunitaires.

### 2. Propriétés antioxydantes
La phycocyanine, pigment unique de la spiruline, combat le stress oxydatif et l'inflammation.

### 3. Améliore l'endurance physique
Plusieurs études démontrent une amélioration des performances sportives et une réduction de la fatigue musculaire.

## Posologie recommandée

**Dose quotidienne** : 3 à 5 grammes par jour, idéalement le matin à jeun.

## Contre-indications

Consultez un professionnel de santé si vous souffrez de phénylcétonurie ou de maladies auto-immunes.
    `,
    category: "Micronutrition",
    benefits: [
      "Renforce le système immunitaire",
      "Source complète de protéines végétales",
      "Puissant antioxydant naturel",
      "Améliore l'énergie et l'endurance"
    ],
    scientificReferences: [
      "Wu Q, et al. (2016). The antioxidant, immunomodulatory, and anti-inflammatory activities of Spirulina. Annals of Nutrition and Metabolism.",
      "Kalafati M, et al. (2010). Ergogenic and antioxidant effects of spirulina supplementation in humans. Medicine & Science in Sports & Exercise.",
      "Deng R, Chow TJ. (2010). Hypolipidemic, antioxidant, and antiinflammatory activities of microalgae Spirulina. Cardiovascular Therapeutics."
    ],
    affiliateLink: "https://example.com/spiruline",
    affiliateButtonText: "Voir la spiruline recommandée",
    image: "🌀",
    publishedAt: "2025-10-01",
    readTime: "5 min"
  },
  {
    id: "2",
    title: "Curcuma : L'anti-inflammatoire naturel puissant",
    slug: "curcuma-anti-inflammatoire-naturel",
    excerpt: "Le curcuma et sa curcumine sont étudiés pour leurs propriétés anti-inflammatoires exceptionnelles, comparables à certains médicaments.",
    content: `
## Le curcuma : un trésor de la médecine traditionnelle

Le curcuma (Curcuma longa) est utilisé depuis plus de 4000 ans dans la médecine ayurvédique. Son principe actif, la curcumine, est l'objet de milliers d'études scientifiques.

## Composition et biodisponibilité

### Curcumine : le composé actif
La curcumine représente 2-5% du curcuma et possède des propriétés :
- Anti-inflammatoires
- Antioxydantes
- Neuroprotectrices

### Améliorer l'absorption
⚠️ **Important** : La curcumine seule est mal absorbée. Pour une efficacité optimale :
- Associer avec du **poivre noir** (pipérine) → +2000% d'absorption
- Consommer avec des **graisses saines**
- Privilégier les extraits titrés à 95% de curcuminoïdes

## Bienfaits scientifiquement démontrés

### 1. Puissant anti-inflammatoire
Des études montrent une efficacité comparable à l'ibuprofène pour réduire l'inflammation, sans les effets secondaires.

### 2. Protection cardiovasculaire
Améliore la fonction endothéliale et réduit le risque de maladies cardiaques.

### 3. Soutien cognitif
Peut traverser la barrière hémato-encéphalique et protéger contre le déclin cognitif.

### 4. Action antioxydante
Neutralise les radicaux libres et stimule les enzymes antioxydantes du corps.

## Dosage recommandé

**Curcumine standardisée** : 500-1000mg par jour avec pipérine
**Curcuma en poudre** : 1-3g par jour dans l'alimentation

## Précautions

Consultez un médecin si vous prenez des anticoagulants ou avant une chirurgie.
    `,
    category: "Phytothérapie",
    benefits: [
      "Anti-inflammatoire naturel puissant",
      "Protège le système cardiovasculaire",
      "Soutient la santé cognitive",
      "Antioxydant majeur"
    ],
    scientificReferences: [
      "Hewlings SJ, Kalman DS. (2017). Curcumin: A Review of Its Effects on Human Health. Foods.",
      "Chandran B, Goel A. (2012). A randomized, pilot study to assess the efficacy of curcumin in patients with active rheumatoid arthritis. Phytotherapy Research.",
      "Shoba G, et al. (1998). Influence of piperine on the pharmacokinetics of curcumin. Planta Medica."
    ],
    affiliateLink: "https://example.com/curcuma",
    affiliateButtonText: "Découvrir le curcuma recommandé",
    image: "🟡",
    publishedAt: "2025-09-28",
    readTime: "6 min"
  },
  {
    id: "3",
    title: "Baies de Goji : Antioxydants et longévité",
    slug: "baies-goji-antioxydants-longevite",
    excerpt: "Les baies de Goji, utilisées depuis des millénaires en Asie, sont l'un des fruits les plus riches en antioxydants au monde.",
    content: `
## Les baies de Goji : fruit de la longévité

Les baies de Goji (Lycium barbarum) sont consommées depuis plus de 2000 ans en médecine traditionnelle chinoise, réputées pour favoriser la longévité et la vitalité.

## Profil nutritionnel exceptionnel

Ces petites baies rouges contiennent :
- **Vitamines** : A, C, E, B1, B2, B6
- **Minéraux** : zinc, fer, cuivre, sélénium
- **18 acides aminés** dont 8 essentiels
- **Polysaccharides uniques** (LBP - Lycium barbarum polysaccharides)

## Indice ORAC record

Avec un score ORAC de 25 300, les baies de Goji sont parmi les fruits les plus antioxydants au monde.

## Bienfaits validés par la science

### 1. Protection oculaire
Riches en zéaxanthine et lutéine, elles protègent la rétine et peuvent prévenir la dégénérescence maculaire.

### 2. Renforcement immunitaire
Les polysaccharides LBP stimulent les cellules immunitaires et augmentent la production d'anticorps.

### 3. Amélioration du bien-être
Études cliniques montrant une amélioration significative de l'énergie, du sommeil et de la concentration.

### 4. Protection hépatique
Effets protecteurs sur le foie démontré dans plusieurs études.

## Comment consommer les baies de Goji ?

**Dose quotidienne** : 10-30g (environ 1-3 cuillères à soupe)
- En snack nature
- Dans les smoothies
- Dans les céréales du matin
- En infusion

## Qualité et provenance

⚠️ Privilégiez les baies bio certifiées, cultivées en altitude, sans pesticides.
    `,
    category: "Superfruits",
    benefits: [
      "Antioxydants puissants (ORAC élevé)",
      "Protège la santé oculaire",
      "Renforce le système immunitaire",
      "Améliore l'énergie et la vitalité"
    ],
    scientificReferences: [
      "Amagase H, Farnsworth NR. (2011). A review of botanical characteristics, phytochemistry, clinical relevance in efficacy and safety of Lycium barbarum fruit. Food Research International.",
      "Cheng J, et al. (2015). The effects of Lycium barbarum on eye diseases. Evidence-Based Complementary and Alternative Medicine.",
      "Amagase H, et al. (2009). Immunomodulatory effects of a standardized Lycium barbarum fruit juice. Journal of Medicinal Food."
    ],
    affiliateLink: "https://example.com/goji",
    affiliateButtonText: "Acheter des baies de Goji bio",
    image: "🔴",
    publishedAt: "2025-09-25",
    readTime: "5 min"
  }
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find(article => article.slug === slug);
}

export function getAllSlugs(): string[] {
  return articles.map(article => article.slug);
}
