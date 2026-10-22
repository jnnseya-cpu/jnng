import type { Article } from "@/types/content";

/**
 * Insights articles — the SEO content layer.
 *
 * AUTOPILOT RAIL: this file is the drop-zone for AI-generated content.
 * Add one Article object (e.g. produced by MarketWar OS or any agent
 * pipeline) and the site automatically generates the article page in both
 * languages, auto-links every platform mention to its profile, adds the URL
 * to sitemap.xml and the RSS feed, and renders Article structured data.
 * Nothing else to wire.
 *
 * Editorial rules: no invented statistics; platform names written exactly
 * as in platforms.ts so the auto-linker matches them.
 */
export const articles: Article[] = [
  {
    slug: "bitripay-payment-rail",
    date: "2026-10-22",
    category: { en: "Payments", fr: "Paiements" },
    title: {
      en: "BitriPay: one compliance-first rail for mobile money and diaspora",
      fr: "BitriPay : un rail conformité d'abord pour le mobile money",
    },
    excerpt: {
      en: "Most wallets bolt on compliance after the first regulatory letter. BitriPay was built to central-bank standard from day one — and every venture settles on it.",
      fr: "La plupart des portefeuilles ajoutent la conformité après coup. BitriPay a été bâti au standard banque centrale dès le premier jour — et chaque venture y règle.",
    },
    body: {
      en: [
        "Africa's diaspora corridors leak value at every hop. Opaque fees, slow settlement and a compliance burden few want to carry have left the market to informal channels and legacy remitters charging rent on inertia. The money moves, eventually — but a share of it evaporates in the gaps between banks, agents and borders.",
        "BitriPay closes those gaps with a single idea executed properly: a compliance-first rail, purpose-built for DRC mobile money and the London–Kinshasa corridor, with a double-entry ledger at its core. That is the unique selling point and it is deceptively hard to copy. Anyone can ship a wallet interface in a weekend. Almost nobody does the regulatory and ledger work first, because it is slow, unglamorous and expensive — which is exactly why it is a moat. A rail engineered to central-bank standard from day one does not have to be torn up after the first letter from a regulator.",
        "The second selling point is the network effect. BitriPay is the circulatory system of the whole group: every venture that touches money settles through it. 3JN Travel bookings, Tunakula CD orders, TicketRoyality gate sales, VIBR creator payouts, RakaPay transport revenue and AlphaAfrican Wealth allocations all ride the same infrastructure. Each launch compounds transaction volume on a rail the group owns outright, while competitors integrate someone else's rail and pay rent on it forever.",
        "It also connects the methods people actually use — banks, mobile money, cards and digital wallets across Africa and the diaspora — rather than forcing a card-first model onto a mobile-money market. And it pairs naturally with KODA, which verifies an individual mobile money payment in seconds, so a merchant gets both confirmation at the counter and settlement on the rail.",
        "For a buyer, the benefit is simple: provenance is not a feature, it is the licence to operate. A payment you cannot reconcile is a liability; a payment on a double-entry ledger built for your regulator is an asset. BitriPay sells the thing that is hardest to retrofit and most costly to get wrong.",
      ],
      fr: [
        "Les corridors de la diaspora africaine perdent de la valeur à chaque étape. Frais opaques, règlements lents et un fardeau de conformité que peu veulent porter ont laissé le marché aux canaux informels et aux transféreurs historiques qui font payer un loyer sur l'inertie. L'argent circule, finalement — mais une part s'évapore dans les interstices entre banques, agents et frontières.",
        "BitriPay comble ces interstices avec une seule idée bien exécutée : un rail conformité d'abord, conçu pour le mobile money de la RDC et le corridor Londres–Kinshasa, avec un grand livre en partie double au cœur. C'est l'argument unique et il est trompeusement difficile à copier. N'importe qui peut livrer une interface de portefeuille en un week-end. Presque personne ne fait d'abord le travail réglementaire et comptable, parce qu'il est lent, peu spectaculaire et coûteux — ce qui en fait précisément une barrière. Un rail bâti au standard banque centrale dès le premier jour n'a pas à être démoli après la première lettre du régulateur.",
        "Le deuxième argument est l'effet de réseau. BitriPay est le système circulatoire de tout le groupe : chaque venture qui touche l'argent y règle. Réservations 3JN Travel, commandes Tunakula CD, entrées TicketRoyality, paiements créateurs VIBR, revenus de transport RakaPay et allocations AlphaAfrican Wealth roulent tous sur la même infrastructure. Chaque lancement fait croître le volume sur un rail que le groupe possède en propre, tandis que les concurrents intègrent le rail d'un autre et lui paient un loyer pour toujours.",
        "Il connecte aussi les moyens que les gens utilisent réellement — banques, mobile money, cartes et portefeuilles numériques à travers l'Afrique et la diaspora — plutôt que d'imposer un modèle carte d'abord à un marché mobile money. Et il se marie naturellement avec KODA, qui vérifie un paiement mobile money individuel en secondes : le commerçant obtient à la fois la confirmation au comptoir et le règlement sur le rail.",
        "Pour un acheteur, le bénéfice est simple : la provenance n'est pas une fonctionnalité, c'est la licence d'exploitation. Un paiement que vous ne pouvez pas réconcilier est un passif ; un paiement sur un grand livre en partie double conçu pour votre régulateur est un actif. BitriPay vend ce qui est le plus difficile à rattraper après coup et le plus coûteux à rater.",
      ],
    },
    keywords: [
      "mobile money payment infrastructure", "DRC payments", "diaspora remittance", "London Kinshasa corridor",
      "compliance-first fintech Africa", "double-entry ledger", "BitriPay", "African payment rail",
    ],
    relatedPlatformSlugs: ["bitripay", "koda", "3jn-travel"],
    author: "group",
    faq: [
      {
        q: { en: "What makes BitriPay different from a remittance app?", fr: "Qu'est-ce qui distingue BitriPay d'une application de transfert ?" },
        a: {
          en: "BitriPay is a compliance-first payment rail, not a wallet skin. It is built around a double-entry ledger and engineered to central-bank standard from day one, for DRC mobile money and the London–Kinshasa corridor. Most apps add compliance after their first regulatory letter; BitriPay started there, which is the part competitors cannot copy in a weekend.",
          fr: "BitriPay est un rail de paiement conformité d'abord, pas une surcouche de portefeuille. Il est bâti autour d'un grand livre en partie double et conçu au standard banque centrale dès le premier jour, pour le mobile money de la RDC et le corridor Londres–Kinshasa. La plupart des applications ajoutent la conformité après leur première lettre du régulateur ; BitriPay a commencé par là, et c'est ce que les concurrents ne peuvent pas copier en un week-end.",
        },
      },
      {
        q: { en: "Which payment methods does BitriPay connect?", fr: "Quels moyens de paiement BitriPay connecte-t-il ?" },
        a: {
          en: "Banks, mobile money, cards and digital wallets across Africa and the diaspora. It is designed for a mobile-money-first market rather than forcing a card-first model onto it, and it pairs with KODA for instant verification of individual mobile money payments.",
          fr: "Banques, mobile money, cartes et portefeuilles numériques à travers l'Afrique et la diaspora. Il est conçu pour un marché mobile money d'abord plutôt que de lui imposer un modèle carte d'abord, et il s'associe à KODA pour la vérification instantanée des paiements mobile money individuels.",
        },
      },
      {
        q: { en: "Why does every Groupe Nseya venture settle on BitriPay?", fr: "Pourquoi chaque venture du Groupe Nseya règle-t-elle sur BitriPay ?" },
        a: {
          en: "Because a rail the group owns compounds value with every launch. 3JN Travel, Tunakula CD, TicketRoyality, VIBR, RakaPay and AlphaAfrican Wealth all settle on the same infrastructure, so transaction volume accrues to an asset the group controls rather than to a third party charging rent.",
          fr: "Parce qu'un rail que le groupe possède fait croître la valeur à chaque lancement. 3JN Travel, Tunakula CD, TicketRoyality, VIBR, RakaPay et AlphaAfrican Wealth règlent tous sur la même infrastructure : le volume de transactions s'accumule sur un actif que le groupe contrôle plutôt que chez un tiers qui facture un loyer.",
        },
      },
    ],
  },
  {
    slug: "acu-usage-based-billing",
    date: "2026-10-21",
    category: { en: "Pricing", fr: "Tarification" },
    title: {
      en: "ACU billing: pay for the intelligence you use, not the seats",
      fr: "Facturation ACU : payez l'intelligence utilisée, pas les sièges",
    },
    excerpt: {
      en: "Seat licences punish you for growing your team. ACU billing charges for intelligence consumed, so cost tracks value — you land small and expand automatically.",
      fr: "Les licences par siège punissent la croissance des équipes. La facturation ACU facture l'intelligence consommée : le coût suit la valeur, pas les sièges.",
    },
    body: {
      en: [
        "The per-seat licence is the default pricing model of modern software, and it is quietly misaligned with everyone it touches. You pay for a head whether or not that person logs in. Growing your team raises your bill before it raises your output. Finance negotiates seat counts instead of outcomes, and half the licences become shelfware. The model made sense when software was a tool a person opened; it makes no sense when software is an agent that does work.",
        "ACU billing is the group's answer, and the unique selling point is a single sentence: revenue scales with intelligence consumed, not seats occupied. You are billed for the work the system actually does — the analyses run, the documents drafted, the decisions supported — so cost tracks value instead of headcount. You land small on a real problem and expand automatically as the system earns more of your work, with no renegotiation and no shelfware.",
        "It is not a pricing experiment bolted onto one product. Every AI-native platform in the portfolio inherits the same meter. VERYX, StudYear, MarketWar OS, LegAI, JESSIE-OS and TradeNerve AI never had to invent a pricing model; they were born on one. That consistency matters to a buyer running several of them: one mental model, one way to forecast spend, one way to see exactly what intelligence is costing across the stack.",
        "For the vendor it aligns incentives in the only direction that is honest: we make more when the software does more useful work for you, not when your headcount grows. For the buyer it removes the oldest friction in enterprise software — paying in advance for capacity you hope to use. A pilot does not require a seat-count argument; it requires a problem worth solving, and the meter does the rest.",
        "Pricing, in this portfolio, is treated as infrastructure rather than an afterthought — the same way BitriPay treats settlement and VERYX treats the audit trail. Get the meter right once, and every venture inherits a commercial model that grows with the customer instead of fighting them.",
      ],
      fr: [
        "La licence par siège est le modèle de prix par défaut du logiciel moderne, et elle est discrètement désalignée avec tous ceux qu'elle touche. Vous payez pour une tête, que cette personne se connecte ou non. Agrandir l'équipe augmente la facture avant d'augmenter la production. Les finances négocient des nombres de sièges plutôt que des résultats, et la moitié des licences deviennent inutilisées. Le modèle avait du sens quand le logiciel était un outil qu'une personne ouvrait ; il n'en a plus quand le logiciel est un agent qui fait le travail.",
        "La facturation ACU est la réponse du groupe, et l'argument unique tient en une phrase : le revenu croît avec l'intelligence consommée, pas avec les sièges occupés. Vous êtes facturé pour le travail que le système effectue réellement — les analyses lancées, les documents rédigés, les décisions soutenues — de sorte que le coût suit la valeur et non les effectifs. Vous entrez petit sur un vrai problème et vous vous étendez automatiquement à mesure que le système gagne une plus grande part de votre travail, sans renégociation et sans licences dormantes.",
        "Ce n'est pas une expérience tarifaire greffée sur un seul produit. Chaque plateforme native IA du portefeuille hérite du même compteur. VERYX, StudYear, MarketWar OS, LegAI, JESSIE-OS et TradeNerve AI n'ont jamais eu à inventer un modèle de prix ; ils sont nés avec. Cette cohérence compte pour un acheteur qui en utilise plusieurs : un seul modèle mental, une seule façon de prévoir la dépense, une seule façon de voir exactement ce que l'intelligence coûte sur toute la pile.",
        "Pour le fournisseur, cela aligne les incitations dans la seule direction honnête : nous gagnons davantage quand le logiciel fait plus de travail utile pour vous, pas quand vos effectifs augmentent. Pour l'acheteur, cela supprime la plus vieille friction du logiciel d'entreprise — payer d'avance une capacité qu'on espère utiliser. Un pilote n'exige pas un argument sur le nombre de sièges ; il exige un problème qui vaut la peine d'être résolu, et le compteur fait le reste.",
        "La tarification, dans ce portefeuille, est traitée comme une infrastructure et non comme une réflexion après coup — de la même manière que BitriPay traite le règlement et que VERYX traite la piste d'audit. Réglez le compteur une fois, et chaque venture hérite d'un modèle commercial qui grandit avec le client au lieu de le combattre.",
      ],
    },
    keywords: [
      "usage-based pricing", "AI billing", "consumption pricing SaaS", "pay as you go AI",
      "seat licence alternative", "ACU billing", "AI pricing model", "land and expand",
    ],
    relatedPlatformSlugs: ["veryx", "marketwar", "studyear"],
    author: "group",
    faq: [
      {
        q: { en: "What is ACU billing?", fr: "Qu'est-ce que la facturation ACU ?" },
        a: {
          en: "ACU billing is a usage-based pricing model where you pay for the intelligence the software actually consumes — the work it does — rather than for a fixed number of user seats. Cost rises with value delivered, not with headcount, so you land small and expand automatically as the system takes on more of your work.",
          fr: "La facturation ACU est un modèle de tarification à l'usage où vous payez pour l'intelligence que le logiciel consomme réellement — le travail qu'il effectue — plutôt que pour un nombre fixe de sièges. Le coût augmente avec la valeur livrée, pas avec les effectifs : vous entrez petit et vous vous étendez automatiquement à mesure que le système prend en charge une plus grande part de votre travail.",
        },
      },
      {
        q: { en: "How is it different from per-seat SaaS pricing?", fr: "En quoi diffère-t-elle de la tarification SaaS par siège ?" },
        a: {
          en: "Per-seat pricing bills you for people whether or not they use the product, and penalises you for growing your team. ACU billing bills for work done, so there is no shelfware and no renegotiation to expand — the meter simply reflects the value the system is delivering.",
          fr: "La tarification par siège vous facture des personnes qu'elles utilisent le produit ou non, et vous pénalise quand votre équipe grandit. La facturation ACU facture le travail effectué : pas de licences dormantes ni de renégociation pour s'étendre — le compteur reflète simplement la valeur que le système délivre.",
        },
      },
      {
        q: { en: "Which products use ACU billing?", fr: "Quels produits utilisent la facturation ACU ?" },
        a: {
          en: "Every AI-native platform in the portfolio inherits the same meter — including VERYX, StudYear, MarketWar OS, LegAI, JESSIE-OS and TradeNerve AI — so a buyer running several of them forecasts and compares spend with one consistent model.",
          fr: "Chaque plateforme native IA du portefeuille hérite du même compteur — dont VERYX, StudYear, MarketWar OS, LegAI, JESSIE-OS et TradeNerve AI — de sorte qu'un acheteur qui en utilise plusieurs prévoit et compare la dépense avec un seul modèle cohérent.",
        },
      },
    ],
  },
  {
    slug: "whatsapp-native-commerce",
    date: "2026-10-20",
    category: { en: "Commerce", fr: "Commerce" },
    title: {
      en: "Sell inside WhatsApp: commerce with no app and no card",
      fr: "Vendre dans WhatsApp : le commerce sans application ni carte",
    },
    excerpt: {
      en: "Asking a customer to download an app is the most expensive sentence in commerce. NZELA-OS puts ordering, dispatch and settlement inside the chat they already use.",
      fr: "Demander à un client de télécharger une application est la phrase la plus chère du commerce. NZELA-OS met commande, dispatch et règlement dans le chat déjà utilisé.",
    },
    body: {
      en: [
        "“Download our app” is the most expensive sentence in commerce. Every word of it costs a share of the customers who were ready to buy: the install, the sign-up, the data it burns, the card it demands. In markets built on WhatsApp, mobile money and tight data budgets, that sentence does not merely underperform — it stops the sale before it starts.",
        "NZELA-OS deletes the sentence. It runs the entire commerce experience — ordering, upsell, dispatch, vendor management and settlement — inside WhatsApp, the conversation the customer is already in every day. There is nothing to download, no account to create, no card to enter. The unique selling point is that the storefront lives where the customer already lives, and the AI agents behind the thread do the work a shop floor and a call centre used to do.",
        "This is not a chatbot bolted onto a catalogue. NZELA-OS is engineered around WhatsApp message economics as a first-class constraint, building on everything Tunakula CD proved about food commerce in Kinshasa. Payment is handled the way the market actually pays: mobile money, verified in seconds by KODA and settled on the BitriPay rail. The customer confirms an order in a chat and the money moves on infrastructure the group owns end to end.",
        "The moat is the part competitors discover too late. A business that launches on app-store distribution and card checkout cannot retrofit conversation-native ordering without rebuilding; and a business that ignores per-conversation pricing finds its unit economics broken after launch, not before. NZELA-OS treated that pricing as an engineering input from the start, which is why it can run at the volumes a city actually generates.",
        "For a vendor the pitch is blunt: every step you remove between wanting and buying is revenue you keep. Meeting customers inside WhatsApp removes the biggest step of all. The same conversational pattern extends across the portfolio wherever a download is a barrier — the agent is the storefront, not a feature bolted beside it.",
      ],
      fr: [
        "« Téléchargez notre application » est la phrase la plus chère du commerce. Chacun de ses mots coûte une part des clients qui étaient prêts à acheter : l'installation, l'inscription, la data qu'elle brûle, la carte qu'elle exige. Dans les marchés bâtis sur WhatsApp, le mobile money et des budgets data serrés, cette phrase ne sous-performe pas simplement — elle arrête la vente avant qu'elle ne commence.",
        "NZELA-OS supprime la phrase. Il fait tourner toute l'expérience de commerce — commande, vente additionnelle, dispatch, gestion des vendeurs et règlement — à l'intérieur de WhatsApp, la conversation où le client se trouve déjà chaque jour. Rien à télécharger, aucun compte à créer, aucune carte à saisir. L'argument unique, c'est que la vitrine vit là où le client vit déjà, et les agents IA derrière le fil font le travail qu'assuraient autrefois une surface de vente et un centre d'appels.",
        "Ce n'est pas un chatbot greffé sur un catalogue. NZELA-OS est conçu autour de l'économie des messages WhatsApp comme contrainte de premier ordre, en s'appuyant sur tout ce que Tunakula CD a prouvé du commerce alimentaire à Kinshasa. Le paiement est géré comme le marché paie réellement : mobile money, vérifié en secondes par KODA et réglé sur le rail BitriPay. Le client confirme une commande dans un chat et l'argent circule sur une infrastructure que le groupe possède de bout en bout.",
        "La barrière, c'est la partie que les concurrents découvrent trop tard. Une entreprise qui se lance sur la distribution par app store et le paiement par carte ne peut pas se doter après coup de la commande native en conversation sans tout reconstruire ; et une entreprise qui ignore la tarification par conversation voit son économie unitaire cassée après le lancement, pas avant. NZELA-OS a traité cette tarification comme une donnée d'ingénierie dès le départ, et c'est pourquoi il peut tourner aux volumes qu'une ville génère réellement.",
        "Pour un vendeur, l'argument est brut : chaque étape que vous retirez entre vouloir et acheter est du revenu que vous gardez. Rejoindre les clients dans WhatsApp retire la plus grande étape de toutes. Le même schéma conversationnel s'étend à travers le portefeuille partout où un téléchargement est une barrière — l'agent est la vitrine, pas une option posée à côté.",
      ],
    },
    keywords: [
      "WhatsApp commerce", "conversational commerce Africa", "no-app ordering", "WhatsApp ordering system",
      "mobile money checkout", "chat commerce", "WhatsApp business", "NZELA-OS",
    ],
    relatedPlatformSlugs: ["nzela-os", "tunakula-cd", "koda"],
    author: "group",
    faq: [
      {
        q: { en: "Do customers need to download an app to order?", fr: "Les clients doivent-ils télécharger une application pour commander ?" },
        a: {
          en: "No. NZELA-OS runs ordering, dispatch and settlement entirely inside WhatsApp — the conversation customers already use every day. There is no app to install, no account to create and no card required, which removes the single biggest drop-off point in commerce.",
          fr: "Non. NZELA-OS fait tourner commande, dispatch et règlement entièrement dans WhatsApp — la conversation que les clients utilisent déjà chaque jour. Aucune application à installer, aucun compte à créer et aucune carte requise, ce qui supprime le plus grand point d'abandon du commerce.",
        },
      },
      {
        q: { en: "How are payments handled without a card?", fr: "Comment les paiements sont-ils gérés sans carte ?" },
        a: {
          en: "The way the market actually pays: mobile money. A payment is verified in seconds by KODA and settled on the BitriPay rail, so the merchant gets confirmation in the chat and settlement on infrastructure the group owns end to end.",
          fr: "Comme le marché paie réellement : le mobile money. Un paiement est vérifié en secondes par KODA et réglé sur le rail BitriPay, de sorte que le commerçant obtient la confirmation dans le chat et le règlement sur une infrastructure que le groupe possède de bout en bout.",
        },
      },
      {
        q: { en: "Why is WhatsApp-native commerce cheaper to run than an app?", fr: "Pourquoi le commerce natif WhatsApp coûte-t-il moins cher qu'une application ?" },
        a: {
          en: "Because it removes install and sign-up friction and because NZELA-OS engineers WhatsApp message economics in from the start. Competitors who ignore per-conversation pricing find their unit economics broken only after launch; NZELA-OS treated it as a design input, building on what Tunakula CD proved in Kinshasa.",
          fr: "Parce qu'il supprime la friction d'installation et d'inscription et parce que NZELA-OS intègre l'économie des messages WhatsApp dès le départ. Les concurrents qui ignorent la tarification par conversation voient leur économie unitaire cassée seulement après le lancement ; NZELA-OS en a fait une donnée de conception, en s'appuyant sur ce que Tunakula CD a prouvé à Kinshasa.",
        },
      },
    ],
  },
  {
    slug: "voice-first-african-languages",
    date: "2026-10-19",
    category: { en: "AI", fr: "IA" },
    title: {
      en: "Voice-first AI in five African languages, no literacy needed",
      fr: "Une IA vocale en cinq langues africaines, sans savoir lire",
    },
    excerpt: {
      en: "Every national digital service assumes you can read and type in a colonial language. Congo Voice AI answers by voice in five languages — speak, and it responds.",
      fr: "Chaque service numérique suppose qu'on sait lire et taper dans une langue coloniale. Congo Voice AI répond à la voix en cinq langues — parlez, et il répond.",
    },
    body: {
      en: [
        "Almost every national digital service is built for a citizen who can read, type and operate an interface in a colonial language. That single assumption quietly excludes a very large share of the population from the three services that most change a life: health information, agricultural guidance and education. The technology works perfectly — for the people who were never the problem.",
        "Congo Voice AI removes the assumption instead of working around it. It is a voice-first national AI infrastructure that answers in the citizen's own language — French, Lingala, Swahili, Kikongo and Tshiluba — with no text, no app and no literacy prerequisite. You speak, and the service responds. The unique selling point is not a feature list; it is reach. A voice interface in someone's first language is accessible to people no screen-and-keyboard product can serve at all.",
        "The moat sits underneath, where it is hardest to see and hardest to copy. Dialect coverage, code-switching between languages mid-sentence, and low-resource speech modelling for Congolese languages are not things a global vendor can arrive and replicate; that work has to be built from inside the country, with the data and the speakers that only exist there. It is slow to build and, once built, very difficult to catch.",
        "Because the interface is voice, the same approach extends across the portfolio wherever literacy or a screen is the barrier. StudYear can tutor and assess a learner who cannot yet read fluently; HEALTH360 RDC can carry health guidance to a patient who would never open an app. The voice layer is infrastructure other services stand on, not a standalone novelty.",
        "For a government or an institution the pitch is plain: a service that half your citizens cannot use is not a digital service, it is a digital barrier. Serving people in their own language, by voice, is treated here as core infrastructure rather than a translation added at the end — which is why a formal French-language proposal with a twelve-month full-language deployment commitment has been put in front of the relevant national bodies.",
      ],
      fr: [
        "Presque chaque service numérique national est bâti pour un citoyen capable de lire, taper et manier une interface dans une langue coloniale. Cette seule hypothèse exclut discrètement une très grande part de la population des trois services qui changent le plus une vie : l'information de santé, le conseil agricole et l'éducation. La technologie fonctionne parfaitement — pour les gens qui n'ont jamais été le problème.",
        "Congo Voice AI supprime l'hypothèse au lieu de la contourner. C'est une infrastructure nationale d'IA vocale qui répond dans la langue du citoyen — français, lingala, swahili, kikongo et tshiluba — sans texte, sans application et sans prérequis de lecture. Vous parlez, et le service répond. L'argument unique n'est pas une liste de fonctionnalités ; c'est la portée. Une interface vocale dans la langue maternelle de quelqu'un est accessible à des personnes qu'aucun produit à écran et clavier ne peut servir du tout.",
        "La barrière se trouve en dessous, là où elle est la plus difficile à voir et à copier. La couverture des dialectes, l'alternance de langues en milieu de phrase et la modélisation vocale pour les langues congolaises à faibles ressources ne sont pas des choses qu'un fournisseur mondial peut répliquer en arrivant ; ce travail doit être construit de l'intérieur du pays, avec les données et les locuteurs qui n'existent que là. Il est lent à bâtir et, une fois bâti, très difficile à rattraper.",
        "Parce que l'interface est vocale, la même approche s'étend à travers le portefeuille partout où la lecture ou un écran est la barrière. StudYear peut enseigner et évaluer un apprenant qui ne lit pas encore couramment ; HEALTH360 RDC peut porter un conseil de santé à un patient qui n'ouvrirait jamais une application. La couche vocale est une infrastructure sur laquelle d'autres services s'appuient, pas une nouveauté isolée.",
        "Pour un gouvernement ou une institution, l'argument est net : un service que la moitié de vos citoyens ne peuvent pas utiliser n'est pas un service numérique, c'est une barrière numérique. Servir les gens dans leur propre langue, à la voix, est traité ici comme une infrastructure de base et non comme une traduction ajoutée à la fin — c'est pourquoi une proposition formelle en français, avec un engagement de déploiement complet des langues sur douze mois, a été présentée aux organismes nationaux concernés.",
      ],
    },
    keywords: [
      "voice AI Africa", "Lingala Swahili voice assistant", "low-resource speech", "multilingual voice AI",
      "no-literacy digital services", "Congolese languages AI", "voice-first government services", "Congo Voice AI",
    ],
    relatedPlatformSlugs: ["congo-voice-ai", "studyear", "health360-rdc"],
    author: "group",
    faq: [
      {
        q: { en: "Which languages does Congo Voice AI support?", fr: "Quelles langues Congo Voice AI prend-il en charge ?" },
        a: {
          en: "French, Lingala, Swahili, Kikongo and Tshiluba — delivered by voice, so a citizen can reach health, agriculture, education and public services in their own language without reading or typing.",
          fr: "Le français, le lingala, le swahili, le kikongo et le tshiluba — livrés à la voix, de sorte qu'un citoyen peut atteindre la santé, l'agriculture, l'éducation et les services publics dans sa propre langue sans lire ni taper.",
        },
      },
      {
        q: { en: "Does the user need an app or to be able to read?", fr: "L'utilisateur a-t-il besoin d'une application ou de savoir lire ?" },
        a: {
          en: "No to both. Congo Voice AI is voice-first with no text, no app and no literacy prerequisite. The citizen speaks and the service responds, which makes it reachable by people no screen-and-keyboard product can serve.",
          fr: "Non aux deux. Congo Voice AI est vocal d'abord, sans texte, sans application et sans prérequis de lecture. Le citoyen parle et le service répond, ce qui le rend accessible à des personnes qu'aucun produit à écran et clavier ne peut servir.",
        },
      },
      {
        q: { en: "Why can't a global vendor just copy it?", fr: "Pourquoi un fournisseur mondial ne peut-il pas simplement le copier ?" },
        a: {
          en: "Because the hard part is underneath: dialect coverage, mid-sentence code-switching and low-resource speech modelling for Congolese languages. That has to be built from inside the country with local data and speakers, so it cannot be dropped in from outside.",
          fr: "Parce que la partie difficile est en dessous : couverture des dialectes, alternance de langues en milieu de phrase et modélisation vocale pour les langues congolaises à faibles ressources. Cela doit être construit de l'intérieur du pays avec des données et des locuteurs locaux, et ne peut donc pas être importé de l'extérieur.",
        },
      },
    ],
  },
  {
    slug: "television-distribution-engine",
    date: "2026-10-18",
    category: { en: "Distribution", fr: "Distribution" },
    title: {
      en: "Customer acquisition on national TV, with editorial integrity",
      fr: "Acquisition clients à la TV nationale, avec intégrité éditoriale",
    },
    excerpt: {
      en: "Paid ads rent attention; a credible show earns it. Nseya X-Execute turns a national TV programme into the portfolio's most trusted acquisition channel.",
      fr: "La pub paie l'attention ; une émission crédible la gagne. Nseya X-Execute fait d'un programme TV national le canal d'acquisition le plus crédible du portefeuille.",
    },
    body: {
      en: [
        "Paid acquisition rents attention by the impression, and the rent goes up every year. You buy a click, the click forgets you, and trust never came with the transaction. For a portfolio launching platform after platform, renting attention one campaign at a time is a tax that compounds in the wrong direction.",
        "Nseya X-Execute is the alternative: a televised, AI-powered entrepreneurship platform where contestants build real ventures on real infrastructure, live, in front of a national audience. It is three things at once — a media property, a talent pipeline and a distribution channel for the entire portfolio. The unique selling point is the kind of attention it produces. A credible programme does not rent attention; it earns it, and earned attention carries trust that a banner never will.",
        "That credibility is engineered, not hoped for. Seven editorial red lines protect the programme from sponsor and external influence, and they are treated as the asset rather than as decoration — because a competition that can be bought is worth nothing to its audience, its winners or its sponsors. Protecting the integrity is what makes the reach valuable in the first place.",
        "The result is a flywheel the portfolio owns. A national audience watches founders succeed on the group's own infrastructure, and that audience becomes the warmest possible introduction for the platforms underneath — KODA, BitriPay, VERYX, 3JN Travel, StudYear and MarketWar OS reach people already primed to trust them. Sponsors get authenticated national reach; contestants get infrastructure; the group gets the most credible brand-authority engine in the market.",
        "For anyone weighing distribution, the lesson is the one incumbents learn last: you can rent attention forever, or you can own the channel that earns it. X-Execute is the group choosing to own it.",
      ],
      fr: [
        "L'acquisition payante loue l'attention à l'impression, et le loyer augmente chaque année. Vous achetez un clic, le clic vous oublie, et la confiance n'est jamais venue avec la transaction. Pour un portefeuille qui lance plateforme après plateforme, louer l'attention une campagne à la fois est une taxe qui s'accumule dans le mauvais sens.",
        "Nseya X-Execute est l'alternative : une plateforme d'entrepreneuriat télévisée propulsée par l'IA où les candidats construisent de vraies ventures sur une vraie infrastructure, en direct, devant un public national. C'est trois choses à la fois — une propriété média, un vivier de talents et un canal de distribution pour tout le portefeuille. L'argument unique, c'est le type d'attention qu'elle produit. Une émission crédible ne loue pas l'attention ; elle la gagne, et l'attention gagnée porte une confiance qu'une bannière ne portera jamais.",
        "Cette crédibilité est construite, pas espérée. Sept lignes rouges éditoriales protègent le programme de l'influence des sponsors et de l'extérieur, et elles sont traitées comme l'actif plutôt que comme une décoration — car une compétition qui peut s'acheter ne vaut rien pour son public, ses gagnants ou ses sponsors. Protéger l'intégrité est ce qui rend la portée précieuse en premier lieu.",
        "Le résultat est un cercle vertueux que le portefeuille possède. Un public national regarde des fondateurs réussir sur l'infrastructure du groupe, et ce public devient l'introduction la plus chaleureuse possible pour les plateformes en dessous — KODA, BitriPay, VERYX, 3JN Travel, StudYear et MarketWar OS atteignent des gens déjà prêts à leur faire confiance. Les sponsors obtiennent une audience nationale authentifiée ; les candidats obtiennent l'infrastructure ; le groupe obtient le moteur d'autorité de marque le plus crédible du marché.",
        "Pour quiconque pèse la distribution, la leçon est celle que les acteurs en place apprennent en dernier : vous pouvez louer l'attention pour toujours, ou vous pouvez posséder le canal qui la gagne. X-Execute, c'est le groupe qui choisit de le posséder.",
      ],
    },
    keywords: [
      "TV customer acquisition", "media distribution strategy", "brand authority marketing", "earned media vs paid ads",
      "entrepreneurship TV show", "owned distribution channel", "Nseya X-Execute", "customer acquisition Africa",
    ],
    relatedPlatformSlugs: ["nseya-x-execute", "veryx", "koda"],
    author: "group",
    faq: [
      {
        q: { en: "What is Nseya X-Execute?", fr: "Qu'est-ce que Nseya X-Execute ?" },
        a: {
          en: "A televised, AI-powered entrepreneurship platform where contestants build real ventures on real infrastructure in front of a national audience. It works simultaneously as a media property, a talent pipeline and a distribution channel for the whole portfolio.",
          fr: "Une plateforme d'entrepreneuriat télévisée propulsée par l'IA où les candidats construisent de vraies ventures sur une vraie infrastructure devant un public national. Elle fonctionne à la fois comme propriété média, vivier de talents et canal de distribution pour tout le portefeuille.",
        },
      },
      {
        q: { en: "Why is a TV show better than paid ads for acquisition?", fr: "Pourquoi une émission TV vaut-elle mieux que la pub pour l'acquisition ?" },
        a: {
          en: "Paid ads rent attention by the impression and carry no trust; a credible programme earns attention and the trust that comes with it. That earned trust is the warmest possible introduction for platforms like KODA, BitriPay and VERYX, and the group owns the channel instead of renting it.",
          fr: "La pub loue l'attention à l'impression et ne porte aucune confiance ; une émission crédible gagne l'attention et la confiance qui l'accompagne. Cette confiance gagnée est l'introduction la plus chaleureuse possible pour des plateformes comme KODA, BitriPay et VERYX, et le groupe possède le canal au lieu de le louer.",
        },
      },
      {
        q: { en: "What protects the show's credibility?", fr: "Qu'est-ce qui protège la crédibilité de l'émission ?" },
        a: {
          en: "Seven editorial red lines protect the programme from sponsor and external influence. They are treated as the core asset, because a competition that can be bought is worth nothing to its audience, its winners or its sponsors.",
          fr: "Sept lignes rouges éditoriales protègent le programme de l'influence des sponsors et de l'extérieur. Elles sont traitées comme l'actif central, car une compétition qui peut s'acheter ne vaut rien pour son public, ses gagnants ou ses sponsors.",
        },
      },
    ],
  },
  {
    slug: "venture-factory-weeks-not-quarters",
    date: "2026-10-17",
    category: { en: "Strategy", fr: "Stratégie" },
    title: {
      en: "The factory: a production-ready venture in weeks, not quarters",
      fr: "L'usine : une venture prête en semaines, pas en trimestres",
    },
    excerpt: {
      en: "A studio starts companies; a factory ships them. A shared blueprint, agent registry and event-sourced backbone make the next venture's marginal cost near zero.",
      fr: "Un studio crée des entreprises ; une usine les livre. Un plan partagé, un registre d'agents et une ossature event-sourced rendent le coût marginal quasi nul.",
    },
    body: {
      en: [
        "A holding company owns assets. A venture studio starts companies. Groupe Nseya does something structurally different: it runs a factory whose output is production-ready platforms. The distinction is not branding — it is where the economics come from, and it is the reason the portfolio can move at a speed that looks implausible from the outside.",
        "The unique selling point is the marginal cost of the next venture. A new platform reaches production specification in weeks rather than quarters, because the hard, generic parts already exist and are shared: a master specification framework, a registry of reusable AI agents, and an event-sourced backbone that records everything the system does. A new venture inherits the blueprint instead of rediscovering it, so the team spends its time on what is genuinely new about the product and almost none on what every product needs.",
        "That is why the portfolio can credibly hold ventures as different as Scan & Go RDC, Movie Empire OS, TradeNerve AI and Niche Finder without being a scatter of unrelated bets. They look different on the surface and share a spine underneath. The marginal cost of the next blueprint is close to zero, so breadth stops being a dilution of focus and becomes a compounding return on the same core investment.",
        "The factory does not work alone. It sits on the same shared components every venture rides: the BitriPay payment rail carries the money, the ACU meter carries the pricing, and VERYX-style event sourcing carries the audit trail. Build those once, correctly, and each launch compounds on infrastructure the group already owns rather than paying to rebuild it.",
        "For an investor or a partner the implication is the honest one: this is not ambition dressed up as strategy, it is arithmetic. Speed and reuse are the moat. An incumbent that rebuilds from scratch for every new product cannot match the cost curve of a group whose next venture is mostly already built.",
      ],
      fr: [
        "Une holding possède des actifs. Un studio de ventures crée des entreprises. Le Groupe Nseya fait quelque chose de structurellement différent : il exploite une usine dont la production est constituée de plateformes prêtes pour la production. La distinction n'est pas une question d'image — c'est d'où vient l'économie, et c'est la raison pour laquelle le portefeuille peut avancer à une vitesse qui paraît invraisemblable de l'extérieur.",
        "L'argument unique, c'est le coût marginal de la venture suivante. Une nouvelle plateforme atteint la spécification de production en semaines plutôt qu'en trimestres, parce que les parties difficiles et génériques existent déjà et sont partagées : un cadre de spécification maître, un registre d'agents IA réutilisables, et une ossature event-sourced qui enregistre tout ce que le système fait. Une nouvelle venture hérite du plan au lieu de le redécouvrir, de sorte que l'équipe passe son temps sur ce qui est réellement nouveau dans le produit et presque rien sur ce dont chaque produit a besoin.",
        "C'est pourquoi le portefeuille peut crédiblement porter des ventures aussi différentes que Scan & Go RDC, Movie Empire OS, TradeNerve AI et Niche Finder sans être une dispersion de paris sans lien. Elles paraissent différentes en surface et partagent une colonne vertébrale en dessous. Le coût marginal du plan suivant est proche de zéro, de sorte que l'étendue cesse d'être une dilution de la concentration et devient un rendement cumulé sur le même investissement de base.",
        "L'usine ne fonctionne pas seule. Elle repose sur les mêmes composants partagés sur lesquels roule chaque venture : le rail de paiement BitriPay porte l'argent, le compteur ACU porte la tarification, et l'event sourcing à la VERYX porte la piste d'audit. Construisez-les une fois, correctement, et chaque lancement se cumule sur une infrastructure que le groupe possède déjà au lieu de payer pour la reconstruire.",
        "Pour un investisseur ou un partenaire, l'implication est l'honnête : ce n'est pas de l'ambition déguisée en stratégie, c'est de l'arithmétique. La vitesse et la réutilisation sont la barrière. Un acteur en place qui reconstruit de zéro pour chaque nouveau produit ne peut pas égaler la courbe de coûts d'un groupe dont la venture suivante est déjà en grande partie construite.",
      ],
    },
    keywords: [
      "venture studio vs venture factory", "platform reuse", "shared architecture", "event sourcing",
      "rapid product development", "startup portfolio strategy", "venture factory", "Groupe Nseya",
    ],
    relatedPlatformSlugs: ["veryx", "bitripay", "niche-finder"],
    author: "group",
    faq: [
      {
        q: { en: "How can new ventures reach production so quickly?", fr: "Comment les nouvelles ventures atteignent-elles la production si vite ?" },
        a: {
          en: "Because the generic, hard parts are already built and shared: a master specification framework, a registry of reusable AI agents and an event-sourced backbone. A new venture inherits the blueprint rather than rediscovering it, so it reaches production specification in weeks instead of quarters.",
          fr: "Parce que les parties génériques et difficiles sont déjà construites et partagées : un cadre de spécification maître, un registre d'agents IA réutilisables et une ossature event-sourced. Une nouvelle venture hérite du plan au lieu de le redécouvrir, et atteint donc la spécification de production en semaines plutôt qu'en trimestres.",
        },
      },
      {
        q: { en: "What do all the ventures share?", fr: "Que partagent toutes les ventures ?" },
        a: {
          en: "The same spine: the BitriPay payment rail for money, ACU billing for pricing, a shared agent architecture for building, and VERYX-style event sourcing for the audit trail. Build those once and every venture inherits them.",
          fr: "La même colonne vertébrale : le rail de paiement BitriPay pour l'argent, la facturation ACU pour la tarification, une architecture d'agents partagée pour construire, et l'event sourcing à la VERYX pour la piste d'audit. Construisez-les une fois et chaque venture en hérite.",
        },
      },
      {
        q: { en: "Isn't such a broad portfolio unfocused?", fr: "Un portefeuille aussi large n'est-il pas dispersé ?" },
        a: {
          en: "No, because breadth sits on a shared spine. Ventures as different as Scan & Go RDC, Movie Empire OS, TradeNerve AI and Niche Finder look different on top but reuse the same core, so the marginal cost of the next one is near zero and breadth compounds the core investment instead of diluting it.",
          fr: "Non, parce que l'étendue repose sur une colonne vertébrale partagée. Des ventures aussi différentes que Scan & Go RDC, Movie Empire OS, TradeNerve AI et Niche Finder paraissent différentes au-dessus mais réutilisent le même cœur, de sorte que le coût marginal de la suivante est quasi nul et que l'étendue cumule l'investissement de base au lieu de le diluer.",
        },
      },
    ],
  },
  {
    slug: "ai-agents-run-the-business",
    date: "2026-09-10",
    category: { en: "AI Agents", fr: "Agents IA" },
    title: {
      en: "How AI agents actually run a business in emerging markets",
      fr: "Comment les agents IA font vraiment tourner une entreprise",
    },
    excerpt: {
      en: "AI agents have moved past the chat window: taking orders, settling mobile money, verifying payments and answering in five languages. A field guide.",
      fr: "Les agents IA ont dépassé la fenêtre de chat : prendre des commandes, régler le mobile money, vérifier les paiements et répondre en cinq langues. Un guide.",
    },
    body: {
      en: [
        "For a decade, 'AI in business' meant a chatbot bolted onto a website — a search box that talked back. That era is over. The useful unit today is the agent: software that does not just answer a question but completes a task end to end, holding context, calling tools, and handing off to a human only when judgement or authority demands it. The interesting question is no longer whether an agent can hold a conversation. It is whether an agent can run the parts of a business that used to require a payroll.",
        "Start with the front counter. An AI agent that sells has to meet customers where they already are, and in emerging markets that place is WhatsApp, not an app store. NZELA-OS runs the ordering, upsell and dispatch conversation inside the messaging thread the customer already uses every day, building on what Tunakula CD proved about food commerce in Kinshasa. Where typing itself is the barrier, Congo Voice AI answers by voice in the customer's own language, and StudYear shows the same pattern in education — an agent that tutors and assesses at a ratio no classroom can match. The agent is not a feature of the product. In these systems the agent is the storefront, the tutor and the call centre at once.",
        "Selling is the easy half. Settling money is where most 'AI for business' demos quietly stop, because payments punish mistakes. An agent that touches money needs a rail that treats a double-send or a mis-post as unacceptable, not unlikely. KODA verifies a mobile money payment in seconds for merchants whose fallback is a forwarded screenshot, and BitriPay settles transactions on a compliance-first, double-entry ledger built for DRC mobile money and the London–Kinshasa corridor. The design rule is simple and non-negotiable: an agent may propose a financial action, but it executes only inside guardrails that make the wrong outcome structurally impossible — idempotent writes, explicit authority, a ledger that cannot be quietly edited.",
        "Which points at the real differentiator: accountability. An agent that acts on a company's behalf has to leave a record a bank, a ministry or a court would accept. VERYX was built around that premise from the first line of code — every action an immutable event, every decision carrying its provenance, every agent operating inside an auditable permissions envelope. LegAI applies the same discipline to legal work, and AxionOS carries it into UK construction, where verified identity and milestone escrow turn trust from a promise into a mechanism. An agent you cannot audit is not an asset; it is a liability with good manners.",
        "Put the three together — an agent that sells where the customer already is, settles money without leaking it, and remembers everything it did — and you have something incumbents cannot ship by adding a feature. MarketWar OS runs marketing this way, JESSIE-OS runs field operations, TradeNerve AI runs trading research and Niche Finder runs venture discovery, all on the same shared rail and billing meter, so revenue scales with intelligence consumed rather than seats sold. The lesson from building across this many industries is unglamorous and durable: the winning AI agent is not the cleverest talker. It is the one you can trust with the till, the ledger and the audit — the one that, like 3JN Travel handling a diaspora booking, finishes the job without being watched.",
      ],
      fr: [
        "Pendant une décennie, « l'IA en entreprise » a désigné un chatbot greffé sur un site web — une barre de recherche qui répondait. Cette époque est finie. L'unité utile aujourd'hui est l'agent : un logiciel qui ne se contente pas de répondre à une question mais accomplit une tâche de bout en bout, garde le contexte, appelle des outils et ne passe la main à un humain que lorsque le jugement ou l'autorité l'exigent. La vraie question n'est plus de savoir si un agent peut tenir une conversation. C'est de savoir s'il peut faire tourner les parties d'une entreprise qui exigeaient auparavant une masse salariale.",
        "Commençons par le comptoir. Un agent IA qui vend doit rejoindre les clients là où ils sont déjà, et dans les marchés émergents cet endroit est WhatsApp, pas un app store. NZELA-OS mène la conversation de commande, de vente additionnelle et d'expédition à l'intérieur du fil de messagerie que le client utilise déjà chaque jour, en s'appuyant sur ce que Tunakula CD a prouvé du commerce alimentaire à Kinshasa. Là où taper est en soi la barrière, Congo Voice AI répond à la voix dans la langue du client, et StudYear montre le même schéma dans l'éducation — un agent qui enseigne et évalue à un ratio qu'aucune salle de classe ne peut atteindre. L'agent n'est pas une fonctionnalité du produit. Dans ces systèmes, l'agent est à la fois la vitrine, le professeur et le centre d'appels.",
        "Vendre est la moitié facile. Régler l'argent est là où la plupart des démonstrations d'« IA pour l'entreprise » s'arrêtent discrètement, parce que les paiements sanctionnent les erreurs. Un agent qui touche l'argent a besoin d'un rail qui traite un double envoi ou une mauvaise écriture comme inacceptable, pas comme improbable. KODA vérifie un paiement mobile money en secondes pour des commerçants dont le recours est une capture d'écran transférée, et BitriPay règle les transactions sur un grand livre en partie double, conformité d'abord, conçu pour le mobile money de la RDC et le corridor Londres–Kinshasa. La règle de conception est simple et non négociable : un agent peut proposer une action financière, mais il ne l'exécute qu'à l'intérieur de garde-fous qui rendent le mauvais résultat structurellement impossible — écritures idempotentes, autorité explicite, un grand livre qu'on ne peut pas modifier en douce.",
        "Ce qui pointe vers le vrai différenciateur : la responsabilité. Un agent qui agit au nom d'une entreprise doit laisser une trace qu'une banque, un ministère ou un tribunal accepterait. VERYX a été bâti autour de cette prémisse dès la première ligne de code — chaque action un événement immuable, chaque décision portant sa provenance, chaque agent opérant dans une enveloppe de permissions auditable. LegAI applique la même discipline au travail juridique, et AxionOS la porte dans la construction britannique, où l'identité vérifiée et le séquestre par jalons font de la confiance un mécanisme plutôt qu'une promesse. Un agent que vous ne pouvez pas auditer n'est pas un actif ; c'est un passif bien élevé.",
        "Réunissez les trois — un agent qui vend là où le client est déjà, qui règle l'argent sans le laisser fuir, et qui se souvient de tout ce qu'il a fait — et vous obtenez quelque chose que les acteurs en place ne peuvent pas livrer en ajoutant une fonctionnalité. MarketWar OS mène le marketing ainsi, JESSIE-OS mène les opérations terrain, TradeNerve AI mène la recherche de trading et Niche Finder mène la découverte de ventures, tous sur le même rail et le même compteur de facturation, si bien que le revenu croît avec l'intelligence consommée plutôt qu'avec les sièges vendus. La leçon de la construction dans autant d'industries est peu spectaculaire et durable : l'agent IA gagnant n'est pas le plus beau parleur. C'est celui à qui l'on peut confier la caisse, le grand livre et l'audit — celui qui, comme 3JN Travel traitant une réservation de la diaspora, termine le travail sans être surveillé.",
      ],
    },
    keywords: [
      "AI agents", "agentic commerce", "WhatsApp commerce AI", "mobile money automation",
      "AI customer service Africa", "emerging markets AI", "AI operating system", "answer engine optimisation",
    ],
    relatedPlatformSlugs: ["koda", "veryx", "nzela-os"],
    author: "group",
    faq: [
      {
        q: { en: "What is an AI agent in business software?", fr: "Qu'est-ce qu'un agent IA dans un logiciel d'entreprise ?" },
        a: {
          en: "An AI agent is software that completes a task end to end rather than just answering a question. It holds context, calls tools, takes actions like placing an order or verifying a payment, and escalates to a human only when judgement or authority requires it. In the Groupe Nseya ecosystem the agent is not a bolt-on feature — in products like NZELA-OS and VERYX it is the operating layer of the product itself.",
          fr: "Un agent IA est un logiciel qui accomplit une tâche de bout en bout plutôt que de simplement répondre à une question. Il garde le contexte, appelle des outils, pose des actions comme passer une commande ou vérifier un paiement, et n'escalade vers un humain que lorsque le jugement ou l'autorité l'exigent. Dans l'écosystème du Groupe Nseya, l'agent n'est pas une option greffée — dans des produits comme NZELA-OS et VERYX, il est la couche d'exploitation du produit lui-même.",
        },
      },
      {
        q: { en: "Can AI agents handle payments safely?", fr: "Les agents IA peuvent-ils gérer les paiements en toute sécurité ?" },
        a: {
          en: "Yes, but only inside guardrails that make the wrong outcome structurally impossible rather than merely unlikely. An agent may propose a financial action, but execution runs through idempotent writes, explicit authority and a ledger that cannot be quietly edited. KODA verifies mobile money payments in seconds and BitriPay settles on a compliance-first, double-entry ledger — so a double-send or a mis-post is prevented by design, not caught after the fact.",
          fr: "Oui, mais uniquement à l'intérieur de garde-fous qui rendent le mauvais résultat structurellement impossible plutôt que simplement improbable. Un agent peut proposer une action financière, mais l'exécution passe par des écritures idempotentes, une autorité explicite et un grand livre qu'on ne peut pas modifier en douce. KODA vérifie les paiements mobile money en secondes et BitriPay règle sur un grand livre en partie double, conformité d'abord — de sorte qu'un double envoi ou une mauvaise écriture est empêché par conception, pas rattrapé après coup.",
        },
      },
      {
        q: { en: "Do AI agents work without an app or reliable internet?", fr: "Les agents IA fonctionnent-ils sans application ni internet fiable ?" },
        a: {
          en: "They can, when they are built for it. Instead of assuming an app store and a data plan, an agent can live inside WhatsApp, answer over voice, or fall back to USSD and SMS. NZELA-OS runs commerce inside the messaging thread customers already use, and Congo Voice AI serves customers entirely by voice, with no app and no literacy prerequisite.",
          fr: "Oui, quand ils sont conçus pour cela. Au lieu de supposer un app store et un forfait data, un agent peut vivre dans WhatsApp, répondre à la voix, ou basculer vers l'USSD et le SMS. NZELA-OS mène le commerce à l'intérieur du fil de messagerie que les clients utilisent déjà, et Congo Voice AI sert les clients entièrement à la voix, sans application et sans prérequis d'alphabétisation.",
        },
      },
      {
        q: { en: "How do you keep AI agent decisions auditable?", fr: "Comment garder les décisions d'un agent IA auditables ?" },
        a: {
          en: "By treating the audit trail as the substrate rather than a feature. Every action is stored as an immutable event with its provenance, and every agent operates inside a permissions envelope that can be reviewed after the fact. VERYX is architected this way from the ground up, and LegAI and AxionOS apply the same standard to legal and construction work — so a bank, a ministry or a court can reconstruct who decided what, when and on whose authority.",
          fr: "En traitant la piste d'audit comme le socle plutôt que comme une fonctionnalité. Chaque action est stockée comme un événement immuable avec sa provenance, et chaque agent opère dans une enveloppe de permissions révisable après coup. VERYX est architecturé ainsi de fond en comble, et LegAI et AxionOS appliquent le même standard au travail juridique et à la construction — de sorte qu'une banque, un ministère ou un tribunal peut reconstituer qui a décidé quoi, quand et sous quelle autorité.",
        },
      },
      {
        q: { en: "What languages can AI agents serve customers in?", fr: "Dans quelles langues les agents IA peuvent-ils servir les clients ?" },
        a: {
          en: "Emerging-market agents have to work beyond the colonial languages. Congo Voice AI answers in Lingala, Swahili, Kikongo, Tshiluba and French, by voice and without text, so literacy is never a barrier to service. Serving customers in their own language is treated as core infrastructure, not a translation afterthought.",
          fr: "Les agents des marchés émergents doivent fonctionner au-delà des langues coloniales. Congo Voice AI répond en lingala, swahili, kikongo, tshiluba et français, à la voix et sans texte, si bien que l'alphabétisation n'est jamais une barrière au service. Servir les clients dans leur propre langue est traité comme une infrastructure de base, pas comme une traduction ajoutée après coup.",
        },
      },
    ],
  },
  {
    slug: "next-billion-users",
    date: "2026-07-28",
    category: { en: "Thesis", fr: "Thèse" },
    title: {
      en: "The next billion users won't run software built for Silicon Valley",
      fr: "Le prochain milliard d'utilisateurs ne fera pas tourner des logiciels conçus pour la Silicon Valley",
    },
    excerpt: {
      en: "WhatsApp, mobile money, intermittent bandwidth and five national languages: the operating conditions of the next billion users — and why we build AI-native operating systems for exactly that world.",
      fr: "WhatsApp, mobile money, bande passante intermittente et cinq langues nationales : les conditions d'exploitation du prochain milliard d'utilisateurs — et pourquoi nous construisons des systèmes d'exploitation natifs IA précisément pour ce monde.",
    },
    body: {
      en: [
        "Every assumption baked into Western software fails somewhere on the road between London and Kinshasa. The app store assumes a data plan. The checkout assumes a debit card. The interface assumes literacy in a colonial language. The pricing assumes a salaried subscriber. None of these assumptions survive contact with the markets where the next billion users actually live.",
        "Groupe Nseya builds for the conditions that exist, not the conditions incumbents wish existed. Tunakula CD proved that food commerce works in Kinshasa when it is built around the city's real constraints — and NZELA-OS, its next generation, moves the entire experience inside WhatsApp, because WhatsApp is the app store of the Congolese consumer. KODA verifies mobile money payments for merchants whose current confirmation technology is a forwarded screenshot. Congo Voice AI removes the deepest barrier of all: it answers in Lingala, Swahili, Kikongo and Tshiluba, with no text, no app and no literacy prerequisite.",
        "This is not charity engineering. These are commercial systems aimed at the largest underserved demand pools on earth. The diaspora corridors that 3JN Travel serves are priced like captive markets precisely because demand is enormous and inelastic. The informal merchants KODA serves process staggering volumes of mobile money with zero tooling. The students StudYear serves sit the exams that decide lives in systems with the worst teacher-to-student ratios in the world.",
        "The moat is that Silicon Valley cannot follow without starting over. A platform architected around app-store distribution, card payments and English-language interfaces cannot retrofit WhatsApp-native ordering, mobile money settlement and five-language voice interaction. We did not inherit those constraints — we started from them.",
        "One group. Multiple industries. One standard of execution — and one market thesis: build where the incumbents' assumptions do not hold.",
      ],
      fr: [
        "Chaque hypothèse inscrite dans le logiciel occidental échoue quelque part sur la route entre Londres et Kinshasa. L'app store suppose un forfait data. Le paiement suppose une carte bancaire. L'interface suppose l'alphabétisation dans une langue coloniale. La tarification suppose un abonné salarié. Aucune de ces hypothèses ne survit au contact des marchés où vit réellement le prochain milliard d'utilisateurs.",
        "Le Groupe Nseya construit pour les conditions qui existent, pas pour celles que les acteurs en place voudraient voir exister. Tunakula CD a prouvé que le commerce alimentaire fonctionne à Kinshasa quand il est construit autour des vraies contraintes de la ville — et NZELA-OS, sa nouvelle génération, déplace toute l'expérience dans WhatsApp, parce que WhatsApp est l'app store du consommateur congolais. KODA vérifie les paiements mobile money pour des commerçants dont la technologie de confirmation actuelle est une capture d'écran transférée. Congo Voice AI supprime la barrière la plus profonde : il répond en lingala, swahili, kikongo et tshiluba, sans texte, sans application et sans prérequis de lecture.",
        "Ce n'est pas de l'ingénierie caritative. Ce sont des systèmes commerciaux visant les plus grands gisements de demande mal servie au monde. Les corridors de la diaspora que sert 3JN Travel sont tarifés comme des marchés captifs précisément parce que la demande y est énorme et inélastique. Les commerçants informels que sert KODA traitent des volumes considérables de mobile money sans aucun outil. Les élèves que sert StudYear passent les examens qui décident des vies, dans des systèmes aux pires ratios enseignants-élèves du monde.",
        "La barrière, c'est que la Silicon Valley ne peut pas suivre sans tout recommencer. Une plateforme architecturée autour de la distribution par app store, des paiements par carte et des interfaces en anglais ne peut pas se doter après coup de la commande native WhatsApp, du règlement en mobile money et de l'interaction vocale en cinq langues. Nous n'avons pas hérité de ces contraintes — nous sommes partis d'elles.",
        "Un groupe. Plusieurs industries. Un standard d'exécution — et une seule thèse de marché : construire là où les hypothèses des acteurs en place ne tiennent pas.",
      ],
    },
    keywords: [
      "African technology group", "emerging markets software", "mobile money", "WhatsApp commerce",
      "DRC technology", "Kinshasa startups", "AI operating systems", "digital inclusion Africa",
    ],
    relatedPlatformSlugs: ["nzela-os", "koda", "congo-voice-ai", "3jn-travel", "studyear"],
    author: "founder",
  },
  {
    slug: "one-shared-spine",
    date: "2026-07-21",
    category: { en: "Strategy", fr: "Stratégie" },
    title: {
      en: "One rail, one meter, one factory: why every venture shares a single spine",
      fr: "Un rail, un compteur, une usine : pourquoi chaque venture partage une seule colonne vertébrale",
    },
    excerpt: {
      en: "We are not a fund with a portfolio. We are a factory with an output — and the factory's secret is that every venture rides the same payment rail, the same billing meter and the same agent architecture.",
      fr: "Nous ne sommes pas un fonds avec un portefeuille. Nous sommes une usine avec une production — et le secret de l'usine, c'est que chaque venture roule sur le même rail de paiement, le même compteur de facturation et la même architecture d'agents.",
    },
    body: {
      en: [
        "A holding company owns assets. A venture studio starts companies. Groupe Nseya does something structurally different: it operates a factory whose output is production-ready platforms, and the factory's economics come from three shared components that no individual venture has to rebuild.",
        "The rail: BitriPay. Every venture in the portfolio that touches money — 3JN Travel bookings, Tunakula CD orders, TicketRoyality gates, VIBR creator payouts, AlphaAfrican Wealth allocations — settles through one compliance-first payment infrastructure built for DRC mobile money and the London–Kinshasa corridor. Each launch compounds transaction volume on a rail the group owns. Competitors integrate someone else's rail and pay rent on it forever.",
        "The meter: ACU billing. Every AI-native product in the portfolio monetises the same way — revenue scales with intelligence consumed, not seats occupied. VERYX, StudYear, MarketWar OS, LegAI and JESSIE-OS never had to invent a pricing model; they inherited one. Land small, expand automatically.",
        "The factory: a shared agent architecture and master specification framework. A new venture reaches production specification in weeks rather than quarters, because the blueprint, the agent registry and the event-sourced backbone already exist. This is why the portfolio can credibly hold ventures as different as Scan & Go RDC, Movie Empire OS and TradeNerve AI: the marginal cost of the next blueprint is close to zero.",
        "And one distribution engine ties it together: Nseya X-Execute puts the entire ecosystem in front of a national television audience, with editorial integrity intact — the most credible customer-acquisition channel a portfolio can own.",
        "This is why the answer to 'why so many ventures?' is not ambition. It is arithmetic.",
      ],
      fr: [
        "Une holding possède des actifs. Un studio de ventures crée des entreprises. Le Groupe Nseya fait quelque chose de structurellement différent : il exploite une usine dont la production est constituée de plateformes prêtes pour la production, et l'économie de l'usine repose sur trois composants partagés qu'aucune venture n'a à reconstruire.",
        "Le rail : BitriPay. Chaque venture du portefeuille qui touche l'argent — réservations 3JN Travel, commandes Tunakula CD, entrées TicketRoyality, paiements créateurs VIBR, allocations AlphaAfrican Wealth — règle via une seule infrastructure de paiement conçue conformité d'abord pour le mobile money de la RDC et le corridor Londres–Kinshasa. Chaque lancement fait croître le volume sur un rail que le groupe possède. Les concurrents intègrent le rail d'un autre et lui paient un loyer pour toujours.",
        "Le compteur : la facturation ACU. Chaque produit natif IA du portefeuille se monétise de la même façon — le revenu croît avec l'intelligence consommée, pas avec les sièges occupés. VERYX, StudYear, MarketWar OS, LegAI et JESSIE-OS n'ont jamais eu à inventer un modèle de prix ; ils en ont hérité un. Entrer petit, s'étendre automatiquement.",
        "L'usine : une architecture d'agents partagée et un cadre de spécification maître. Une nouvelle venture atteint la spécification de production en semaines plutôt qu'en trimestres, parce que le plan, le registre d'agents et l'ossature event-sourced existent déjà. C'est pourquoi le portefeuille peut crédiblement porter des ventures aussi différentes que Scan & Go RDC, Movie Empire OS et TradeNerve AI : le coût marginal du plan suivant est proche de zéro.",
        "Et un moteur de distribution relie le tout : Nseya X-Execute place l'écosystème entier devant une audience de télévision nationale, avec une intégrité éditoriale intacte — le canal d'acquisition de clients le plus crédible qu'un portefeuille puisse posséder.",
        "Voilà pourquoi la réponse à « pourquoi autant de ventures ? » n'est pas l'ambition. C'est l'arithmétique.",
      ],
    },
    keywords: [
      "venture studio Africa", "payment infrastructure", "BitriPay", "AI billing", "venture factory",
      "pan-African technology group", "startup portfolio strategy", "Groupe Nseya",
    ],
    relatedPlatformSlugs: ["bitripay", "veryx", "marketwar", "nseya-x-execute", "3jn-fund"],
    author: "group",
  },
  {
    slug: "governance-is-the-product",
    date: "2026-07-14",
    category: { en: "Enterprise", fr: "Entreprise" },
    title: {
      en: "Governance is the product: what modern work software forgot",
      fr: "La gouvernance est le produit : ce que le logiciel de travail moderne a oublié",
    },
    excerpt: {
      en: "Coordination tools answer 'what are we doing?'. Almost none can answer 'who decided, when, and on whose authority?' — the only question that matters when a ministry, a bank or a court asks it.",
      fr: "Les outils de coordination répondent à « que faisons-nous ? ». Presque aucun ne peut répondre à « qui a décidé, quand, et sous quelle autorité ? » — la seule question qui compte quand un ministère, une banque ou un tribunal la pose.",
    },
    body: {
      en: [
        "The modern work-management category sells coordination: boards, timelines, dashboards, comment threads. It is genuinely useful — right up to the moment an organisation needs to prove something. When an enterprise or a ministry must demonstrate who decided what, when, and on whose authority, a comment thread is not evidence. It is an apology.",
        "VERYX was architected from the first line of code around a different premise: the audit trail is the substrate, not a feature. Every action is an immutable event. Every decision carries provenance. Every AI agent operates inside a permissions envelope that is auditable by design. This is what event-sourced architecture buys you — and it is architecturally expensive to retrofit, which is precisely the point. Incumbents built on mutable state cannot follow without a rewrite.",
        "The same philosophy runs through the portfolio wherever trust is the product. AxionOS makes trust automatic in UK construction: verified identity, milestone escrow, and reputation earned from completed jobs rather than purchased advertising. TicketRoyality makes every ticket provable at the gate. KODA makes every mobile money payment verifiable in seconds. BitriPay keeps a double-entry ledger at its core because in payments, provenance is not a differentiator — it is the licence to operate.",
        "Sovereign and institutional clients buy this way. Governments need provenance more than they need prettier dashboards, and they buy in multi-year cycles. Win the ministry, and you own the ecosystem beneath it.",
        "Software that remembers everything and forgets nothing is not a slogan. It is a procurement criterion — and very few vendors on earth can meet it.",
      ],
      fr: [
        "La catégorie moderne de la gestion du travail vend de la coordination : tableaux, chronologies, dashboards, fils de commentaires. C'est réellement utile — jusqu'au moment où une organisation doit prouver quelque chose. Quand une entreprise ou un ministère doit démontrer qui a décidé quoi, quand, et sous quelle autorité, un fil de commentaires n'est pas une preuve. C'est une excuse.",
        "VERYX a été architecturé dès la première ligne de code autour d'une autre prémisse : la piste d'audit est le socle, pas une fonctionnalité. Chaque action est un événement immuable. Chaque décision porte sa provenance. Chaque agent IA opère dans une enveloppe de permissions auditable par conception. C'est ce que l'architecture event-sourced vous achète — et elle est architecturalement coûteuse à rattraper, ce qui est précisément le but. Les acteurs en place, bâtis sur un état mutable, ne peuvent pas suivre sans réécrire.",
        "La même philosophie traverse le portefeuille partout où la confiance est le produit. AxionOS rend la confiance automatique dans la construction britannique : identité vérifiée, séquestre par jalons, et réputation gagnée sur des chantiers achevés plutôt qu'achetée en publicité. TicketRoyality rend chaque billet prouvable à l'entrée. KODA rend chaque paiement mobile money vérifiable en secondes. BitriPay garde un grand livre en partie double en son cœur parce que dans les paiements, la provenance n'est pas un différenciateur — c'est la licence d'exploitation.",
        "Les clients souverains et institutionnels achètent ainsi. Les gouvernements ont besoin de provenance plus que de dashboards plus jolis, et ils achètent en cycles pluriannuels. Gagnez le ministère, et vous possédez l'écosystème en dessous.",
        "Un logiciel qui se souvient de tout et n'oublie rien n'est pas un slogan. C'est un critère d'appel d'offres — et très peu de fournisseurs au monde peuvent y répondre.",
      ],
    },
    keywords: [
      "enterprise governance software", "event sourcing", "audit trail", "government technology",
      "VERYX", "project management OS", "construction escrow", "payment verification",
    ],
    relatedPlatformSlugs: ["veryx", "axionos", "ticketroyality", "koda", "bitripay"],
    author: "group",
  },
  {
    slug: "diaspora-corridor-economy",
    date: "2026-07-07",
    category: { en: "Markets", fr: "Marchés" },
    title: {
      en: "The corridor economy: why the London–Kinshasa route is a technology market",
      fr: "L'économie du corridor : pourquoi la route Londres–Kinshasa est un marché technologique",
    },
    excerpt: {
      en: "Money, travel, meals and wealth flow along diaspora corridors every day — through channels that punish the people using them. We build the infrastructure those corridors deserve.",
      fr: "L'argent, les voyages, les repas et le patrimoine circulent chaque jour le long des corridors de la diaspora — par des canaux qui punissent ceux qui les utilisent. Nous construisons l'infrastructure que ces corridors méritent.",
    },
    body: {
      en: [
        "Between the United Kingdom and the Democratic Republic of Congo runs one of the most emotionally loaded economic corridors in the world. Families book flights for weddings and funerals at fares that spike without warning. Remittances leak value at every hop. Savings sit in accounts that private banks never bothered to design for. The corridor is enormous, permanent — and served almost entirely by infrastructure built for someone else.",
        "Groupe Nseya treats the corridor as a single, connected market. 3JN Travel attacks the flight problem with a seat-holding model that secures inventory months ahead without upfront capital — margin expansion and price control on a route where demand is inelastic and repeat behaviour is near-guaranteed. BitriPay attacks the money problem: a compliance-first rail purpose-built for DRC mobile money and the London–Kinshasa corridor, engineered to central-bank standard from day one.",
        "The corridor is also a product-distribution channel. NZELA-OS turns a remittance into a meal delivered to a mother in Kinshasa, ordered over WhatsApp from Birmingham. AlphaAfrican Wealth turns corridor income into portfolios, cross-border allocation and long-horizon planning for the first generation with wealth to manage. The 3JN Vendor Partner Programme turns diaspora sellers into a travel-distribution network.",
        "Each of these ventures strengthens the others. The traveller becomes a remitter, the remitter becomes an investor, the investor books next year's flights — and every transaction settles on rails the group owns. That is what it means to build corridor infrastructure rather than corridor apps.",
        "Underserved does not mean small. It means unclaimed.",
      ],
      fr: [
        "Entre le Royaume-Uni et la République démocratique du Congo court l'un des corridors économiques les plus chargés d'émotion au monde. Des familles réservent des vols pour des mariages et des funérailles à des tarifs qui flambent sans préavis. Les transferts perdent de la valeur à chaque étape. L'épargne dort dans des comptes que les banques privées n'ont jamais pris la peine de concevoir pour elle. Le corridor est énorme, permanent — et servi presque entièrement par une infrastructure construite pour quelqu'un d'autre.",
        "Le Groupe Nseya traite le corridor comme un marché unique et connecté. 3JN Travel attaque le problème des vols avec un modèle de réservation de sièges qui sécurise l'inventaire des mois à l'avance sans capital initial — expansion des marges et contrôle des prix sur une route où la demande est inélastique et le comportement répété quasi garanti. BitriPay attaque le problème de l'argent : un rail conçu conformité d'abord pour le mobile money de la RDC et le corridor Londres–Kinshasa, bâti au standard banque centrale dès le premier jour.",
        "Le corridor est aussi un canal de distribution de produits. NZELA-OS transforme un transfert en repas livré à une mère à Kinshasa, commandé sur WhatsApp depuis Birmingham. AlphaAfrican Wealth transforme les revenus du corridor en portefeuilles, en allocation transfrontalière et en planification à long terme pour la première génération qui a un patrimoine à gérer. Le programme 3JN Vendor Partner transforme les vendeurs de la diaspora en réseau de distribution du voyage.",
        "Chacune de ces ventures renforce les autres. Le voyageur devient expéditeur de fonds, l'expéditeur devient investisseur, l'investisseur réserve les vols de l'année suivante — et chaque transaction se règle sur des rails que le groupe possède. Voilà ce que signifie construire l'infrastructure du corridor plutôt que des applications du corridor.",
        "Mal servi ne veut pas dire petit. Cela veut dire non réclamé.",
      ],
    },
    keywords: [
      "diaspora remittances", "London Kinshasa flights", "Africa fintech corridor", "diaspora travel",
      "mobile money DRC", "African diaspora investment", "3JN Travel", "remittance infrastructure",
    ],
    relatedPlatformSlugs: ["3jn-travel", "bitripay", "nzela-os", "alphaafrican-wealth", "3jn-vendor-partners"],
    author: "founder",
  },
];

// ——— Customer-intent guides (bottom-funnel acquisition content) ———
articles.push(
  {
    slug: "london-kinshasa-flights-guide",
    date: "2026-08-04",
    category: { en: "Guide", fr: "Guide" },
    title: {
      en: "London to Kinshasa flights: how diaspora families stop overpaying",
      fr: "Vols Londres–Kinshasa : comment les familles de la diaspora arrêtent de surpayer",
    },
    excerpt: {
      en: "Fares on the London–Kinshasa route spike without warning, and families booking for weddings, funerals and holidays pay the price. Here is how the route really works — and how to lock a seat months ahead without paying upfront.",
      fr: "Les tarifs sur la route Londres–Kinshasa flambent sans préavis, et les familles qui réservent pour des mariages, funérailles et vacances en paient le prix. Voici comment la route fonctionne vraiment — et comment bloquer un siège des mois à l'avance sans payer d'avance.",
    },
    body: {
      en: [
        "If you have ever booked a flight from London, Paris or Brussels to Kinshasa, you know the pattern: the fare you saw last month has doubled, the dates you need are 'almost full', and the agent quoting you cannot explain why. The corridor is priced like a captive market because, for most airlines and resellers, it is one — demand is emotional, dates are fixed by weddings, funerals and school holidays, and most passengers book late, in a hurry, at whatever price appears.",
        "The mechanics behind the spikes are simple: limited direct capacity, inventory held by consolidators, and peak seasons (June–August, December) when the entire diaspora flies at once. Booking six to nine months out routinely saves hundreds of pounds — but almost nobody can pay the full fare that far ahead, so families wait, and waiting is exactly what the pricing model punishes.",
        "This is the problem 3JN Travel was built to break. Its seat-holding model secures tickets and inventory months ahead — so availability and price are locked when you commit, not when you finally pay. Combined with instalment payments, it matches the way corridor families actually save for travel: a little each month, with certainty at the end, instead of a lump-sum panic purchase at the worst possible price.",
        "Practical checklist for the corridor: book the moment your dates are fixed, even provisionally; fly mid-week where possible; compare the total journey (a connection through Addis, Istanbul or Brussels often beats 'direct' pricing); and never leave December travel later than September. Above all, work with an operator that holds inventory rather than one that just forwards your enquiry to the same consolidators everyone else uses.",
        "The London–Kinshasa lifeline should not cost a month's salary in stress. Lock the seat, spread the payment, and fly on your own terms — explore 3JN Travel to see current corridor availability.",
      ],
      fr: [
        "Si vous avez déjà réservé un vol de Londres, Paris ou Bruxelles vers Kinshasa, vous connaissez le schéma : le tarif vu le mois dernier a doublé, vos dates sont « presque complètes », et l'agent qui vous fait le devis ne sait pas expliquer pourquoi. Le corridor est tarifé comme un marché captif parce que, pour la plupart des compagnies et revendeurs, c'en est un — la demande est émotionnelle, les dates sont fixées par les mariages, funérailles et vacances scolaires, et la plupart des passagers réservent tard, pressés, au prix affiché.",
        "La mécanique des flambées est simple : capacité directe limitée, inventaire détenu par des consolidateurs, et hautes saisons (juin–août, décembre) où toute la diaspora vole en même temps. Réserver six à neuf mois à l'avance économise couramment des centaines de livres — mais presque personne ne peut payer le billet complet si tôt, alors les familles attendent, et l'attente est exactement ce que le modèle de prix punit.",
        "C'est le problème que 3JN Travel a été construit pour casser. Son modèle de réservation de sièges sécurise billets et inventaire des mois à l'avance — disponibilité et prix sont verrouillés quand vous vous engagez, pas quand vous finissez de payer. Combiné aux paiements échelonnés, il correspond à la façon dont les familles du corridor épargnent réellement : un peu chaque mois, avec une certitude à la fin, au lieu d'un achat panique au pire prix possible.",
        "Check-list pratique pour le corridor : réservez dès que vos dates sont fixées, même provisoirement ; volez en milieu de semaine si possible ; comparez le trajet total (une correspondance via Addis, Istanbul ou Bruxelles bat souvent le prix du « direct ») ; et ne laissez jamais un voyage de décembre au-delà de septembre. Surtout, travaillez avec un opérateur qui détient l'inventaire plutôt qu'avec celui qui transmet votre demande aux mêmes consolidateurs que tout le monde.",
        "La ligne de vie Londres–Kinshasa ne devrait pas coûter un mois de salaire en stress. Verrouillez le siège, étalez le paiement, et voyagez à vos conditions — explorez 3JN Travel pour voir les disponibilités actuelles du corridor.",
      ],
    },
    keywords: [
      "London to Kinshasa flights", "cheap flights Kinshasa", "vol Londres Kinshasa", "vol Paris Kinshasa pas cher",
      "diaspora travel DRC", "book Kinshasa flight instalments", "Brussels Kinshasa flight",
    ],
    relatedPlatformSlugs: ["3jn-travel", "3jn-vendor-partners", "bitripay"],
    author: "group",
  },
  {
    slug: "verify-mobile-money-payment",
    date: "2026-08-06",
    category: { en: "Guide", fr: "Guide" },
    title: {
      en: "How to verify a mobile money payment before you hand over the goods",
      fr: "Comment vérifier un paiement mobile money avant de remettre la marchandise",
    },
    excerpt: {
      en: "Forwarded screenshots and fake SMS receipts cost African merchants real money every day. Here is how payment confirmation actually gets faked — and how to check a payment in seconds, whatever your size.",
      fr: "Captures d'écran transférées et faux reçus SMS coûtent chaque jour de l'argent réel aux commerçants africains. Voici comment la confirmation de paiement se falsifie réellement — et comment vérifier un paiement en quelques secondes, quelle que soit votre taille.",
    },
    body: {
      en: [
        "Every merchant who accepts mobile money knows the moment: the customer shows a screen, the queue is building, and you have two seconds to decide whether that payment confirmation is real. Fraudsters know it too. Edited screenshots, replayed SMS notifications, cancelled-before-completion transfers — the tricks are cheap, and the merchant absorbs the loss every time.",
        "The screenshot is not proof. Neither is the SMS, which can be spoofed or forwarded from an earlier, genuine transaction. The only proof is the operator's own ledger: did this amount, from this number, arrive in your account, now? Most small merchants have no way to ask that question quickly — so they squint at a phone and hope, and reconciliation at the end of the day becomes an act of faith.",
        "KODA exists to make that question instant. It verifies mobile money payments through five doors onto one engine: a Manual Console for the market trader (type the reference, get a real answer), WhatsApp Chat Mode for the informal merchant (verification joins the chat where the sale happens), an API for platforms and retailers who need verification inside their own checkout, USSD for any handset — no smartphone, no app, no data — and Inbound SMS, where forwarding the operator's payment SMS verifies it automatically. Same engine, whatever your size and whatever your phone.",
        "Until you have real verification, protect yourself with discipline: never release goods on a screenshot alone; check your own account balance or statement, not the customer's screen; beware of 'payment pending' claims at closing time; and keep a written log of references so end-of-day reconciliation compares your records against the operator's, not against memory.",
        "Payment confirmation should not be an act of faith. If your business accepts mobile money — in Kinshasa, Nairobi or anywhere the problem lives — explore KODA and make every payment provable in seconds.",
      ],
      fr: [
        "Tout commerçant qui accepte le mobile money connaît ce moment : le client montre un écran, la file s'allonge, et vous avez deux secondes pour décider si cette confirmation de paiement est vraie. Les fraudeurs le savent aussi. Captures retouchées, notifications SMS rejouées, transferts annulés avant finalisation — les astuces ne coûtent rien, et c'est le commerçant qui absorbe la perte à chaque fois.",
        "La capture d'écran n'est pas une preuve. Le SMS non plus : il peut être usurpé ou transféré depuis une ancienne transaction authentique. La seule preuve est le grand livre de l'opérateur : ce montant, depuis ce numéro, est-il arrivé sur votre compte, maintenant ? La plupart des petits commerçants n'ont aucun moyen de poser cette question rapidement — alors ils plissent les yeux sur un téléphone et espèrent, et le rapprochement du soir devient un acte de foi.",
        "KODA existe pour rendre cette question instantanée. Il vérifie les paiements mobile money par cinq portes sur un seul moteur : une console manuelle pour le commerçant du marché (tapez la référence, obtenez une vraie réponse), un mode WhatsApp pour le marchand informel (la vérification rejoint la conversation où se fait la vente), une API pour les plateformes et détaillants qui veulent la vérification dans leur propre parcours de paiement, l'USSD pour n'importe quel téléphone — sans smartphone, sans application, sans données — et le SMS entrant, où transférer le SMS de l'opérateur vérifie le paiement automatiquement. Le même moteur, quelle que soit votre taille et quel que soit votre téléphone.",
        "En attendant une vraie vérification, protégez-vous par la discipline : ne remettez jamais la marchandise sur une simple capture ; vérifiez votre propre solde ou relevé, pas l'écran du client ; méfiez-vous des « paiements en attente » à l'heure de la fermeture ; et tenez un registre écrit des références pour que le rapprochement du soir compare vos données à celles de l'opérateur, pas à votre mémoire.",
        "La confirmation de paiement ne devrait pas être un acte de foi. Si votre activité accepte le mobile money — à Kinshasa, Nairobi ou partout où le problème existe — explorez KODA et rendez chaque paiement prouvable en quelques secondes.",
      ],
    },
    keywords: [
      "verify mobile money payment", "mobile money fraud screenshot", "vérifier paiement mobile money",
      "M-Pesa payment verification", "Airtel Money confirmation", "merchant payment verification Africa", "arnaque mobile money",
    ],
    relatedPlatformSlugs: ["koda", "bitripay", "scan-go-rdc"],
    author: "group",
    communitySummaries: {
      ln: "KODA esalisaka yo koyeba soki mbongo ya mobile money ekomi solo liboso opesa biloko. Kondima kaka photo ya ecran te — photo ekoki kozala lokuta. Tala na KODA: na console, na WhatsApp to na API. Moto ya zando moke to magasin monene, moteur ezali kaka moko.",
      sw: "KODA inakusaidia kuhakikisha malipo ya mobile money yamefika kweli kabla ya kutoa bidhaa. Usikubali picha ya skrini tu — inaweza kuwa ya uongo. Kagua kwa KODA: kwa console, WhatsApp au API. Mfanyabiashara mdogo au mkubwa, injini ni ileile.",
    },
  },
  {
    slug: "food-delivery-kinshasa",
    date: "2026-08-11",
    category: { en: "Guide", fr: "Guide" },
    title: {
      en: "Ordering food online in Kinshasa: what actually works in 2026",
      fr: "Commander à manger en ligne à Kinshasa : ce qui marche vraiment en 2026",
    },
    excerpt: {
      en: "The global delivery apps never came to Kinshasa — but ordering lunch to your office or family dinner across town works today, with mobile money and no card required. Here is how.",
      fr: "Les applis mondiales de livraison ne sont jamais venues à Kinshasa — mais commander le déjeuner au bureau ou le dîner familial à l'autre bout de la ville fonctionne aujourd'hui, avec le mobile money et sans carte bancaire. Voici comment.",
    },
    body: {
      en: [
        "Search 'food delivery Kinshasa' and you will notice something strange: the apps that dominate everywhere else are absent. No Glovo, no Uber Eats. A city of over fifteen million people, with a vibrant restaurant culture from Bandal to Gombe, and the global playbook simply never arrived — because that playbook assumes app stores, data plans and debit cards.",
        "Kinshasa's reality is different, and better served on its own terms: WhatsApp is the operating system of daily life, mobile money is how money moves, and nobody wants to burn megabytes downloading an app to order lunch. Any delivery service that ignores those three facts is designed for a different city.",
        "Tunakula CD was built on Kinshasa's terms — live since 2025. Customers order from local restaurants online, offices organise team meals, and payment is mobile money, not a card you may not have. A network of independent delivery partners moves the food, earning on their own schedule. And for the diaspora, there is a use case no Western app imagined: remittance-to-meal, sending dinner to your mother in Kinshasa from your phone in Birmingham — a transfer that arrives as food on the table.",
        "Next comes NZELA-OS, the WhatsApp-native generation: the entire journey — menu, order, payment, delivery tracking — inside a conversation you already have open, with AI agents handling dispatch and settlement behind the scenes. No download, no card, no friction.",
        "If you are in Kinshasa and hungry, or abroad and thinking of someone who is: order with Tunakula, and see what delivery built for this city feels like. Restaurants and delivery partners can join through the same door.",
      ],
      fr: [
        "Cherchez « livraison repas Kinshasa » et vous remarquerez quelque chose d'étrange : les applis qui dominent partout ailleurs sont absentes. Pas de Glovo, pas d'Uber Eats. Une ville de plus de quinze millions d'habitants, avec une culture de restaurants vibrante de Bandal à Gombe, et le manuel mondial n'est simplement jamais arrivé — parce que ce manuel suppose des app stores, des forfaits data et des cartes bancaires.",
        "La réalité de Kinshasa est différente, et mieux servie à ses propres conditions : WhatsApp est le système d'exploitation de la vie quotidienne, le mobile money est la façon dont l'argent circule, et personne ne veut brûler des mégaoctets à télécharger une appli pour commander à déjeuner. Tout service de livraison qui ignore ces trois faits est conçu pour une autre ville.",
        "Tunakula CD a été construit aux conditions de Kinshasa — en ligne depuis 2025. Les clients commandent en ligne auprès des restaurants locaux, les bureaux organisent les repas d'équipe, et le paiement se fait en mobile money, pas avec une carte que vous n'avez peut-être pas. Un réseau de livreurs indépendants transporte les repas, en gagnant selon leur propre horaire. Et pour la diaspora, un usage qu'aucune appli occidentale n'avait imaginé : le transfert-repas — envoyer le dîner à votre mère à Kinshasa depuis votre téléphone à Birmingham, un transfert qui arrive en plat sur la table.",
        "Vient ensuite NZELA-OS, la génération native WhatsApp : tout le parcours — menu, commande, paiement, suivi de livraison — dans une conversation déjà ouverte, avec des agents IA gérant dispatch et règlement en coulisses. Pas de téléchargement, pas de carte, pas de friction.",
        "Si vous êtes à Kinshasa et affamé, ou à l'étranger en pensant à quelqu'un qui l'est : commandez avec Tunakula, et voyez ce que donne une livraison construite pour cette ville. Restaurants et livreurs peuvent rejoindre par la même porte.",
      ],
    },
    keywords: [
      "food delivery Kinshasa", "livraison repas Kinshasa", "commander manger Kinshasa", "order food online DRC",
      "Kinshasa restaurant delivery", "mobile money food order", "envoyer repas famille Kinshasa diaspora",
    ],
    relatedPlatformSlugs: ["tunakula-cd", "nzela-os", "koda"],
    author: "group",
    communitySummaries: {
      ln: "Tunakula CD ezali nzela ya kosomba bilei na Kinshasa. Pona bilei ya restaurant na telefone na yo, futa na mobile money — carte ya banque esengeli te. Motindeli akomemela yo yango na ndako to na biro. Bandeko ya diaspora bakoki mpe kotindela libota bilei uta mboka mosika.",
      sw: "Tunakula CD ni njia ya kuagiza chakula mjini Kinshasa. Chagua chakula cha mgahawa kwa simu yako, lipa kwa mobile money — huhitaji kadi ya benki. Dereva atakuletea nyumbani au ofisini. Ndugu walio ughaibuni wanaweza pia kutuma chakula kwa familia zao.",
    },
  },
);

// ——— Feature-selling guides: one platform's features per article ———
articles.push(
  {
    slug: "marketwar-ai-marketing-tools",
    date: "2026-08-12",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "The ten AI marketing tools inside MarketWar OS — and what each one replaces",
      fr: "Les dix outils marketing IA de MarketWar OS — et ce que chacun remplace",
    },
    excerpt: {
      en: "AI social post generator, email campaigns, landing pages, hashtags, video scripts, audience optimisation, analytics and more — a tool-by-tool tour of the growth arsenal, and the agency bills each one deletes.",
      fr: "Générateur de publications IA, campagnes email, pages d'atterrissage, hashtags, scripts vidéo, optimisation d'audience, analytique et plus — un tour outil par outil de l'arsenal de croissance, et les factures d'agence que chacun supprime.",
    },
    body: {
      en: [
        "Most businesses buy marketing in pieces: a freelancer for posts, an agency for campaigns, a designer for landing pages, a subscription for analytics — and a human at 11pm stitching it together. MarketWar OS replaces the pieces with one operating system where every tool is an agent that acts, not a dashboard that watches. Here is the arsenal, tool by tool.",
        "Creation: the AI social media post generator writes on-brand posts for every channel in seconds; the AI email campaign generator produces full sequences — subject lines, follow-ups, scheduling — that would cost an agency retainer; the AI landing page builder assembles conversion-ready pages from a brief, not a design team; and the AI video script generator delivers hook-first scripts for reels and ads, timed to the second.",
        "Distribution: the AI hashtag generator matches tags to your content, market and language instead of recycling generic lists, and best-posting-time recommendations publish when your audience is actually awake — per market, per channel, which matters enormously when your customers span Kinshasa, Birmingham and Dubai time zones.",
        "Intelligence: AI campaign analytics puts every channel in one view with the story behind the numbers explained; AI audience optimisation matches segments and creative to the people who actually convert; and AI performance recommendations rank what to change next by expected revenue impact — the Money Machine Doctrine applied to your account, not vanity metrics.",
        "Every action is metered through ACUs — you pay for the intelligence you consume, never for seats — so a one-person business and a marketing team run the same arsenal at radically different spend. Explore MarketWar and put the ten tools to work; several of them also ship inside the partner dashboards of 3JN Travel, Buzz Pro, VIBR and Tunakula CD, because every Groupe Nseya partner gets an AI co-pilot.",
      ],
      fr: [
        "La plupart des entreprises achètent le marketing en morceaux : un freelance pour les publications, une agence pour les campagnes, un designer pour les pages d'atterrissage, un abonnement pour l'analytique — et un humain à 23 heures pour recoudre le tout. MarketWar OS remplace les morceaux par un seul système d'exploitation où chaque outil est un agent qui agit, pas un tableau de bord qui regarde. Voici l'arsenal, outil par outil.",
        "Création : le générateur IA de publications sociales écrit des posts à votre image pour chaque canal en quelques secondes ; le générateur IA de campagnes email produit des séquences complètes — objets, relances, programmation — qui coûteraient un contrat d'agence ; le constructeur IA de pages d'atterrissage assemble des pages prêtes à convertir à partir d'un brief, pas d'une équipe design ; et le générateur IA de scripts vidéo livre des scripts accrocheurs pour reels et publicités, minutés à la seconde.",
        "Distribution : le générateur IA de hashtags adapte les tags à votre contenu, votre marché et votre langue au lieu de recycler des listes génériques, et les recommandations de meilleurs horaires publient quand votre audience est réellement présente — par marché, par canal, ce qui compte énormément quand vos clients vivent aux fuseaux de Kinshasa, Birmingham et Dubaï.",
        "Intelligence : l'analytique IA des campagnes réunit tous les canaux en une seule vue avec l'histoire derrière les chiffres expliquée ; l'optimisation IA de l'audience aligne segments et créations sur les personnes qui convertissent vraiment ; et les recommandations IA de performance classent quoi changer ensuite par impact attendu sur le revenu — la Money Machine Doctrine appliquée à votre compte, pas des métriques de vanité.",
        "Chaque action est mesurée en ACU — vous payez l'intelligence consommée, jamais des sièges — si bien qu'un solo-entrepreneur et une équipe marketing font tourner le même arsenal à des dépenses radicalement différentes. Explorez MarketWar et mettez les dix outils au travail ; plusieurs équipent aussi les tableaux de bord partenaires de 3JN Travel, Buzz Pro, VIBR et Tunakula CD, car chaque partenaire du Groupe Nseya dispose d'un copilote IA.",
      ],
    },
    keywords: [
      "AI social media post generator", "AI email campaign generator", "AI landing page builder",
      "AI hashtag generator", "AI video script generator", "AI marketing tools small business",
      "outils marketing IA", "générateur de publications IA", "Semrush alternative AI agents",
    ],
    relatedPlatformSlugs: ["marketwar", "buzz-pro", "niche-finder"],
    author: "group",
  },
  {
    slug: "veryx-audit-trail-governance",
    date: "2026-08-12",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Who decided what, when: the VERYX features your project tool is missing",
      fr: "Qui a décidé quoi, quand : les fonctionnalités VERYX qui manquent à votre outil de projet",
    },
    excerpt: {
      en: "Immutable audit trails, decision provenance, governed AI agents, cost and risk control in one platform — the enterprise features that turn 'trust me' into 'here is the record'.",
      fr: "Pistes d'audit immuables, provenance des décisions, agents IA gouvernés, contrôle des coûts et des risques en une seule plateforme — les fonctionnalités d'entreprise qui transforment « faites-moi confiance » en « voici le registre ».",
    },
    body: {
      en: [
        "When an auditor, a minister or a board asks who approved the variation that added three months to the programme, a comment thread is not an answer. The defining feature of VERYX is that the answer always exists: every action in the system is an immutable event, every decision carries provenance — author, time, authority, context — and nothing can be quietly edited after the fact.",
        "On that governed foundation sits the full delivery suite: planning and scheduling, cost control, risk registers, procurement, resources, documentation and executive reporting — one data model instead of a spreadsheet archipelago. Change a milestone and the cost forecast, the risk exposure and the board pack all know about it, instantly and traceably.",
        "The AI layer is where VERYX departs from everything else on the market: agents that draft reports, flag schedule slippage, reconcile procurement and recommend interventions — each operating inside a permissions envelope that is auditable by design. The agent can act, and you can always prove exactly what it did and on whose authority. AI with a leash, which is the only AI an enterprise or a government can defensibly deploy.",
        "Billing follows the same philosophy: ACU metering means revenue scales with the intelligence you consume, not the seats you occupy. A ten-person delivery team is not priced like a thousand-seat enterprise — until it grows into one, automatically.",
        "If your organisation delivers complex work — construction programmes, public infrastructure, enterprise transformation — explore VERYX and see what your current tool cannot show you: the record. The same governance philosophy runs through AxionOS for construction transactions and BitriPay for payments, because provenance is the group standard, not a feature.",
      ],
      fr: [
        "Quand un auditeur, un ministre ou un conseil demande qui a approuvé l'avenant qui a ajouté trois mois au programme, un fil de commentaires n'est pas une réponse. La fonctionnalité fondatrice de VERYX est que la réponse existe toujours : chaque action du système est un événement immuable, chaque décision porte sa provenance — auteur, heure, autorité, contexte — et rien ne peut être discrètement modifié après coup.",
        "Sur cette fondation gouvernée repose la suite de livraison complète : planification, contrôle des coûts, registres de risques, achats, ressources, documentation et reporting exécutif — un seul modèle de données au lieu d'un archipel de tableurs. Modifiez un jalon et la prévision de coûts, l'exposition aux risques et le dossier du conseil le savent, instantanément et traçablement.",
        "La couche IA est là où VERYX se sépare de tout le reste du marché : des agents qui rédigent les rapports, signalent les dérives de planning, rapprochent les achats et recommandent des interventions — chacun opérant dans une enveloppe de permissions auditable par conception. L'agent peut agir, et vous pouvez toujours prouver exactement ce qu'il a fait et sous quelle autorité. Une IA tenue en laisse : la seule qu'une entreprise ou un gouvernement puisse défendre.",
        "La facturation suit la même philosophie : la mesure en ACU fait croître le revenu avec l'intelligence consommée, pas avec les sièges occupés. Une équipe de dix personnes n'est pas tarifée comme une entreprise de mille sièges — jusqu'à ce qu'elle en devienne une, automatiquement.",
        "Si votre organisation livre des projets complexes — programmes de construction, infrastructures publiques, transformation d'entreprise — explorez VERYX et voyez ce que votre outil actuel ne peut pas vous montrer : le registre. La même philosophie de gouvernance traverse AxionOS pour les transactions de construction et BitriPay pour les paiements, parce que la provenance est le standard du groupe, pas une option.",
      ],
    },
    keywords: [
      "project management software audit trail", "enterprise project governance software", "monday.com alternative enterprise",
      "Smartsheet alternative government", "AI project management agents", "logiciel gestion de projet gouvernance",
      "event sourced project management",
    ],
    relatedPlatformSlugs: ["veryx", "axionos", "bitripay"],
    author: "group",
  },
  {
    slug: "studyear-personalisation-engine",
    date: "2026-08-13",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Inside StudYear's Personalisation Engine: how an AI study plan actually raises grades",
      fr: "Au cœur du moteur de personnalisation StudYear : comment un plan d'étude IA améliore vraiment les notes",
    },
    excerpt: {
      en: "Diagnostics that find the real gaps, study plans that rebuild themselves every week, memory-decay tracking, predicted outcomes and parent visibility — the StudYear features, explained for families.",
      fr: "Des diagnostics qui trouvent les vraies lacunes, des plans d'étude qui se reconstruisent chaque semaine, le suivi de la courbe d'oubli, des résultats prédits et une visibilité pour les parents — les fonctionnalités StudYear, expliquées aux familles.",
    },
    body: {
      en: [
        "Every student who falls behind falls behind somewhere specific: a fraction concept missed in year 7 that breaks algebra in year 10, a French tense never secured that poisons every essay after. StudYear's diagnostics find that somewhere — mapping what a learner actually knows against the curriculum, not what their last test happened to sample.",
        "From the diagnosis, the Personalisation Engine builds a study plan — and this is the feature that separates it from every static revision app: the plan rebuilds itself continuously. It models each learner's pace, memory-decay curve and failure patterns, so a topic mastered last month resurfaces exactly when it is about to fade, and a persistent weakness gets attacked from a new angle instead of repeating what already failed.",
        "The engagement layer borrows what consumer apps got right — streaks, progression, immediate feedback — but points it at the exams that decide a life: GCSEs, national curricula, university entrance. Fun that moves grades, not fun instead of grades. Predictive analytics show the trajectory: where this learner lands on exam day if this week's pattern continues, in time to change the pattern.",
        "Parents and schools see what matters without hovering: effort, progress, predicted outcomes and where help is needed — one intelligent view for every actor in the education chain, from a single family to an entire ministry cohort. The same engine serves a Birmingham GCSE student and a Kinshasa classroom, priced through ACU metering so cost tracks actual use.",
        "Exam season rewards the students whose revision was engineered, not improvised. Explore StudYear and let the Personalisation Engine build the plan — and if you run a school or an education programme, the institutional view was built for you.",
      ],
      fr: [
        "Chaque élève qui décroche décroche quelque part de précis : une notion de fractions manquée en 5e qui casse l'algèbre en 2nde, un temps verbal jamais consolidé qui empoisonne toutes les rédactions suivantes. Les diagnostics de StudYear trouvent ce « quelque part » — en cartographiant ce que l'élève sait réellement par rapport au programme, pas ce que son dernier contrôle a échantillonné par hasard.",
        "À partir du diagnostic, le moteur de personnalisation construit un plan d'étude — et c'est la fonctionnalité qui le sépare de toutes les applis de révision statiques : le plan se reconstruit en continu. Il modélise le rythme, la courbe d'oubli et les schémas d'échec de chaque élève : un sujet maîtrisé le mois dernier ressurgit exactement quand il commence à s'effacer, et une faiblesse persistante est attaquée sous un nouvel angle au lieu de répéter ce qui a déjà échoué.",
        "La couche d'engagement emprunte ce que les applis grand public ont réussi — séries, progression, retour immédiat — mais le pointe vers les examens qui décident d'une vie : brevets, baccalauréats, examens d'État, concours d'entrée. Du plaisir qui améliore les notes, pas du plaisir à la place des notes. L'analytique prédictive montre la trajectoire : où cet élève atterrit le jour de l'examen si le rythme de cette semaine continue, à temps pour changer le rythme.",
        "Parents et écoles voient ce qui compte sans surveiller en permanence : effort, progrès, résultats prédits et où l'aide est nécessaire — une vue intelligente pour chaque acteur de la chaîne éducative, de la famille au ministère. Le même moteur sert un élève de GCSE à Birmingham et une classe de Kinshasa, tarifé en ACU pour que le coût suive l'usage réel.",
        "La saison des examens récompense les élèves dont les révisions ont été construites, pas improvisées. Explorez StudYear et laissez le moteur de personnalisation bâtir le plan — et si vous dirigez une école ou un programme éducatif, la vue institutionnelle a été conçue pour vous.",
      ],
    },
    keywords: [
      "AI study plan GCSE", "AI tutor app", "personalised revision app", "predict exam results AI",
      "application révision IA", "plan d'étude personnalisé", "soutien scolaire IA", "Duolingo alternative exams",
    ],
    relatedPlatformSlugs: ["studyear", "congo-voice-ai", "talento"],
    author: "group",
  },
  {
    slug: "koda-three-doors",
    date: "2026-08-13",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Console, WhatsApp, API, USSD or SMS: which KODA door fits your business",
      fr: "Console, WhatsApp, API, USSD ou SMS : quelle porte KODA convient à votre activité",
    },
    excerpt: {
      en: "KODA verifies mobile money payments through five interfaces on one engine. Here is what each mode does, who it is for, and how to choose — from market stall to national platform, on any phone.",
      fr: "KODA vérifie les paiements mobile money par cinq interfaces sur un seul moteur. Voici ce que fait chaque mode, à qui il s'adresse, et comment choisir — de l'étal de marché à la plateforme nationale, sur n'importe quel téléphone.",
    },
    body: {
      en: [
        "One verification engine, five doors — because a market trader, a boutique owner and a platform engineer should not be forced through the same interface. Every KODA mode answers the same question with the same authority: did this payment really arrive, from this number, now?",
        "The Manual Console is for the counter. Type or paste the transaction reference, get a real answer in seconds — confirmed, not found, or already used (the replay trick that catches out even careful merchants). No integration, no technical setup: an account and a browser, and the guessing ends.",
        "WhatsApp Chat Mode is for the merchant whose office is a phone. Forward the payment detail into a KODA chat — the same conversation app you already run your business on — and the verification comes back where you are. No new app to download, no data burned, no workflow change: the door meets you where Kinshasa's commerce actually happens.",
        "API Mode is for platforms, retailers and billers who need verification inside their own checkout: a clean developer interface that confirms mobile money payments programmatically, with webhooks for reconciliation and fraud flags. The same engine that protects a street vendor protects a national retail chain — that is the five-door architecture, and each new mobile money operator integrated strengthens every door at once.",
        "The last two doors need no smartphone at all. USSD Mode works on the most basic handset in the market: dial a KODA shortcode, key in the code, and the verdict comes back on-screen and by SMS — no app, no data. Inbound SMS is the hands-free door: forward (or auto-forward) the operator's payment SMS to KODA and it verifies automatically the moment it lands, on any device. Every door feeds the same replay lock, fraud scoring and merchant ledger — a code verified at one door is dead to all the others.",
        "Verification is metered per check through ACUs, so you pay in proportion to the payments you protect — no idle subscription for a quiet month. Whatever your size, stop trusting screenshots: explore KODA and pick your door. If you also need the payments themselves to move on better rails, that is what BitriPay is being built for.",
      ],
      fr: [
        "Un moteur de vérification, cinq portes — parce qu'un vendeur de marché, une patronne de boutique et un ingénieur de plateforme ne devraient pas être forcés de passer par la même interface. Chaque mode KODA répond à la même question avec la même autorité : ce paiement est-il vraiment arrivé, depuis ce numéro, maintenant ?",
        "La console manuelle est faite pour le comptoir. Tapez ou collez la référence de transaction, obtenez une vraie réponse en secondes — confirmé, introuvable, ou déjà utilisé (l'astuce du rejeu qui piège même les commerçants prudents). Aucune intégration, aucune installation technique : un compte et un navigateur, et les devinettes s'arrêtent.",
        "Le mode WhatsApp est fait pour le commerçant dont le bureau est un téléphone. Transférez le détail du paiement dans une conversation KODA — la même appli où vous gérez déjà votre activité — et la vérification revient là où vous êtes. Pas de nouvelle appli, pas de data brûlée, pas de changement d'habitudes : la porte vous rejoint là où le commerce de Kinshasa se passe vraiment.",
        "Le mode API est fait pour les plateformes, détaillants et facturiers qui veulent la vérification dans leur propre parcours de paiement : une interface développeur propre qui confirme les paiements mobile money par programme, avec webhooks pour le rapprochement et les alertes de fraude. Le même moteur qui protège un vendeur de rue protège une chaîne nationale — c'est l'architecture à cinq portes, et chaque nouvel opérateur mobile money intégré renforce toutes les portes à la fois.",
        "Les deux dernières portes n'exigent aucun smartphone. Le mode USSD fonctionne sur le téléphone le plus basique du marché : composez un code court KODA, saisissez la référence, et le verdict revient à l'écran et par SMS — sans application, sans data. Le SMS entrant est la porte mains libres : transférez (ou auto-transférez) le SMS de paiement de l'opérateur à KODA et la vérification se fait automatiquement dès qu'il arrive, sur n'importe quel appareil. Chaque porte alimente le même verrou anti-rejeu, le même score de fraude et le même registre commerçant — un code vérifié à une porte est mort pour toutes les autres.",
        "La vérification est mesurée à l'unité en ACU : vous payez en proportion des paiements que vous protégez — pas d'abonnement qui tourne à vide pendant un mois calme. Quelle que soit votre taille, cessez de faire confiance aux captures d'écran : explorez KODA et choisissez votre porte. Et si vous voulez aussi que les paiements eux-mêmes circulent sur de meilleurs rails, c'est ce que BitriPay est en train de construire.",
      ],
    },
    keywords: [
      "payment verification API Africa", "WhatsApp payment verification", "verify M-Pesa payment merchant",
      "mobile money reconciliation", "vérification paiement mobile money", "API vérification paiement", "anti-fraude mobile money commerçant",
    ],
    relatedPlatformSlugs: ["koda", "bitripay", "nzela-os"],
    author: "group",
  },
  {
    slug: "axionos-escrow-hiring-builders",
    date: "2026-08-13",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Escrow, verification, earned reputation: hiring a builder without the gamble",
      fr: "Séquestre, vérification, réputation méritée : engager un artisan sans jouer votre argent",
    },
    excerpt: {
      en: "Milestone escrow that releases money only on your approval, KYC-verified trades, reviews earned from real completed jobs — the AxionOS features that make 'cowboy builder' stories impossible by design.",
      fr: "Un séquestre par jalons qui ne libère l'argent que sur votre approbation, des artisans vérifiés KYC, des avis gagnés sur de vrais chantiers achevés — les fonctionnalités AxionOS qui rendent les histoires d'artisans véreux structurellement impossibles.",
    },
    body: {
      en: [
        "Hiring a tradesperson is one of the biggest financial decisions a household makes, and for decades it has been a gamble: deposits that vanish, quotes from strangers with purchased reviews, and no recourse when the job stalls. The directories sell you a phone number and walk away. AxionOS was built on a different premise — manage the transaction, not the lead.",
        "Feature one: verified identity. Every trade on the platform passes identity and financial verification and insurance checks before they can quote. Not a badge bought with a subscription — a gate. The 'cowboy' cannot get in the door, because the door checks.",
        "Feature two: milestone escrow. Your money sits protected and releases only when you approve each completed stage. No proof of work, no payout — which converts the classic horror story (deposit paid, builder gone) into a structural impossibility. For the trade, it works in reverse and just as powerfully: the moment you sign off a milestone, they are paid, with none of the 60-day invoice-chasing that kills small firms.",
        "Feature three: earned reputation. Reviews attach only to verified, escrowed, completed jobs — reputation cannot be purchased, only built. And SignalCore, the demand engine underneath, routes genuine local jobs to trades by territory and specialism, so professionals spend their week working instead of buying recycled leads at £15–40 each from directories that charge hundreds a month before a single job lands.",
        "Homeowners and businesses post jobs free; trades pay on success, not on hope. If you are hiring — or you are a professional tired of paying rent for contact details — explore AxionOS. It is the same governance philosophy that runs VERYX on major programmes, applied to the job on your street.",
      ],
      fr: [
        "Engager un artisan est l'une des plus grosses décisions financières d'un ménage, et depuis des décennies c'est un pari : des acomptes qui disparaissent, des devis d'inconnus aux avis achetés, et aucun recours quand le chantier s'arrête. Les annuaires vous vendent un numéro de téléphone et s'en vont. AxionOS a été construit sur une autre prémisse — gérer la transaction, pas le contact.",
        "Fonctionnalité un : l'identité vérifiée. Chaque artisan de la plateforme passe une vérification d'identité, financière et d'assurance avant de pouvoir remettre un devis. Pas un badge acheté avec un abonnement — un portail. Le « cowboy » ne peut pas entrer, parce que la porte vérifie.",
        "Fonctionnalité deux : le séquestre par jalons. Votre argent reste protégé et n'est libéré que lorsque vous approuvez chaque étape achevée. Pas de preuve de travail, pas de paiement — ce qui transforme l'histoire d'horreur classique (acompte versé, artisan disparu) en impossibilité structurelle. Pour l'artisan, cela fonctionne en sens inverse et tout aussi puissamment : dès que vous validez un jalon, il est payé, sans les 60 jours de relances de factures qui tuent les petites entreprises.",
        "Fonctionnalité trois : la réputation méritée. Les avis ne s'attachent qu'à des chantiers vérifiés, sous séquestre et achevés — la réputation ne peut pas s'acheter, seulement se construire. Et SignalCore, le moteur de demande sous-jacent, dirige de vrais chantiers locaux vers les artisans par territoire et spécialité : les professionnels passent leur semaine à travailler au lieu d'acheter des contacts recyclés à 15–40 £ pièce auprès d'annuaires qui facturent des centaines de livres par mois avant le moindre chantier.",
        "Particuliers et entreprises publient leurs projets gratuitement ; les artisans paient au succès, pas à l'espoir. Si vous engagez — ou si vous êtes un professionnel fatigué de payer un loyer pour des coordonnées — explorez AxionOS. C'est la même philosophie de gouvernance qui fait tourner VERYX sur les grands programmes, appliquée au chantier de votre rue.",
      ],
    },
    keywords: [
      "escrow payment builder UK", "hire builder safely deposit protection", "Checkatrade alternative no membership",
      "verified tradespeople Birmingham", "MyBuilder alternative", "find builder milestone payments", "protection acompte artisan",
    ],
    relatedPlatformSlugs: ["axionos", "jnseya-construction", "veryx"],
    author: "group",
  },
  {
    slug: "3jn-travel-instalments-seat-holding",
    date: "2026-08-13",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Book now, pay monthly: how 3JN Travel's seat-holding and instalments work",
      fr: "Réservez maintenant, payez chaque mois : comment fonctionnent la réservation de sièges et les paiements échelonnés de 3JN Travel",
    },
    excerpt: {
      en: "Lock your Kinshasa seat months ahead, pay in instalments matched to how families actually save, and stop gambling on fare spikes — the booking features built for the diaspora corridor, explained.",
      fr: "Bloquez votre siège pour Kinshasa des mois à l'avance, payez en échéances adaptées à la façon dont les familles épargnent vraiment, et cessez de parier sur les flambées de prix — les fonctionnalités de réservation conçues pour le corridor de la diaspora, expliquées.",
    },
    body: {
      en: [
        "The cruellest feature of corridor travel is timing: the people who most need December seats are the least able to pay for them in March. Traditional booking forces a choice between paying everything early (cash you don't have yet) or waiting (prices you won't believe). 3JN Travel's two signature features dissolve that choice.",
        "Seat-holding locks availability and price when you commit, not when you finish paying. Behind it sits the model that makes 3JN structurally different from an aggregator: inventory secured months ahead on the London, Paris and Brussels to Kinshasa corridors, without the platform carrying speculative risk — which is why the hold is real, not a 'price alert' that evaporates.",
        "Instalment payments then spread the fare across the months between booking and boarding, matching the way corridor families actually budget: steadily, from each pay cheque, towards a date that matters — a wedding, a return home, a December with family. Settlement runs through the group's own payment infrastructure, built for exactly these UK–DRC flows.",
        "Around those two features sits a full travel OS: flights, hotels and holiday rentals in one place, intelligent planning for multi-leg journeys, and — for sellers — the 3JN Vendor Partner Programme, which lets travel professionals and diaspora entrepreneurs sell corridor inventory and earn recurring commission without owning a platform.",
        "Fixed dates deserve fixed prices. Explore 3JN Travel, lock the seat while it is cheap, and let the months pay for it.",
      ],
      fr: [
        "La fonctionnalité la plus cruelle du voyage en corridor, c'est le calendrier : ceux qui ont le plus besoin de sièges en décembre sont les moins capables de les payer en mars. La réservation traditionnelle impose un choix entre tout payer tôt (un argent que vous n'avez pas encore) ou attendre (des prix que vous ne croirez pas). Les deux fonctionnalités signatures de 3JN Travel dissolvent ce choix.",
        "La réservation de sièges verrouille disponibilité et prix quand vous vous engagez, pas quand vous finissez de payer. Derrière elle se trouve le modèle qui rend 3JN structurellement différent d'un agrégateur : un inventaire sécurisé des mois à l'avance sur les corridors Londres, Paris et Bruxelles vers Kinshasa, sans risque spéculatif porté par la plateforme — c'est pourquoi le blocage est réel, pas une « alerte prix » qui s'évapore.",
        "Les paiements échelonnés étalent ensuite le tarif sur les mois entre la réservation et l'embarquement, à la façon dont les familles du corridor budgètent vraiment : régulièrement, à chaque paie, vers une date qui compte — un mariage, un retour au pays, un décembre en famille. Le règlement passe par l'infrastructure de paiement du groupe, construite précisément pour ces flux Royaume-Uni–RDC.",
        "Autour de ces deux fonctionnalités, un OS de voyage complet : vols, hôtels et locations en un seul endroit, planification intelligente des trajets à étapes, et — pour les vendeurs — le programme 3JN Vendor Partner, qui permet aux professionnels du voyage et aux entrepreneurs de la diaspora de vendre l'inventaire du corridor et de percevoir des commissions récurrentes sans posséder de plateforme.",
        "Des dates fixes méritent des prix fixes. Explorez 3JN Travel, bloquez le siège tant qu'il est abordable, et laissez les mois le payer.",
      ],
    },
    keywords: [
      "book flight pay monthly", "flight instalment plan UK", "fly now pay later Kinshasa", "payer vol en plusieurs fois",
      "billet avion Kinshasa échelonné", "hold flight price months ahead", "diaspora flight booking plan",
    ],
    relatedPlatformSlugs: ["3jn-travel", "3jn-vendor-partners", "bitripay"],
    author: "group",
  },
);

// ——— Round 3: remaining feature guides + the corridor flagship ———
articles.push(
  {
    slug: "joshrix-five-layers",
    date: "2026-08-14",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "From prompt to published game: the five layers of Joshrix Studio",
      fr: "Du prompt au jeu publié : les cinq couches de Joshrix Studio",
    },
    excerpt: {
      en: "Creation, Intelligence, Runtime, Commerce, Growth — how Joshrix turns an idea into a hosted, monetised game business without a funded team, and why the creator keeps the IP.",
      fr: "Création, Intelligence, Runtime, Commerce, Croissance — comment Joshrix transforme une idée en entreprise de jeu hébergée et monétisée sans équipe financée, et pourquoi le créateur garde la propriété intellectuelle.",
    },
    body: {
      en: [
        "The distance between a game idea and a commercial game product used to be a funded studio: designers, programmers, artists, servers, a publisher. Joshrix collapses that distance into five connected layers, and understanding them is understanding what you actually get.",
        "The Creation layer turns prompts, documents, drawings and conversations into structured game projects — you describe, it architects. The Intelligence layer is the studio staff you don't have to hire: specialised agents that reason about gameplay, code, art, game economics, retention and safety before anything ships. The Runtime layer then runs, hosts, scales and monitors every generated game — no server bills to architect, no DevOps to learn.",
        "The last two layers are where a game becomes a business. Commerce lets you sell and license games, templates, mechanics and assets in a marketplace; Growth analyses player behaviour and recommends controlled, ethical improvements — retention without dark patterns. And the IP sovereignty architecture means what you create remains yours: you are building a catalogue, not feeding someone else's.",
        "The user must never feel they are coding — they must feel they are commanding a game studio. Whether you are a solo creator in Kinshasa, a micro-studio in Birmingham or a publisher in London, explore Joshrix and command yours; the same creative stack connects to EchoStream for distribution and Movie Empire OS for film, because Groupe Nseya is building the whole creative pipeline.",
      ],
      fr: [
        "La distance entre une idée de jeu et un produit commercial était autrefois un studio financé : designers, programmeurs, artistes, serveurs, un éditeur. Joshrix réduit cette distance à cinq couches connectées, et les comprendre, c'est comprendre ce que vous obtenez vraiment.",
        "La couche Création transforme prompts, documents, dessins et conversations en projets de jeu structurés — vous décrivez, elle architecture. La couche Intelligence est le personnel de studio que vous n'avez pas à embaucher : des agents spécialisés qui raisonnent sur le gameplay, le code, l'art, l'économie du jeu, la rétention et la sécurité avant toute publication. La couche Runtime fait ensuite tourner, héberge, met à l'échelle et surveille chaque jeu généré — pas de facture serveur à architecturer, pas de DevOps à apprendre.",
        "Les deux dernières couches font d'un jeu une entreprise. Commerce vous laisse vendre et licencier jeux, modèles, mécaniques et assets dans une place de marché ; Croissance analyse le comportement des joueurs et recommande des améliorations contrôlées et éthiques — la rétention sans manipulations. Et l'architecture de souveraineté de la propriété intellectuelle signifie que ce que vous créez reste à vous : vous bâtissez un catalogue, pas celui d'un autre.",
        "L'utilisateur ne doit jamais sentir qu'il code — il doit sentir qu'il commande un studio de jeux. Créateur solo à Kinshasa, micro-studio à Birmingham ou éditeur à Londres, explorez Joshrix et commandez le vôtre ; la même pile créative se connecte à EchoStream pour la distribution et à Movie Empire OS pour le cinéma, car le Groupe Nseya construit toute la chaîne créative.",
      ],
    },
    keywords: [
      "AI game maker", "create game with AI no coding", "AI game development platform", "sell games marketplace creator",
      "créer un jeu avec IA", "studio de jeu IA", "game creation platform Africa",
    ],
    relatedPlatformSlugs: ["joshrix", "echostream", "movie-empire"],
    author: "group",
  },
  {
    slug: "jessie-os-age-bands",
    date: "2026-08-14",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Movement for ages 10 to 100: inside JESSIE-OS's five age-band modes",
      fr: "Du mouvement de 10 à 100 ans : au cœur des cinq modes par âge de JESSIE-OS",
    },
    excerpt: {
      en: "Two-minute interventions where your day actually happens, coaching that adapts from schoolchild to grandparent, streaks that respect psychology — the JESSIE-OS features the fitness industry never built.",
      fr: "Des interventions de deux minutes là où votre journée se passe vraiment, un coaching qui s'adapte de l'écolier au grand-parent, des séries qui respectent la psychologie — les fonctionnalités JESSIE-OS que l'industrie du fitness n'a jamais construites.",
    },
    body: {
      en: [
        "Fitness apps are built for people who already exercise. JESSIE-OS is built for the other 90%: the ones who sit for nine hours, know they shouldn't, and for whom a '30-minute workout' is not a small ask but an impossible one. Its core feature is the micro-movement intervention — short, frictionless, contextual bursts delivered where the sedentary day actually happens: at the desk, in the kitchen, during the school run.",
        "The five age-band modes are the feature no competitor offers. A twelve-year-old gets play-shaped movement and safe progression; a desk-bound thirty-five-year-old gets posture rescue and energy management; a seventy-year-old gets balance, strength preservation and confidence — same system, radically different experience, tuned to what each body needs and each mind responds to. Everyone else optimises for the 25–40 demographic and abandons both ends of life.",
        "Around the interventions sits the behavioural engine: streak psychology that builds habits without punishing a missed day into abandonment, wearable integrations that read your real activity instead of your intentions, and AI coaching metered through ACUs — intensive when you need it, silent when you don't, billed only for what you use.",
        "Movement that fits real life is the feature; everything else is delivery. Discover Jess Move — and if you run a school, an employer wellbeing programme or a health service, the age-band architecture was built to serve whole populations, not just individuals.",
      ],
      fr: [
        "Les applis de fitness sont construites pour les gens qui font déjà du sport. JESSIE-OS est construit pour les 90 % restants : ceux qui restent assis neuf heures, savent qu'ils ne devraient pas, et pour qui une « séance de 30 minutes » n'est pas un petit effort mais un effort impossible. Sa fonctionnalité cœur est l'intervention de micro-mouvement — des séquences courtes, sans friction, contextuelles, livrées là où la journée sédentaire se passe vraiment : au bureau, dans la cuisine, sur le trajet de l'école.",
        "Les cinq modes par tranche d'âge sont la fonctionnalité qu'aucun concurrent n'offre. Un enfant de douze ans reçoit du mouvement en forme de jeu et une progression sûre ; un trentenaire de bureau reçoit du sauvetage postural et de la gestion d'énergie ; un senior de soixante-dix ans reçoit équilibre, préservation de la force et confiance — même système, expérience radicalement différente, réglée sur ce dont chaque corps a besoin et ce à quoi chaque esprit répond. Tous les autres optimisent pour les 25–40 ans et abandonnent les deux bouts de la vie.",
        "Autour des interventions, le moteur comportemental : une psychologie des séries qui construit l'habitude sans transformer un jour manqué en abandon, des intégrations d'objets connectés qui lisent votre activité réelle plutôt que vos intentions, et un coaching IA mesuré en ACU — intensif quand vous en avez besoin, silencieux sinon, facturé seulement à l'usage.",
        "Le mouvement qui s'adapte à la vraie vie, c'est la fonctionnalité ; tout le reste n'est que livraison. Découvrez Jess Move — et si vous dirigez une école, un programme de bien-être d'entreprise ou un service de santé, l'architecture par âge a été conçue pour servir des populations entières, pas seulement des individus.",
      ],
    },
    keywords: [
      "desk exercise app", "micro workout app", "fitness app for seniors", "exercise app for kids",
      "sedentary lifestyle app", "application exercice bureau", "app fitness seniors", "workplace wellbeing app",
    ],
    relatedPlatformSlugs: ["jess-move", "health360-rdc", "studyear"],
    author: "group",
  },
  {
    slug: "tunakula-restaurant-partners",
    date: "2026-08-14",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Put your restaurant online in Kinshasa: how Tunakula works for partners",
      fr: "Mettez votre restaurant en ligne à Kinshasa : comment Tunakula fonctionne pour les partenaires",
    },
    excerpt: {
      en: "Online orders without building a website, a delivery fleet without hiring drivers, mobile money without a card machine — what joining Tunakula actually gives a Kinshasa restaurant, plus the marketing co-pilot.",
      fr: "Des commandes en ligne sans construire de site, une flotte de livraison sans embaucher de chauffeurs, le mobile money sans terminal bancaire — ce que rejoindre Tunakula apporte réellement à un restaurant de Kinshasa, avec en plus le copilote marketing.",
    },
    body: {
      en: [
        "For a Kinshasa restaurant, going online has always meant three impossible projects at once: build an ordering channel, organise deliveries, and take payments people can actually make. Tunakula CD collapses all three into one partnership — live since 2025, built for this city's realities rather than imported from someone else's.",
        "As a partner you get a digital storefront with your menu and prices, orders arriving in real time, and a structured network of independent delivery riders moving the food — no fleet to hire, no dispatcher to employ. Customers pay by mobile money, which means no card terminal, no excluded customers, and settlement that reconciles instead of a drawer of promises.",
        "The demand engines work for you beyond walk-in-replacement: corporate B2B contracts bring recurring office orders, subscriptions turn regulars into revenue you can plan on, events and catering fill the quiet days, and diaspora remittance-to-meal brings orders from London and Brussels for tables in Kinshasa — customers your dining room could never seat. And the built-in AI Growth Engine drafts your social posts and email campaigns and tells you the best time to post, a marketing department the size of a button.",
        "The next generation, NZELA-OS, will move the whole experience into WhatsApp — the conversation your customers already have open. Partners who join now are first in line. Order with Tunakula to see the customer side, and use the same door to register your restaurant.",
      ],
      fr: [
        "Pour un restaurant de Kinshasa, passer en ligne a toujours signifié trois projets impossibles à la fois : construire un canal de commande, organiser les livraisons, et encaisser des paiements que les gens peuvent réellement faire. Tunakula CD réduit les trois à un seul partenariat — en ligne depuis 2025, construit pour les réalités de cette ville plutôt qu'importé de celles d'un autre.",
        "En tant que partenaire, vous obtenez une vitrine numérique avec votre menu et vos prix, des commandes qui arrivent en temps réel, et un réseau structuré de livreurs indépendants qui transportent les repas — pas de flotte à embaucher, pas de dispatcheur à salarier. Les clients paient en mobile money : pas de terminal bancaire, pas de clients exclus, et un règlement qui se rapproche au lieu d'un tiroir de promesses.",
        "Les moteurs de demande travaillent pour vous au-delà du remplacement du comptoir : les contrats B2B apportent des commandes de bureaux récurrentes, les abonnements transforment les habitués en revenu planifiable, événements et traiteur remplissent les jours calmes, et le transfert-repas de la diaspora apporte des commandes de Londres et Bruxelles pour des tables à Kinshasa — des clients que votre salle n'aurait jamais pu asseoir. Et le moteur de croissance IA intégré rédige vos publications et campagnes email et vous dit quand publier — un service marketing de la taille d'un bouton.",
        "La génération suivante, NZELA-OS, déplacera toute l'expérience dans WhatsApp — la conversation que vos clients ont déjà ouverte. Les partenaires qui rejoignent maintenant sont premiers dans la file. Commandez avec Tunakula pour voir le côté client, et utilisez la même porte pour inscrire votre restaurant.",
      ],
    },
    keywords: [
      "restaurant delivery partner Kinshasa", "inscrire restaurant livraison Kinshasa", "vendre repas en ligne RDC",
      "partenaire livraison restaurant", "online ordering for restaurants Africa", "restaurant en ligne mobile money",
    ],
    relatedPlatformSlugs: ["tunakula-cd", "nzela-os", "koda"],
    author: "group",
  },
  {
    slug: "niche-finder-venture-briefs",
    date: "2026-08-14",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "From market gap to venture brief: what Niche Finder actually hands you",
      fr: "Du créneau de marché au dossier de venture : ce que Niche Finder vous remet vraiment",
    },
    excerpt: {
      en: "Not trend charts — build-ready briefs. How Niche Finder's discovery, validation and brief-generation features turn 'I want to start something' into 'here is exactly what to build, for whom, and why now'.",
      fr: "Pas des courbes de tendances — des dossiers prêts à construire. Comment les fonctionnalités de découverte, validation et génération de dossiers de Niche Finder transforment « je veux me lancer » en « voici exactement quoi construire, pour qui, et pourquoi maintenant ».",
    },
    body: {
      en: [
        "Market research tools sell you charts and leave you alone with them. Niche Finder's defining feature is its output: a build-ready venture brief — the market gap, the underserved customer, the demand evidence, the competitive landscape and the recommended entry wedge, assembled into a document you can act on or take to investors.",
        "Discovery scans for underserved markets, emerging categories and customer segments before they become mainstream — the gaps where demand exists but supply is broken, mispriced or absent. Validation then interrogates the gap: is the demand signal real and growing, who loses money on the problem today, and what would they pay for the fix? Evidence before conviction, so you spend capital on markets rather than hunches.",
        "The proof of the engine is this portfolio: Niche Finder is Groupe Nseya's own R&D function packaged as a product — the machine that surfaced many of the opportunities that became the ventures on this site. The same machine now works for founders choosing their next company, investors qualifying deal flow, and corporates hunting adjacent markets.",
        "Analysis is ACU-metered: pay for the intelligence you consume on each hunt, not a research retainer. Explore Niche Finder, run your first discovery — and when the brief says build, X-EXECUTE and 3JN Fund are the group's doors from brief to funded company.",
      ],
      fr: [
        "Les outils d'étude de marché vous vendent des courbes et vous laissent seul avec. La fonctionnalité fondatrice de Niche Finder est son livrable : un dossier de venture prêt à construire — le créneau, le client mal servi, les preuves de demande, le paysage concurrentiel et l'angle d'entrée recommandé, assemblés en un document sur lequel agir ou à présenter à des investisseurs.",
        "La découverte balaie les marchés mal desservis, les catégories émergentes et les segments de clientèle avant qu'ils ne deviennent grand public — les créneaux où la demande existe mais où l'offre est cassée, mal tarifée ou absente. La validation interroge ensuite le créneau : le signal de demande est-il réel et croissant, qui perd de l'argent sur ce problème aujourd'hui, et que paierait-il pour la solution ? Les preuves avant la conviction, pour dépenser le capital sur des marchés plutôt que sur des intuitions.",
        "La preuve du moteur, c'est ce portefeuille : Niche Finder est la fonction R&D du Groupe Nseya conditionnée en produit — la machine qui a fait émerger nombre des opportunités devenues les ventures de ce site. La même machine travaille désormais pour les fondateurs qui choisissent leur prochaine entreprise, les investisseurs qui qualifient leur deal flow, et les groupes qui chassent les marchés adjacents.",
        "L'analyse est mesurée en ACU : payez l'intelligence consommée à chaque exploration, pas un abonnement d'études. Explorez Niche Finder, lancez votre première découverte — et quand le dossier dit « construisez », X-EXECUTE et 3JN Fund sont les portes du groupe entre le dossier et l'entreprise financée.",
      ],
    },
    keywords: [
      "find business niche AI", "market opportunity discovery tool", "validate business idea AI", "trouver niche marché IA",
      "Exploding Topics alternative", "business idea validation tool", "étude de marché IA",
    ],
    relatedPlatformSlugs: ["niche-finder", "nseya-x-execute", "3jn-fund"],
    author: "group",
  },
  {
    slug: "openn-job-cross-border-hiring",
    date: "2026-08-14",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Opportunity without borders: how Openn Job connects employers and candidates",
      fr: "L'opportunité sans frontières : comment Openn Job connecte employeurs et candidats",
    },
    excerpt: {
      en: "A marketplace where qualified candidates meet global opportunities — simplified posting for employers, real matching instead of CV roulette, and a bridge across the UK–Africa talent corridor.",
      fr: "Une place de marché où les candidats qualifiés rencontrent des opportunités mondiales — publication simplifiée pour les employeurs, un vrai matching plutôt que la roulette des CV, et un pont sur le corridor de talents Royaume-Uni–Afrique.",
    },
    body: {
      en: [
        "Hiring is broken in both directions: employers drown in unqualified applications while qualified candidates never see the roles that fit them. Openn Job Global's marketplace attacks both sides at once — structured postings that say what the job actually requires, candidate profiles that show what a person can actually do, and matching that connects them without the roulette.",
        "For employers, the features are speed and reach: post once, reach candidates across borders, filter by verified capability rather than keyword bingo, and manage the pipeline in one place instead of an inbox. For candidates, the promise is in the name — opportunity without borders: roles in the UK, across Africa and remote-anywhere, visible to talent that traditional job boards geographically ignore.",
        "The corridor is the differentiator. Groupe Nseya operates between the UK, DRC and Dubai, and Openn Job is built for exactly that flow of talent: diaspora professionals looking homeward, African graduates reaching global employers, UK companies discovering the skills the big platforms never surface. Where LinkedIn prices recruiters out and Indeed buries candidates in volume, a focused corridor marketplace matches.",
        "Explore Openn Job to post a role or build your profile — and for organisations hiring at scale in emerging markets, its sibling Talento is coming with AI skills assessment and recruitment automation on the same rails.",
      ],
      fr: [
        "Le recrutement est cassé dans les deux sens : les employeurs se noient sous les candidatures non qualifiées pendant que les candidats qualifiés ne voient jamais les postes qui leur correspondent. La place de marché d'Openn Job Global attaque les deux côtés à la fois — des annonces structurées qui disent ce que le poste exige vraiment, des profils qui montrent ce qu'une personne sait vraiment faire, et un matching qui les connecte sans la roulette.",
        "Pour les employeurs, les fonctionnalités sont la vitesse et la portée : publiez une fois, atteignez des candidats au-delà des frontières, filtrez par capacité vérifiée plutôt qu'au bingo des mots-clés, et gérez le vivier en un seul endroit plutôt que dans une boîte mail. Pour les candidats, la promesse est dans le nom — l'opportunité sans frontières : des postes au Royaume-Uni, à travers l'Afrique et en télétravail mondial, visibles pour des talents que les sites d'emploi traditionnels ignorent géographiquement.",
        "Le corridor est le différenciateur. Le Groupe Nseya opère entre le Royaume-Uni, la RDC et Dubaï, et Openn Job est construit exactement pour ce flux de talents : les professionnels de la diaspora qui regardent vers le pays, les diplômés africains qui atteignent des employeurs mondiaux, les entreprises britanniques qui découvrent des compétences que les grandes plateformes ne font jamais remonter. Là où LinkedIn exclut les recruteurs par le prix et où Indeed noie les candidats sous le volume, une place de marché de corridor cible et matche.",
        "Explorez Openn Job pour publier un poste ou bâtir votre profil — et pour les organisations qui recrutent à grande échelle sur les marchés émergents, son jumeau Talento arrive avec l'évaluation de compétences par IA et l'automatisation du recrutement sur les mêmes rails.",
      ],
    },
    keywords: [
      "hire African talent remote", "jobs UK Africa corridor", "recruter talents africains", "emploi diaspora congolaise",
      "job board Africa international", "remote jobs DRC", "cross-border recruitment platform",
    ],
    relatedPlatformSlugs: ["openn-job-global", "talento", "nseya-x-execute"],
    author: "group",
  },
  {
    slug: "virvoo-value-sports-gear",
    date: "2026-08-14",
    category: { en: "Features", fr: "Fonctionnalités" },
    title: {
      en: "Play big without the big budget: how Virvoo keeps sports gear affordable",
      fr: "Jouez grand sans gros budget : comment Virvoo garde l'équipement sportif abordable",
    },
    excerpt: {
      en: "Multi-sport range in one cart, price intelligence that benchmarks the market daily, sourcing without the brand-tax — the Virvoo features built for students, local teams and everyday athletes.",
      fr: "Une gamme multisport dans un seul panier, une intelligence des prix qui compare le marché chaque jour, un approvisionnement sans la taxe de marque — les fonctionnalités Virvoo pensées pour les étudiants, les équipes locales et les athlètes du quotidien.",
    },
    body: {
      en: [
        "The sports industry got one thing wrong: it made access expensive. The big brands charge for sponsorship budgets and retail ceremony; the everyday athlete pays. Virvoo's founding feature is the refusal of that tax — value-engineered gear where the price reflects the product, not the marketing around it.",
        "One destination, every sport: basketball, football, American football, training and fitness in a single catalogue and a single cart, instead of a tab-per-store scavenger hunt. The range is curated for the people real sports culture actually lives with — students, local teams, weekend players, gym grinders — with modern, clean designs that don't announce their price point.",
        "Underneath sits the price-intelligence engine: market prices tracked, competitors benchmarked, bundles optimised — continuously, so 'affordable' is an engineered property, not a launch promo that quietly expires. Add a fast, simple checkout and the experience is four steps: browse your sport, pick your gear, check out in seconds, receive and perform.",
        "You don't need a big budget to play big — you need the right platform. Shop Virvoo, kit out the whole team, and keep the difference for what actually matters: playing.",
      ],
      fr: [
        "L'industrie du sport s'est trompée sur un point : elle a rendu l'accès coûteux. Les grandes marques facturent leurs budgets de sponsoring et leur cérémonie de vente ; l'athlète du quotidien paie. La fonctionnalité fondatrice de Virvoo est le refus de cette taxe — un équipement conçu pour la valeur, où le prix reflète le produit, pas le marketing autour.",
        "Une destination, tous les sports : basketball, football, football américain, entraînement et fitness dans un seul catalogue et un seul panier, au lieu d'une chasse au trésor à un onglet par boutique. La gamme est pensée pour ceux chez qui la vraie culture sportive vit — étudiants, équipes locales, joueurs du week-end, habitués de la salle — avec des designs modernes et sobres qui n'annoncent pas leur prix.",
        "En dessous tourne le moteur d'intelligence des prix : prix du marché suivis, concurrents comparés, lots optimisés — en continu, pour que « abordable » soit une propriété d'ingénierie, pas une promo de lancement qui expire en silence. Ajoutez un passage en caisse rapide et simple, et l'expérience tient en quatre étapes : parcourez votre sport, choisissez votre équipement, payez en quelques secondes, recevez et performez.",
        "Vous n'avez pas besoin d'un gros budget pour jouer grand — vous avez besoin de la bonne plateforme. Achetez sur Virvoo, équipez toute l'équipe, et gardez la différence pour ce qui compte vraiment : jouer.",
      ],
    },
    keywords: [
      "affordable sports gear online", "cheap football boots quality", "basketball gear budget", "équipement sportif pas cher",
      "kit whole team budget", "multi sport equipment store", "sports gear for students",
    ],
    relatedPlatformSlugs: ["virvoo", "ticketroyality", "vibr"],
    author: "group",
  },
  {
    slug: "envoyer-argent-rdc-vrai-cout",
    date: "2026-08-14",
    category: { en: "Guide", fr: "Guide" },
    title: {
      en: "Sending money to the DRC: the real cost, and how to stop paying it",
      fr: "Envoyer de l'argent en RDC : le vrai coût, et comment arrêter de le payer",
    },
    excerpt: {
      en: "Sub-Saharan Africa is the most expensive place on earth to send money — around 8% of every transfer, nearly triple the UN target. Here is where the money leaks, how to compare providers honestly, and the rail being built to end it.",
      fr: "L'Afrique subsaharienne est l'endroit le plus cher au monde pour envoyer de l'argent — environ 8 % de chaque transfert, près du triple de l'objectif de l'ONU. Voici où l'argent fuit, comment comparer honnêtement les prestataires, et le rail en construction pour y mettre fin.",
    },
    body: {
      en: [
        "Every month, money flows from London, Paris and Brussels to families in Kinshasa — and every month a share of it evaporates in fees. The World Bank measures it: sending money to Sub-Saharan Africa costs on average over 8% of the transfer, the highest of any region on earth and nearly triple the 3% target the United Nations set. On the money a family sends home in a year, that is a whole extra month's transfer taken by the pipeline.",
        "The leak hides in two places. The visible fee is the small one; the real cost is the exchange-rate spread — the gap between the rate you're given and the real market rate, often worth several percent and never printed on the receipt. That is why 'zero-fee transfer' offers deserve suspicion: the fee moved into the rate. To compare honestly, ignore the fee line and ask one question: how many francs actually arrive per pound sent, today, all-in?",
        "Until better rails exist, protect your transfer with discipline: always compare the arriving amount across two or three providers before sending; prefer mobile money payout over cash pickup where fees allow (it is safer and usually cheaper); avoid transferring on Fridays and holiday peaks when spreads widen; and keep your references — a paper trail matters when a payout stalls.",
        "The structural fix is a rail built for this corridor rather than rented from legacy networks — and that is exactly what BitriPay is being engineered to be: compliance-first for DRC mobile money and the London–Kinshasa corridor, double-entry ledger at the core, built to central-bank standard from day one. It is the payment backbone of the whole Groupe Nseya ecosystem, from 3JN Travel instalments to Tunakula CD diaspora meal orders — which means volume, which means pricing the incumbents cannot follow.",
        "Register your interest in BitriPay to be first on the rail at launch — and until then, compare hard, count what arrives, and stop tipping the pipeline.",
      ],
      fr: [
        "Chaque mois, l'argent coule de Londres, Paris et Bruxelles vers les familles de Kinshasa — et chaque mois, une part s'évapore en frais. La Banque mondiale le mesure : envoyer de l'argent en Afrique subsaharienne coûte en moyenne plus de 8 % du transfert, le record mondial, près du triple de l'objectif de 3 % fixé par les Nations unies. Sur ce qu'une famille envoie au pays en un an, c'est un mois entier de transfert supplémentaire pris par le tuyau.",
        "La fuite se cache à deux endroits. Les frais visibles sont la petite part ; le vrai coût est la marge de change — l'écart entre le taux qu'on vous donne et le vrai taux du marché, souvent plusieurs pour cent et jamais imprimé sur le reçu. C'est pourquoi les offres « transfert sans frais » méritent la méfiance : les frais ont déménagé dans le taux. Pour comparer honnêtement, ignorez la ligne « frais » et posez une seule question : combien de francs arrivent réellement par livre ou euro envoyé, aujourd'hui, tout compris ?",
        "En attendant de meilleurs rails, protégez votre transfert par la discipline : comparez toujours le montant qui arrive chez deux ou trois prestataires avant d'envoyer ; préférez le versement en mobile money au retrait d'espèces quand les frais le permettent (plus sûr et souvent moins cher) ; évitez d'envoyer les vendredis et pics de fêtes quand les marges s'élargissent ; et gardez vos références — une trace écrite compte quand un versement se bloque.",
        "La solution structurelle est un rail construit pour ce corridor plutôt que loué aux réseaux historiques — et c'est exactement ce que BitriPay est en train de devenir : conformité d'abord pour le mobile money de la RDC et le corridor Londres–Kinshasa, grand livre en partie double au cœur, bâti au standard banque centrale dès le premier jour. C'est la colonne vertébrale de paiement de tout l'écosystème Groupe Nseya, des paiements échelonnés de 3JN Travel aux commandes-repas de la diaspora sur Tunakula CD — donc du volume, donc des prix que les acteurs historiques ne peuvent pas suivre.",
        "Manifestez votre intérêt pour BitriPay pour être premier sur le rail au lancement — et d'ici là, comparez durement, comptez ce qui arrive, et arrêtez de donner un pourboire au tuyau.",
      ],
    },
    keywords: [
      "envoyer argent RDC", "envoyer argent Kinshasa moins cher", "send money to Congo DRC", "transfert argent Congo frais",
      "remittance fees Congo", "meilleur taux transfert RDC", "mobile money transfer DRC", "frais Western Union RDC",
    ],
    relatedPlatformSlugs: ["bitripay", "3jn-travel", "alphaafrican-wealth"],
    author: "founder",
    communitySummaries: {
      ln: "Kotinda mbongo na RDC ezali ntalo mingi: pene na 8% ya mbongo ekendaka na bafrais. Liboso ya kotinda, tala esika mibale to misato: mbongo boni ekokoma penza na Kinshasa? Kopona kaka « frais zéro » te — talo ya solo ebombami na taux ya échange. BitriPay ezali koya mpo na kokitisa ntalo yango.",
      sw: "Kutuma pesa DRC ni ghali: karibu 8% ya pesa huliwa na ada. Kabla ya kutuma, linganisha watoa huduma wawili au watatu: kiasi gani kitafika kweli Kinshasa? Usidanganywe na « ada sifuri » — gharama halisi imefichwa kwenye kiwango cha kubadilisha. BitriPay inakuja kupunguza gharama hiyo.",
    },
  },
);

// ——— Round 4: pre-launch demand capture for coming-soon ventures ———
articles.push(
  {
    slug: "rakapay-transport-revenue",
    date: "2026-08-14",
    category: { en: "Coming Soon", fr: "Bientôt" },
    title: {
      en: "Where city transport revenue leaks — and how QR collection stops it",
      fr: "Où fuient les recettes du transport urbain — et comment la collecte par QR les arrête",
    },
    excerpt: {
      en: "Between the passenger's fare and the operator's account, cash leaks at every hand it passes through. RakaPay makes every payment visible — for transport authorities, fleet owners and the drivers themselves.",
      fr: "Entre le tarif du passager et le compte de l'opérateur, l'argent liquide fuit à chaque main qu'il traverse. RakaPay rend chaque paiement visible — pour les autorités de transport, les propriétaires de flottes et les chauffeurs eux-mêmes.",
    },
    body: {
      en: [
        "Ask any fleet owner in an African city how much their vehicles earned yesterday and you will get an estimate, not a number. Cash fares pass through drivers, receivers and collectors before whatever survives reaches an account — and every hand is a place where revenue can quietly stay behind. Municipalities collecting market fees and parking levies live the same story at city scale: the money that arrives is a fraction of the money that was paid.",
        "RakaPay replaces the estimate with a record. Passengers and payers scan a QR; the payment lands digitally and is visible in real time to everyone entitled to see it — the operator's dashboard shows every vehicle's takings as they happen, the authority's view shows collections across the network, and the driver has proof of what they collected, which protects honest drivers as much as it exposes leakage.",
        "This is accountability infrastructure, not just payments: auditable records for every transaction, reconciliation that takes minutes instead of arguments, and data that turns route planning and fee-setting from guesswork into evidence. It is built for the operating reality of DRC cities — mobile money rails, offline resilience, and interfaces for collectors who are not accountants.",
        "RakaPay is in structured development, and the operators who shape the pilot will fit it to their networks. If you run a transport fleet, a market, a parking estate or a municipal collection mandate, register your interest — every payment, visible, starts with the first conversation.",
      ],
      fr: [
        "Demandez à n'importe quel propriétaire de flotte d'une ville africaine combien ses véhicules ont gagné hier et vous obtiendrez une estimation, pas un chiffre. Les tarifs en liquide passent par les chauffeurs, receveurs et collecteurs avant que ce qui survit n'atteigne un compte — et chaque main est un endroit où la recette peut discrètement rester. Les municipalités qui collectent taxes de marché et droits de stationnement vivent la même histoire à l'échelle de la ville : l'argent qui arrive est une fraction de l'argent qui a été payé.",
        "RakaPay remplace l'estimation par un registre. Passagers et payeurs scannent un QR ; le paiement arrive numériquement et devient visible en temps réel pour tous ceux qui ont le droit de le voir — le tableau de bord de l'opérateur montre les recettes de chaque véhicule au fil de l'eau, la vue de l'autorité montre les collectes sur tout le réseau, et le chauffeur a la preuve de ce qu'il a collecté, ce qui protège les chauffeurs honnêtes autant que cela expose les fuites.",
        "C'est une infrastructure de redevabilité, pas seulement de paiement : des registres auditables pour chaque transaction, un rapprochement qui prend des minutes au lieu de disputes, et des données qui transforment la planification des lignes et la fixation des tarifs en décisions fondées sur des preuves. Construit pour la réalité opérationnelle des villes de la RDC — rails mobile money, résilience hors ligne, et interfaces pour des collecteurs qui ne sont pas comptables.",
        "RakaPay est en développement structuré, et les opérateurs qui façonneront le pilote l'adapteront à leurs réseaux. Si vous gérez une flotte de transport, un marché, un parc de stationnement ou un mandat de collecte municipale, manifestez votre intérêt — chaque paiement, visible, commence par la première conversation.",
      ],
    },
    keywords: [
      "recettes transport urbain Kinshasa", "QR fare collection Africa", "digitalisation recettes municipales",
      "transport revenue leakage", "collecte taxes marché", "fleet revenue tracking Africa", "paiement QR transport",
    ],
    relatedPlatformSlugs: ["rakapay", "parksmart", "bitripay"],
    author: "group",
  },
  {
    slug: "legai-legal-capacity",
    date: "2026-08-14",
    category: { en: "Coming Soon", fr: "Bientôt" },
    title: {
      en: "Legal capacity without a law firm: what LegAI will put in your hands",
      fr: "La capacité juridique sans cabinet d'avocats : ce que LegAI mettra entre vos mains",
    },
    excerpt: {
      en: "Contract review before you sign, documents drafted in minutes, compliance you can actually follow — the AI legal operating system for the businesses and citizens the profession has never reached.",
      fr: "La revue de contrat avant de signer, des documents rédigés en minutes, une conformité que vous pouvez réellement suivre — le système d'exploitation juridique IA pour les entreprises et citoyens que la profession n'a jamais atteints.",
    },
    body: {
      en: [
        "Most businesses in most of the world sign contracts nobody qualified has read, because the ratio of lawyers to citizens makes legal review a luxury. The cost of that gap is invisible until it isn't: the clause that shifted the risk, the notice period nobody tracked, the compliance requirement discovered at penalty time.",
        "LegAI is being built to close the gap with software: contract intelligence that reads the agreement before you sign it and tells you, in plain language, what you are accepting and where the risk sits; document automation that drafts employment agreements, service contracts, leases and demand letters in minutes to a standard a professional can refine; and compliance monitoring that tracks the obligations you have actually signed up to — dates, filings, renewals — instead of leaving them to memory.",
        "The economics are the point. High-value legal output at near-zero marginal cost, metered through ACUs so a market trader reviewing one supplier agreement and a company managing a contract portfolio pay in proportion to what they use. French-language and OHADA-aware coverage is a first-class goal, because the markets that need legal capacity most are the ones global legal tech never localises for.",
        "For legal professionals, LegAI is leverage rather than replacement — the drafting and review grunt-work compressed, judgement kept human. It is in structured development now: register your interest to join the early cohort, and put a legal department where a legal bill used to be.",
      ],
      fr: [
        "La plupart des entreprises, dans la plus grande partie du monde, signent des contrats qu'aucune personne qualifiée n'a lus, parce que le ratio d'avocats par habitant fait de la revue juridique un luxe. Le coût de ce vide est invisible jusqu'au jour où il ne l'est plus : la clause qui a déplacé le risque, le préavis que personne n'a suivi, l'obligation de conformité découverte au moment de la pénalité.",
        "LegAI est construit pour combler ce vide par le logiciel : une intelligence contractuelle qui lit l'accord avant que vous ne signiez et vous dit, en langage clair, ce que vous acceptez et où se trouve le risque ; une automatisation documentaire qui rédige contrats de travail, contrats de service, baux et mises en demeure en minutes, à un niveau qu'un professionnel peut affiner ; et un suivi de conformité qui trace les obligations réellement souscrites — dates, dépôts, renouvellements — au lieu de les confier à la mémoire.",
        "L'économie est le cœur du sujet. Une production juridique à forte valeur pour un coût marginal quasi nul, mesurée en ACU : le commerçant qui fait relire un contrat fournisseur et l'entreprise qui gère un portefeuille de contrats paient en proportion de leur usage. La couverture en français et la prise en compte de l'OHADA sont des objectifs de premier rang, parce que les marchés qui ont le plus besoin de capacité juridique sont ceux que la legal tech mondiale ne localise jamais.",
        "Pour les professionnels du droit, LegAI est un levier, pas un remplacement — le travail ingrat de rédaction et de revue compressé, le jugement laissé à l'humain. Le développement structuré est en cours : manifestez votre intérêt pour rejoindre la première cohorte, et mettez un département juridique là où il y avait une facture d'avocat.",
      ],
    },
    keywords: [
      "AI contract review", "générer contrat IA", "aide juridique PME", "OHADA contract software",
      "AI legal assistant business", "revue de contrat IA", "legal tech Africa francophone",
    ],
    relatedPlatformSlugs: ["legai", "veryx", "3jn-fund"],
    author: "group",
  },
  {
    slug: "alphaafrican-diaspora-investing",
    date: "2026-08-14",
    category: { en: "Coming Soon", fr: "Bientôt" },
    title: {
      en: "The first generation with wealth to manage: investing from the diaspora",
      fr: "La première génération avec un patrimoine à gérer : investir depuis la diaspora",
    },
    excerpt: {
      en: "African professionals and the diaspora earn, remit and save — but almost nobody builds them wealth. What AlphaAfrican Wealth is being built to do, and how to be first in when it opens.",
      fr: "Les professionnels africains et la diaspora gagnent, envoient et épargnent — mais presque personne ne leur construit un patrimoine. Ce qu'AlphaAfrican Wealth est en train de devenir, et comment être premier à l'ouverture.",
    },
    body: {
      en: [
        "The African diaspora sends home more than a hundred billion dollars a year — and almost all of it is consumption, not capital. Not because the ambition is missing, but because the infrastructure is: the private banks never designed for this client, the home-country options are opaque, and the apps that do exist mostly serve one corridor or one country. A generation is earning real money with nowhere structured to grow it.",
        "AlphaAfrican Wealth is being built as that structure: AI-guided financial planning that starts from your actual life — income in pounds, family in francs, horizon in decades; portfolio construction across markets rather than betting everything on one economy or one currency; and financial education built in, because the first generation of wealth-builders inherits no playbook from the last.",
        "The corridor is the advantage. Sitting on the group's own payment rails means moving money into investments — and eventually back out to family, projects and property at home — without surrendering the percentages that legacy transfer chains take at every hop. Remittance and investment stop being separate worlds with separate fees; they become one financial life, managed deliberately.",
        "The platform is in structured development, and the early cohort will shape what gets built first. If you are earning abroad and tired of your money working for everyone except you, register your interest — the first generation with wealth to manage deserves the first platform built to manage it.",
      ],
      fr: [
        "La diaspora africaine envoie au pays plus de cent milliards de dollars par an — et presque tout est de la consommation, pas du capital. Non par manque d'ambition, mais par manque d'infrastructure : les banques privées n'ont jamais conçu pour ce client, les options du pays d'origine sont opaques, et les applis existantes servent surtout un corridor ou un pays. Une génération gagne un vrai argent sans structure pour le faire croître.",
        "AlphaAfrican Wealth est construit pour être cette structure : une planification financière guidée par l'IA qui part de votre vie réelle — revenus en livres, famille en francs, horizon en décennies ; une construction de portefeuille répartie entre marchés plutôt qu'un pari sur une seule économie ou une seule monnaie ; et une éducation financière intégrée, parce que la première génération de bâtisseurs de patrimoine n'hérite d'aucun manuel de la précédente.",
        "Le corridor est l'avantage. S'appuyer sur les rails de paiement du groupe permet de faire entrer l'argent dans les investissements — et un jour de le faire ressortir vers la famille, les projets et l'immobilier au pays — sans abandonner les pourcentages que les chaînes de transfert historiques prennent à chaque étape. Transfert et investissement cessent d'être deux mondes à deux tarifs ; ils deviennent une seule vie financière, gérée délibérément.",
        "La plateforme est en développement structuré, et la première cohorte façonnera ce qui sera construit d'abord. Si vous gagnez votre vie à l'étranger et que vous êtes fatigué de voir votre argent travailler pour tout le monde sauf vous, manifestez votre intérêt — la première génération avec un patrimoine à gérer mérite la première plateforme construite pour le gérer.",
      ],
    },
    keywords: [
      "investir depuis la diaspora", "diaspora investment platform Africa", "invest in Africa app",
      "épargne diaspora africaine", "gestion patrimoine diaspora", "African diaspora wealth management", "Risevest alternative corridor",
    ],
    relatedPlatformSlugs: ["alphaafrican-wealth", "bitripay", "3jn-fund"],
    author: "founder",
  },
);

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
