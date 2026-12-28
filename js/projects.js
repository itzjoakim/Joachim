/* designbyjoachim: projects.js
   All case-study content lives here. project.html?p=<slug> renders from it.
   The order of this list is the "Next project" order.

   cover: one of circles | phone | browser | tiles | bars (CSS artwork),
   or set image: 'images/your-file.webp' to use a real screenshot instead.
*/
/* Tremplr is hidden for now. To bring it back, paste this into the list:
  {
    slug: 'tremplr',
    name: 'Tremplr',
    role: 'Founder & developer',
    period: '2026 – now',
    summary: 'A mobile app that helps neighbourhood shops manage their shop. The first version is finished and it is now in prelaunch.',
    stack: ['Capacitor', 'Cursor', 'Laravel Forge', 'Vultr', 'Cloudflare'],
    url: '',
    cover: 'phone', // TODO: add image: 'images/tremplr.webp'
    sections: [
      {
        title: 'What I did',
        items: [
          'Founded it',
          'Designed the interface',
          'Directed the mascot, Jean-Claude',
          'Finished the first version with AI'
        ]
      }
    ]
  },
*/
window.PROJECTS = [
  {
    slug: 'mukotanyi',
    name: 'Mukotanyi',
    role: 'Web design & development',
    period: '2026 – now',
    summary: 'The online store for Mukotanyi, a clothing brand made for those who keep creating. The brand is loud, textured and personal, so the site was built to feel the same way: the clothes move across a grainy camo backdrop instead of sitting in a grid, and the story behind the brand gets as much room as the products.',
    stack: ['Next.js', 'TypeScript'],
    url: 'https://mukotanyi.com/',
    cover: 'browser',
    image: 'images/mukotanyi.webp',
    sections: [
      {
        title: 'What I did',
        text: [
          "I designed and built the whole site, everything except the logo and the product photos. The homepage works as a moving showcase: pieces cycle through the centre of the screen over an animated, grainy camo background, while the interface stays down to a few quiet icons in the corners so nothing competes with the clothes.",
          "Behind it is a shop with a page for each product and a bag. The brand manifesto has its own About page, set large so it reads like a statement rather than a paragraph, and a WhatsApp button lets customers reach the brand directly."
        ]
      }
    ],
    i18n: {
      fr: {
        role: "Design et développement web",
        summary: "La boutique en ligne de Mukotanyi, une marque de vêtements pour celles et ceux qui ne cessent de créer. La marque est forte, texturée et personnelle, alors le site a été construit pour donner la même impression : les vêtements défilent sur un fond camouflage granuleux au lieu d'être rangés dans une grille, et l'histoire de la marque a autant de place que les produits.",
        text: [
          "J'ai conçu et développé tout le site, à l'exception du logo et des photos produits. La page d'accueil fonctionne comme une vitrine en mouvement : les pièces passent au centre de l'écran sur un fond camouflage animé et granuleux, tandis que l'interface se limite à quelques icônes discrètes dans les coins, pour que rien ne fasse concurrence aux vêtements.",
          "Derrière, il y a une boutique avec une page pour chaque produit et un panier. Le manifeste de la marque a sa propre page À propos, en grand, pour qu'il se lise comme une déclaration plutôt qu'un paragraphe, et un bouton WhatsApp permet aux clients de joindre la marque directement."
        ]
      },
      sw: {
        role: "Usanifu na uundaji wa wavuti",
        summary: "Duka la mtandaoni la Mukotanyi, chapa ya mavazi kwa wale wanaoendelea kubuni. Chapa hii ni ya sauti kubwa, yenye umbile na ya binafsi, hivyo tovuti ilijengwa ili ijisikie vivyo hivyo: mavazi yanapita juu ya mandharinyuma ya kombati yenye chembechembe badala ya kukaa kwenye gridi, na hadithi ya chapa inapewa nafasi sawa na bidhaa.",
        text: [
          "Nilisanifu na kujenga tovuti nzima, kila kitu isipokuwa nembo na picha za bidhaa. Ukurasa wa mwanzo ni onyesho linalosonga: nguo zinapita katikati ya skrini juu ya mandharinyuma ya kombati yenye chembechembe inayosonga, huku kiolesura kikibaki aikoni chache tulivu pembeni ili kisishindane na mavazi.",
          "Nyuma yake kuna duka lenye ukurasa kwa kila bidhaa na kikapu. Ilani ya chapa ina ukurasa wake wa Kuhusu, kwa herufi kubwa ili isomeke kama tamko badala ya aya, na kitufe cha WhatsApp kinawawezesha wateja kuwasiliana na chapa moja kwa moja."
        ]
      },
      ln: {
        role: "Design mpe bosali ya web",
        summary: "Magazini ya internet ya Mukotanyi, marque ya bilamba mpo na baye bakobaka kokela. Marque yango ezali makasi, na texture mpe ya moto ye moko, yango wana site etongamaki mpo eyokana ndenge moko: bilamba elekaka likolo ya fond ya camouflage na esika ya kofanda na grille, mpe lisolo ya marque ezwi esika lokola biloko.",
        text: [
          "Nasalaki design mpe natongaki site mobimba, longola logo mpe bafoto ya biloko. Lokasa ya ebandeli ezali lokola vitrine oyo ezali koningana: bilamba elekaka na katikati ya écran likolo ya fond ya camouflage oyo ezali koningana, mpe interface etikali kaka na ba icône mike na ba coin mpo eloko moko te ebunda na bilamba.",
          "Sima na yango ezali na magazini na lokasa mpo na eloko moko na moko mpe panier. Manifeste ya marque ezali na lokasa na yango moko ya \"About\", na makomi minene mpo etangama lokola liloba ya makasi, kasi paragraphe te, mpe bouton ya WhatsApp esalisaka ba clients bákoka kosolola na marque mbala moko."
        ]
      }
    }
  },
  {
    slug: 'busy-bees',
    name: 'Busy Bees Foundation School',
    role: 'Web design & development',
    period: '2026',
    summary: 'The website for Busy Bees Foundation School, a nursery and primary school in Kinyinya, Kigali, that grew from 70 pupils in 2013 to more than 330 today. Parents are the main audience, so the site answers their questions in order: who the school is, how it teaches, what life there looks like, and how to apply.',
    stack: ['HTML', 'CSS', 'JavaScript'], // TODO: confirm
    url: 'https://bbfs.ac.rw/',
    cover: 'tiles',
    image: 'images/busy-bees.webp',
    sections: [
      {
        title: 'What I did',
        text: [
          "I designed and built the whole site, everything except the logo and the content. A school has a lot to say, so I organised its history, curriculum, subjects, nursery programme, clubs and the principal's message into three menus, each link with a short line saying what is behind it.",
          "The homepage tells the school's story from top to bottom: a clear promise, the numbers, the history, the Head, Heart and Hands philosophy, then school life. Admissions stay one click away everywhere, with an Apply now button in the header and a banner for the 2026 to 2027 intake, and the phone number, email and opening hours sit in a bar at the very top so parents can call or write straight away. A news section and a contact page keep it up to date."
        ]
      }
    ],
    i18n: {
      fr: {
        role: "Design et développement web",
        summary: "Le site de Busy Bees Foundation School, une école maternelle et primaire à Kinyinya, Kigali, passée de 70 élèves en 2013 à plus de 330 aujourd'hui. Les parents sont le public principal, alors le site répond à leurs questions dans l'ordre : qui est l'école, comment elle enseigne, à quoi ressemble la vie sur place, et comment s'inscrire.",
        text: [
          "J'ai conçu et développé tout le site, à l'exception du logo et des contenus. Une école a beaucoup à dire, alors j'ai organisé son histoire, son programme, ses matières, la maternelle, les clubs et le mot de la directrice en trois menus, chaque lien accompagné d'une courte phrase qui dit ce qu'il y a derrière.",
          "La page d'accueil raconte l'école de haut en bas : une promesse claire, les chiffres, l'histoire, la philosophie Tête, Cœur et Mains, puis la vie scolaire. Les inscriptions restent à un clic partout, avec un bouton Postuler dans l'en-tête et une bannière pour la rentrée 2026 à 2027, et le téléphone, l'e-mail et les horaires sont dans une barre tout en haut pour que les parents puissent appeler ou écrire tout de suite. Une rubrique actualités et une page contact permettent de garder le site à jour."
        ]
      },
      sw: {
        role: "Usanifu na uundaji wa wavuti",
        summary: "Tovuti ya Busy Bees Foundation School, shule ya chekechea na msingi huko Kinyinya, Kigali, iliyokua kutoka wanafunzi 70 mwaka 2013 hadi zaidi ya 330 leo. Wazazi ndio walengwa wakuu, hivyo tovuti inajibu maswali yao kwa mpangilio: shule ni ipi, inafundisha vipi, maisha huko yakoje, na jinsi ya kujiandikisha.",
        text: [
          "Nilisanifu na kujenga tovuti nzima, kila kitu isipokuwa nembo na maudhui. Shule ina mengi ya kusema, hivyo nilipanga historia yake, mtaala, masomo, programu ya chekechea, vilabu na ujumbe wa mkuu wa shule katika menyu tatu, kila kiungo kikiwa na mstari mfupi unaoeleza kilichopo nyuma yake.",
          "Ukurasa wa mwanzo unasimulia hadithi ya shule kutoka juu hadi chini: ahadi wazi, takwimu, historia, falsafa ya Kichwa, Moyo na Mikono, kisha maisha ya shule. Usajili uko umbali wa kubofya mara moja kila mahali, kwa kitufe cha Omba sasa kwenye kichwa cha ukurasa na bango la usajili kwa mwaka 2026 hadi 2027, na namba ya simu, barua pepe na saa za kazi ziko kwenye upau ulio juu kabisa ili wazazi waweze kupiga simu au kuandika mara moja. Sehemu ya habari na ukurasa wa mawasiliano huifanya tovuti iwe ya kisasa."
        ]
      },
      ln: {
        role: "Design mpe bosali ya web",
        summary: "Site ya Busy Bees Foundation School, kelasi ya maternelle mpe primaire na Kinyinya, Kigali, oyo ebandaki na bana 70 na 2013 mpe lelo ezali na koleka 330. Baboti nde bazali bato ya liboso, yango wana site eyanolaka mituna na bango na molongo: kelasi ezali nini, eteyaka ndenge nini, bomoi kuna ezali ndenge nini, mpe ndenge ya komikomisa.",
        text: [
          "Nasalaki design mpe natongaki site mobimba, longola logo mpe makomi. Kelasi ezali na makambo mingi ya koloba, yango wana nabongisaki lisolo na yango, programme, ba matière, maternelle, ba club mpe liloba ya directrice na ba menu misato, lien moko na moko na molongo moke oyo elobi nini ezali sima na yango.",
          "Lokasa ya ebandeli elobi lisolo ya kelasi banda likolo kino na nse: elaka ya polele, ba chiffre, lisolo, philosophie ya Motó, Motema mpe Maboko, sima bomoi ya kelasi. Ba inscription ezali na click moko bisika nyonso, na bouton \"Apply now\" na likolo mpe bandeau mpo na mobu 2026 kino 2027, mpe nimero ya telefone, e-mail mpe ba ngonga ya kofungola ezali na barre likolo mpenza mpo baboti bákoka kobenga to kokoma mbala moko. Esika ya ba nouvelles mpe lokasa ya contact esalisaka mpo site ezala sika tango nyonso."
        ]
      }
    }
  },
  {
    slug: 'bbf',
    name: 'Busy Bees Foundation',
    role: 'Web design & development',
    period: '2026',
    summary: 'The website for Busy Bees Foundation, a Rwandan non-profit that has worked on education, skills, health and economic empowerment in Kinyinya since 2013. A lot happens there, from literacy classes to kitchen gardens and a karate club, so the site leads with real stories from the field and lets visitors see the work before it asks them to support it.',
    stack: ['HTML', 'CSS', 'JavaScript'], // TODO: confirm
    url: 'https://bbf.org.rw/',
    cover: 'circles',
    image: 'images/bbf.webp',
    sections: [
      {
        title: 'What I did',
        text: [
          "I designed and built the website, organising the foundation into five clear chapters: Mission, Our Story, Programs, Impact and Contact, with a blog alongside. The four intervention areas (Training, Counseling, Culture & Sports, Education & Health) are laid out so each one is understood at a glance.",
          "A \"From the field\" timeline of dated stories runs from the founding in Giheka Village in 2013 to today's programs. Key numbers and the official Rwanda Governance Board registration come early, so trust is built before anything is asked, and every page ends with a clear next step: Get involved, Support our mission or Explore our impact."
        ]
      }
    ],
    i18n: {
      fr: {
        role: "Design et développement web",
        summary: "Le site de Busy Bees Foundation, une association rwandaise qui œuvre pour l'éducation, les compétences, la santé et l'autonomie économique à Kinyinya depuis 2013. Il s'y passe beaucoup de choses, des cours d'alphabétisation aux potagers familiaux en passant par un club de karaté, alors le site met en avant de vraies histoires du terrain et laisse les visiteurs voir le travail avant de leur demander de le soutenir.",
        text: [
          "J'ai conçu et développé le site, en organisant la fondation en cinq chapitres clairs : Mission, Notre histoire, Programmes, Impact et Contact, avec un blog à côté. Les quatre domaines d'intervention (Formation, Accompagnement, Culture et sport, Éducation et santé) sont mis en page pour que chacun se comprenne d'un coup d'œil.",
          "Une frise « Du terrain » d'histoires datées va de la création dans le village de Giheka en 2013 aux programmes d'aujourd'hui. Les chiffres clés et l'enregistrement officiel auprès du Rwanda Governance Board arrivent tôt, pour installer la confiance avant de demander quoi que ce soit, et chaque page se termine par une suite claire : S'engager, Soutenir notre mission ou Découvrir notre impact."
        ]
      },
      sw: {
        role: "Usanifu na uundaji wa wavuti",
        summary: "Tovuti ya Busy Bees Foundation, shirika lisilo la kiserikali la Rwanda linalofanya kazi ya elimu, ujuzi, afya na uwezeshaji wa kiuchumi huko Kinyinya tangu 2013. Mambo mengi hufanyika huko, kuanzia madarasa ya kusoma na kuandika hadi bustani za jikoni na klabu ya karate, hivyo tovuti inaanza na hadithi halisi kutoka uwanjani na kuwaacha wageni waone kazi kabla ya kuombwa kuiunga mkono.",
        text: [
          "Nilisanifu na kujenga tovuti, nikipanga taasisi katika sura tano zilizo wazi: Dhamira, Hadithi Yetu, Programu, Matokeo na Mawasiliano, pamoja na blogu. Maeneo manne ya utekelezaji (Mafunzo, Ushauri, Utamaduni na Michezo, Elimu na Afya) yamepangwa ili kila moja lieleweke kwa haraka.",
          "Mfuatano wa \"Kutoka uwanjani\" wa hadithi zenye tarehe unaanzia kuanzishwa katika Kijiji cha Giheka mwaka 2013 hadi programu za leo. Takwimu muhimu na usajili rasmi wa Rwanda Governance Board vinakuja mapema, ili kujenga imani kabla ya kuomba chochote, na kila ukurasa unaishia na hatua inayofuata iliyo wazi: Shiriki, Unga mkono dhamira yetu au Gundua matokeo yetu."
        ]
      },
      ln: {
        role: "Design mpe bosali ya web",
        summary: "Site ya Busy Bees Foundation, ONG ya Rwanda oyo esalaka mpo na kelasi, mayele ya misala, bokolongono mpe kosalisa bato bázwa mbongo na bango moko na Kinyinya banda 2013. Makambo mingi esalemaka kuna, banda ba classe ya kotanga mpe kokoma kino na bilanga ya ndako mpe club ya karate, yango wana site ebandaka na masolo ya solo ya terrain mpe etikaka bato bámona mosala liboso ya kosenga bango básalisa.",
        text: [
          "Nasalaki design mpe natongaki site, na kobongisa fondation na biteni mitano ya polele: Mission, Lisolo na biso, Ba programme, Impact mpe Contact, elongo na blog. Bisika minei ya mosala (Formation, Toli, Culture mpe Sport, Kelasi mpe Bokolongono) ebongisami mpo moko na moko esosolama mbala moko.",
          "Molongo ya \"Uta na terrain\" ya masolo na ba date ebandi na ebandeli na mboka Giheka na 2013 kino ba programme ya lelo. Ba chiffre ya ntina mpe enregistrement officiel na Rwanda Governance Board eyaka noki, mpo elikya ezala liboso ya kosenga eloko, mpe lokasa moko na moko esilaka na etape oyo elandi ya polele: Kota, Salisa mission na biso to Tala impact na biso."
        ]
      }
    }
  }
];

/* Cover artwork markup, shared by the project page. Keep in sync with the
   cards in index.html if you change a variant's structure. */
window.coverArt = function (variant) {
  switch (variant) {
    case 'circles': return '<div class="art"><i></i><i></i><i></i></div>';
    case 'phone': return '<div class="art"><div class="phone phone--back"><i></i><i></i><i></i><i></i></div><div class="phone"><i></i><i></i><i></i><i></i><i></i></div></div>';
    case 'browser': return '<div class="art"><div class="win"><i></i><i></i><i></i><i></i></div></div>';
    case 'tiles': return '<div class="art">' + '<i></i>'.repeat(8) + '</div>';
    case 'bars': return '<div class="art">' + [34, 52, 41, 66, 58, 79, 71].map(function (h) { return '<i style="--h:' + h + '%"></i>'; }).join('') + '</div>';
    default: return '<div class="art"></div>';
  }
};
