/**
 * Complete translations for all 29 surahs of Hizb 60 (87 to 114) + Al-Fatiha (1)
 * Languages: French (fr), English (en), Spanish (es).
 * Arabic (ar) does not need translations.
 */

export interface VerseTranslations {
  fr: string;
  en: string;
  es: string;
}

export const QURAN_TRANSLATIONS: Record<number, Record<number, VerseTranslations>> = {
  // 1. Al-Fatiha
  1: {
    1: {
      fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux.",
      en: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
      es: "En el nombre de Al-lah, el Clemente, el Misericordioso."
    },
    2: {
      fr: "Louange à Allah, Seigneur de l'univers.",
      en: "All praise is due to Allah, Lord of the worlds.",
      es: "Alabado sea Al-lah, Señor de todos los mundos."
    },
    3: {
      fr: "Le Tout Miséricordieux, le Très Miséricordieux.",
      en: "The Entirely Merciful, the Especially Merciful.",
      es: "El Clemente, el Misericordioso."
    },
    4: {
      fr: "Maître du Jour de la rétribution.",
      en: "Sovereign of the Day of Recompense.",
      es: "Soberano del Día del Juicio."
    },
    5: {
      fr: "C'est Toi seul que nous adorons, et c'est Toi dont nous implorons le secours.",
      en: "It is You we worship and You we ask for help.",
      es: "Solo a Ti adoramos y solo a Ti pedimos ayuda."
    },
    6: {
      fr: "Guide-nous dans le droit chemin.",
      en: "Guide us to the straight path.",
      es: "Guíanos por el camino recto."
    },
    7: {
      fr: "Le chemin de ceux que Tu as comblés de faveurs, non pas de ceux qui ont encouru Ta colère, ni des égarés.",
      en: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
      es: "El camino de aquellos a quienes has favorecido, no de los que han incurrido en Tu ira, ni de los extraviados."
    }
  },

  // 87. Al-A'la
  87: {
    1: {
      fr: "Glorifie le nom de ton Seigneur, le Très-Haut,",
      en: "Exalt the name of your Lord, the Most High,",
      es: "Glorifica el nombre de tu Señor, el Altísimo,"
    },
    2: {
      fr: "Qui a créé et agencé harmonieusement,",
      en: "Who created and proportioned,",
      es: "Quien todo lo ha creado con perfección y armonía,"
    },
    3: {
      fr: "Qui a déterminé chaque chose et l'a guidée,",
      en: "And Who destined and [then] guided,",
      es: "Quien determinó el destino de cada ser y lo guio,"
    },
    4: {
      fr: "Et qui a fait pousser le pâturage,",
      en: "And Who brings forth the pasture,",
      es: "Y Quien hace brotar el pasto verdeante,"
    },
    5: {
      fr: "Puis en a fait un foin sombre.",
      en: "And [then] makes it black stubble.",
      es: "Para luego convertirlo en heno oscuro."
    },
    6: {
      fr: "Nous te ferons réciter, de sorte que tu n'oublieras pas,",
      en: "We will make you recite, and you will not forget,",
      es: "Haremos que recites [el Corán] y no lo olvidarás,"
    },
    7: {
      fr: "Sauf ce qu'Allah veut. Il connaît ce qui paraît au grand jour comme ce qui est caché.",
      en: "Except what Allah should will. Indeed, He knows what is declared and what is hidden.",
      es: "Salvo lo que Al-lah quiera. Él conoce lo manifiesto y lo oculto."
    },
    8: {
      fr: "Et Nous te faciliterons la voie vers la plus grande facilité.",
      en: "And We will ease you toward ease.",
      es: "Y te facilitaremos el camino hacia la mayor facilidad."
    },
    9: {
      fr: "Rappelle donc, si le rappel est utile.",
      en: "So remind, if the reminder should benefit;",
      es: "Exhorta, pues la exhortación siempre beneficia."
    },
    10: {
      fr: "Quiconque craint Dieu s'en rappellera,",
      en: "He who fears [Allah] will be reminded,",
      es: "Se acordará quien tenga temor de Al-lah,"
    },
    11: {
      fr: "Et s'en écartera le grand malheureux,",
      en: "But the wretched one will avoid it,",
      es: "Y se apartará el desdichado,"
    },
    12: {
      fr: "Qui brûlera dans le plus grand Feu,",
      en: "[He] who will [enter and] burn in the greatest Fire,",
      es: "Aquel que entrará en el gran Fuego,"
    },
    13: {
      fr: "Où il ne mourra ni ne vivra.",
      en: "Neither dying therein nor living.",
      es: "En el cual ni morirá ni vivirá."
    },
    14: {
      fr: "Réussit certes celui qui se purifie,",
      en: "He has certainly succeeded who purifies himself,",
      es: "¡Bienaventurado quien purifica su alma,"
    },
    15: {
      fr: "Et se rappelle le nom de son Seigneur, puis prie.",
      en: "And mentions the name of his Lord and prays.",
      es: "Y recuerda el nombre de su Señor y reza!"
    },
    16: {
      fr: "Mais vous préférez plutôt la vie présente,",
      en: "But you prefer the worldly life,",
      es: "Pero vosotros preferís la vida terrenal,"
    },
    17: {
      fr: "Alors que l'au-delà est bien meilleur et plus durable.",
      en: "While the Hereafter is better and more enduring.",
      es: "Cuando la otra vida es mejor y más duradera."
    },
    18: {
      fr: "Ceci était certes consigné dans les écritures premières,",
      en: "Indeed, this is in the former scriptures,",
      es: "Esto estaba ya registrado en las primeras escrituras,"
    },
    19: {
      fr: "Les feuilles d'Abraham et de Moïse.",
      en: "The scriptures of Abraham and Moses.",
      es: "Las escrituras de Abraham y Moisés."
    }
  },

  // 88. Al-Ghashiya
  88: {
    1: {
      fr: "T'est-il parvenu le récit de l'Enveloppante ?",
      en: "Has there reached you the report of the Overwhelming [event]?",
      es: "¿Te ha llegado la noticia de lo que todo lo envolverá?"
    },
    2: {
      fr: "Ce jour-là, il y aura des visages humiliés,",
      en: "[Some] faces, that Day, will be humbled,",
      es: "Ese día habrá rostros humillados,"
    },
    3: {
      fr: "Fatigués, harassés,",
      en: "Laboring and exhausted.",
      es: "Agotados y agobiados,"
    },
    4: {
      fr: "Ils brûleront dans un Feu ardent,",
      en: "They will [enter to] burn in an intensely hot Fire.",
      es: "Arderán en un Fuego abrasador,"
    },
    5: {
      fr: "Abreuvés d'une source bouillante.",
      en: "They will be given drink from a boiling spring.",
      es: "Se les dará de beber de una fuente hirviente."
    },
    6: {
      fr: "Point de nourriture pour eux si ce n'est d'épines amères,",
      en: "For them there will be no food except from a poisonous, thorny plant,",
      es: "No tendrán más comida que espinas secas y amargas,"
    },
    7: {
      fr: "Qui ne nourrit ni n'apaise la faim.",
      en: "Which will neither nourish nor avail against hunger.",
      es: "Que no engordan ni sacian el hambre."
    },
    8: {
      fr: "Ce jour-là, il y aura des visages radieux,",
      en: "[Other] faces, that Day, will show pleasure,",
      es: "Ese día habrá otros rostros radiantes de gozo,"
    },
    9: {
      fr: "Satisfaits de leurs efforts passés,",
      en: "With their effort satisfied,",
      es: "Satisfechos por su esfuerzo,"
    },
    10: {
      fr: "Dans un Jardin élevé,",
      en: "In an elevated garden,",
      es: "En un Jardín sublime,"
    },
    11: {
      fr: "Où ils n'entendront aucune parole frivole.",
      en: "Where they will hear no unsuitable speech.",
      es: "Donde no oirán ninguna frivolidad."
    },
    12: {
      fr: "Là se trouve une source coulante.",
      en: "Within it is a flowing spring.",
      es: "Allí habrá una fuente que fluye serenamente,"
    },
    13: {
      fr: "Là sont des lits élevés,",
      en: "Within it are couches raised high,",
      es: "Allí habrá lechos elevados,"
    },
    14: {
      fr: "Des coupes posées,",
      en: "And cups put in place,",
      es: "Copas dispuestas para beber,"
    },
    15: {
      fr: "Des coussins bien rangés,",
      en: "And cushions lined up,",
      es: "Cojines colocados en hileras,"
    },
    16: {
      fr: "Et des tapis étalés.",
      en: "And carpets spread around.",
      es: "Y alfombras extendidas con hermosura."
    },
    17: {
      fr: "Ne considèrent-ils donc pas les chameaux, comment ils ont été créés ?",
      en: "Then do they not look at the camels - how they are created?",
      es: "¿Acaso no contemplan los camellos, cómo fueron creados?"
    },
    18: {
      fr: "Et le ciel, comment il a été élevé ?",
      en: "And at the sky - how it is raised?",
      es: "¿Y el cielo, cómo fue erigido en lo alto?"
    },
    19: {
      fr: "Et les montagnes, comment elles ont été ancrées ?",
      en: "And at the mountains - how they are erected?",
      es: "¿Y las montañas, cómo fueron afirmadas en la tierra?"
    },
    20: {
      fr: "Et la terre, comment elle a été aplanie ?",
      en: "And at the earth - how it is spread out?",
      es: "¿Y la tierra, cómo fue extendida?"
    },
    21: {
      fr: "Rappelle donc ! Tu n'es qu'un annonciateur du rappel,",
      en: "So remind, [O Muhammad]; you are only a reminder.",
      es: "¡Exhorta pues! Tú solo eres un recordador,"
    },
    22: {
      fr: "Tu n'as sur eux aucune autorité pour les contraindre.",
      en: "You are not over them a controller.",
      es: "No tienes autoridad para forzarlos."
    },
    23: {
      fr: "Sauf celui qui se détourne et mécroit,",
      en: "However, he who turns away and disbelieves -",
      es: "Pero quien dé la espalda y rechace la verdad,"
    },
    24: {
      fr: "Allah le châtiera du plus grand châtiment.",
      en: "Then Allah will punish him with the greatest punishment.",
      es: "Al-lah lo castigará con el castigo mayor."
    },
    25: {
      fr: "Vers Nous est certes leur retour,",
      en: "Indeed, to Us is their return,",
      es: "Ciertamente hacia Nosotros es su retorno,"
    },
    26: {
      fr: "Puis c'est à Nous qu'incombe leur reddition de comptes.",
      en: "Then indeed, upon Us is their account.",
      es: "Y a Nosotros les corresponde pedirles cuentas."
    }
  },

  // 89. Al-Fajr
  89: {
    1: { fr: "Par l'aube !", en: "By the dawn", es: "¡Por el alba!" },
    2: { fr: "Et par dix nuits bénies !", en: "And [by] ten nights", es: "¡Y por diez noches virtuosas!" },
    3: { fr: "Par le pair et l'impair !", en: "And [by] the even and the odd", es: "¡Por lo par y lo impar!" },
    4: { fr: "Et par la nuit quand elle s'écoule !", en: "And [by] the night when it passes,", es: "¡Y por la noche cuando transcurre!" },
    5: { fr: "N'est-ce pas là un serment pour un être doué de raison ?", en: "Is there [not] in [all] that an oath to inspire the one possessing reason?", es: "¿Acaso no hay en esto un juramento para el dotado de razón?" },
    6: { fr: "N'as-tu pas vu comment ton Seigneur a agi envers les Aad,", en: "Have you not considered how your Lord dealt with 'Aad -", es: "¿No has visto cómo actuó tu Señor con el pueblo de Ad," },
    7: { fr: "Iram, la cité aux colonnes altières,", en: "[With] Iram - who had lofty pillars,", es: "La tribu de Iram, la de las altas columnas," },
    8: { fr: "Dont jamais pareille ne fut créée dans le pays ?", en: "The likes of whom had never been created in the land?", es: "Cuyo semejante jamás fue creado sobre la tierra?" },
    9: { fr: "Et les Thamud qui taillaient le roc dans la vallée ?", en: "And [with] Thamud, who carved out the rocks in the valley?", es: "¿Y con los Zamud, que esculpían las rocas en el valle?" },
    10: { fr: "Et Pharaon, le maître des piquets ?", en: "And [with] Pharaoh, owner of the stakes? -", es: "¿Y con el Faraón, el dueño de las estacas y fortalezas?" },
    11: { fr: "Eux tous avaient commis des excès dans les contrées,", en: "[All of] whom oppressed within the lands", es: "Todos ellos cometieron abusos en sus tierras," },
    12: { fr: "Et y avaient multiplié la corruption.", en: "And caused therein much corruption.", es: "Y multiplicaron en ellas la corrupción." },
    13: { fr: "Ton Seigneur a alors déversé sur eux le fouet du châtiment.", en: "So your Lord poured upon them a scourge of punishment.", es: "Por eso tu Señor descargó sobre ellos el azote del castigo." },
    14: { fr: "Car ton Seigneur demeure toujours vigilant.", en: "Indeed, your Lord is in observation.", es: "En verdad, tu Señor observa todo con atención." },
    15: { fr: "Quant à l'homme, lorsque son Seigneur l'éprouve en l'honorant et le comblant de bienfaits, il dit : Mon Seigneur m'a honoré.", en: "And as for man, when his Lord tries him and [thus] is generous to him and favors him, he says, 'My Lord has honored me.'", es: "En cuanto al ser humano, cuando su Señor lo pone a prueba agraciándolo con riquezas, dice: 'Mi Señor me ha honrado'." },
    16: { fr: "Mais s'Il l'éprouve en restreignant sa subsistance, il dit : Mon Seigneur m'a humilié.", en: "But when He tries him and restricts his provision, he says, 'My Lord has humiliated me.'", es: "Pero cuando lo pone a prueba restringiendo su sustento, dice: 'Mi Señor me ha desamparado'." },
    17: { fr: "Mais non ! Vous n'honorez point l'orphelin,", en: "No! But you do not honor the orphan", es: "¡De ningún modo! Al contrario, no tratáis con bondad al huérfano," },
    18: { fr: "Et vous ne vous encouragez point à nourrir le pauvre,", en: "And you do not encourage one another to feed the poor.", es: "Ni os animáis mutuamente a alimentar al necesitado," },
    19: { fr: "Vous dévorez les héritages avec avidité,", en: "And you consume inheritance, devouring completely,", es: "Y devoráis las herencias con desmedida avidez," },
    20: { fr: "Et vous aimez les richesses d'un amour sans bornes.", en: "And you love wealth with immense love.", es: "Y amáis los bienes con un amor desmesurado." },
    21: { fr: "Mais non ! Quand la terre sera pulvérisée en poussière,", en: "No! When the earth has been leveled - pounded and crushed -", es: "¡No será así! Cuando la tierra sea allanada y pulverizada por completo," },
    22: { fr: "Et que viendra ton Seigneur, ainsi que les Anges rang après rang,", en: "And your Lord has come and the angels, rank upon rank,", es: "Y se manifieste el designio de tu Señor y los ángeles lleguen fila tras fila," },
    23: { fr: "Et qu'on amènera ce jour-là l'Enfer, ce jour-là l'homme se rappellera ; mais à quoi lui servira le rappel ?", en: "And brought [within view], that Day, is Hell - that Day, man will remember, but how will that remembrance avail him?", es: "Y ese día se haga visible el Infierno; ese día el hombre reflexionará, pero ¿de qué le servirá ya el arrepentimiento?" },
    24: { fr: "Il dira : Hélas pour moi ! Si seulement j'avais préparé pour ma vraie vie !", en: "He will say, 'Oh, I wish I had sent ahead [some good] for my life.'", es: "Dirá: '¡Ojalá hubiera hecho buenas obras para mi verdadera vida!'" },
    25: { fr: "Ce jour-là, nul ne châtiera comme Il châtie,", en: "So on that Day, none will punish [as severely as] His punishment,", es: "Ese día nadie castigará como Él castiga," },
    26: { fr: "Et nul ne liera comme Il lie.", en: "And none will bind as [tightly as] His binding.", es: "Ni nadie apresará con cadenas como Él apresa." },
    27: { fr: "Ô âme apaisée !", en: "[To the righteous it will be said], 'O reassured soul,", es: "¡Oh, alma serena y satisfecha!" },
    28: { fr: "Retourne vers ton Seigneur, satisfaite et agréée,", en: "Return to your Lord, well-pleased and pleasing [to Him],", es: "Regresa a tu Señor complacida y complaciente," },
    29: { fr: "Entre donc parmi Mes serviteurs dévoués,", en: "And enter among My [righteous] servants", es: "Entra a formar parte de Mis siervos rectos," },
    30: { fr: "Et entre dans Mon Paradis !", en: "And enter My Paradise.'", es: "¡Y entra en Mi Paraíso eterno!" }
  },

  // 90. Al-Balad
  90: {
    1: { fr: "Non ! Je jure par cette cité sacrée (La Mecque),", en: "I swear by this city, Makkah -", es: "¡Juro por esta bendita ciudad [La Meca]!" },
    2: { fr: "Et toi, tu y résides libre en cette cité,", en: "And you, [Muhammad], are free of restriction in this city -", es: "Y tú eres morador respetado en esta ciudad," },
    3: { fr: "Et par le père et ce qu'il a engendré !", en: "And [by] the father and that which was born [of him],", es: "¡Por el padre y la descendencia que engendra!" },
    4: { fr: "Certes, Nous avons créé l'homme pour une vie d'efforts constants.", en: "We have certainly created man into hardship.", es: "Que ciertamente creamos al hombre para afrontar dificultades y superarse." },
    5: { fr: "Pense-t-il donc que nul n'aura de pouvoir sur lui ?", en: "Does he think that never will anyone overcome him?", es: "¿Acaso piensa que nadie tiene poder sobre él?" },
    6: { fr: "Il dit : J'ai dépensé des richesses colossales !", en: "He says, 'I have spent wealth in abundance.'", es: "Dice orgulloso: '¡He gastado inmensas fortunas!'" },
    7: { fr: "Pense-t-il donc que nul ne l'a vu ?", en: "Does he think that no one has seen him?", es: "¿Acaso cree que nadie lo ha observado?" },
    8: { fr: "Ne lui avons-Nous pas donné deux yeux,", en: "Have We not made for him two eyes?", es: "¿Acaso no le hemos concedido dos ojos," },
    9: { fr: "Une langue et deux lèvres,", en: "And a tongue and two lips?", es: "Una lengua y dos labios," },
    10: { fr: "Et ne l'avons-Nous pas guidé vers les deux voies ?", en: "And have shown him the two ways?", es: "Y le señalamos los dos caminos: el bien y el mal?" },
    11: { fr: "Mais il n'a point franchi la voie difficile !", en: "But he has not broken through the difficult pass.", es: "Mas no se esforzó por franquear la senda escarpada." },
    12: { fr: "Et qui te dira ce qu'est la voie difficile ?", en: "And what can make you know what is [breaking through] the difficult pass?", es: "¿Y qué te hará comprender qué es la senda escarpada?" },
    13: { fr: "C'est affranchir un captif,", en: "It is the freeing of a slave", es: "Es liberar a un siervo cautivo," },
    14: { fr: "Ou nourrir, en un jour de disette,", en: "Or feeding on a day of severe hunger", es: "O alimentar en días de escasez y hambre" },
    15: { fr: "Un orphelin proche parent,", en: "An orphan of near relationship", es: "A un huérfano con lazos de parentesco," },
    16: { fr: "Ou un pauvre dans le dénuement le plus total.", en: "Or a needy person in misery", es: "O a un necesitado en la extrema pobreza." },
    17: { fr: "Puis être de ceux qui croient et s'enjoignent mutuellement la patience et la miséricorde.", en: "And then being among those who believed and advised one another to patience and mercy.", es: "Y luego ser de los que creen, se aconsejan paciencia y se prodigan misericordia." },
    18: { fr: "Ceux-là sont les compagnons de la droite félicité.", en: "Those are the companions of the right.", es: "¡Ellos serán los bienaventurados de la diestra!" },
    19: { fr: "Quant à ceux qui mécroient en Nos versets, ils sont les compagnons de la gauche,", en: "But they who disbelieved in Our signs - those are the companions of the left.", es: "Mientras que quienes rechazan Nuestros signos serán los de la siniestra," },
    20: { fr: "Sur eux se refermera un Feu impénétrable.", en: "Over them will be Fire closed in.", es: "Y un Fuego cerrado se alzará sobre ellos." }
  },

  // 91. Ash-Shams
  91: {
    1: { fr: "Par le soleil et sa clarté étincelante !", en: "By the sun and its brightness", es: "¡Por el sol y su brillante resplandor!" },
    2: { fr: "Et par la lune quand elle le suit !", en: "And [by] the moon when it follows it", es: "¡Por la luna cuando lo sigue en la noche!" },
    3: { fr: "Et par le jour quand il l'illumine !", en: "And [by] the day when it displays it", es: "¡Por el día cuando resalta su esplendor!" },
    4: { fr: "Et par la nuit quand elle l'enveloppe !", en: "And [by] the night when it covers it", es: "¡Por la noche cuando lo cubre con su manto!" },
    5: { fr: "Et par le ciel et Celui qui l'a édifié !", en: "And [by] the sky and He who built it", es: "¡Por el firmamento y Quien lo construyó con perfección!" },
    6: { fr: "Et par la terre et Celui qui l'a étendue !", en: "And [by] the earth and He who spread it", es: "¡Por la tierra y Quien la extendió con sabiduría!" },
    7: { fr: "Et par l'âme et Celui qui l'a harmonieusement façonnée,", en: "And [by] the soul and He who proportioned it", es: "¡Por el alma humana y Quien la modeló con equilibrio," },
    8: { fr: "Lui inspirant son impiété ainsi que sa piété !", en: "And inspired it [with discernment of] its wickedness and its righteousness,", es: "Inspirándole el discernimiento entre su mal y su rectitud!" },
    9: { fr: "Réussit certes celui qui la purifie,", en: "He has certainly succeeded who purifies it,", es: "¡Triunfa sin duda quien purifica su alma," },
    10: { fr: "Et perd assurément celui qui la corrompt.", en: "And he has certainly failed who instills it [with corruption].", es: "Y fracasa quien la sumerge en el extravío!" },
    11: { fr: "Les Thamud, par leur rébellion, ont crié au mensonge,", en: "Thamud denied [their prophet] by reason of their transgression,", es: "El pueblo de Zamud desmintió la verdad a causa de su soberbia," },
    12: { fr: "Lorsque le plus misérable d'entre eux se leva,", en: "When the most wretched of them was sent forth.", es: "Cuando el más desdichado de ellos se apresuró a cometer el crimen," },
    13: { fr: "Le Messager d'Allah leur dit : La chamelle d'Allah ! Laissez-la boire !", en: "And the messenger of Allah said to them, '[Do not harm] the she-camel of Allah or [prevent her from] her drink.'", es: "Y el Mensajero de Al-lah les advirtió: '¡Respetad a la camella de Al-lah y su turno de beber!'" },
    14: { fr: "Mais ils le traitèrent de menteur et égorgèrent la bête. Leur Seigneur les anéantit alors pour leur péché,", en: "But they denied him and hamstrung her. So their Lord brought down upon them destruction for their sin and leveled them.", es: "Mas lo desmintieron y la degollaron. Entonces su Señor los abatió por su pecado y los arrasó por igual," },
    15: { fr: "Et Il n'en craint aucune conséquence.", en: "And He does not fear the consequence thereof.", es: "Y Él no teme las consecuencias de Su justa sentencia." }
  },

  // 92. Al-Layl
  92: {
    1: { fr: "Par la nuit quand elle enveloppe de son ombre !", en: "By the night when it covers", es: "¡Por la noche cuando cubre todo con su sombra!" },
    2: { fr: "Par le jour quand il resplendit !", en: "And [by] the day when it appears", es: "¡Por el día cuando resplandece con su luz!" },
    3: { fr: "Et par Celui qui a créé le mâle et la femelle !", en: "And [by] He who created the male and female,", es: "¡Por Quien creó al varón y a la mujer!" },
    4: { fr: "Certes, vos efforts mènent à des fins bien différentes.", en: "Indeed, your efforts are diverse.", es: "Vuestros esfuerzos persiguen ciertamente fines muy diversos." },
    5: { fr: "Celui qui donne et craint Allah,", en: "As for he who gives and fears Allah", es: "A quien es generoso, teme a Al-lah" },
    6: { fr: "Et déclare véridique la plus belle promesse,", en: "And believes in the best [reward],", es: "Y cree firmemente en la mejor recompensa divina," },
    7: { fr: "Nous lui faciliterons la voie vers le plus grand bonheur.", en: "We will ease him toward ease.", es: "Le facilitaremos el camino hacia el mayor bienestar." },
    8: { fr: "Quant à celui qui est avare, se dispense de Dieu,", en: "But as for he who withholds and considers himself free of need", es: "En cambio, a quien es avaro, se considera autosuficiente" },
    9: { fr: "Et traite de mensonge la plus belle promesse,", en: "And denies the best [reward],", es: "Y niega la mejor recompensa," },
    10: { fr: "Nous lui faciliterons la voie vers la plus grande difficulté.", en: "We will ease him toward difficulty.", es: "Le allanaremos el camino hacia la mayor adversidad." },
    11: { fr: "Et à quoi lui serviront ses richesses quand il périra ?", en: "And what will his wealth avail him when he falls?", es: "¿De qué le servirán sus riquezas cuando caiga en la ruina?" },
    12: { fr: "C'est à Nous certes qu'incombe la guidée,", en: "Indeed, [incumbent] upon Us is guidance.", es: "Ciertamente a Nosotros corresponde mostrar la guía," },
    13: { fr: "Et à Nous appartiennent la vie dernière et la première.", en: "And indeed, to Us belongs the Hereafter and the first [life].", es: "Y a Nosotros pertenece la otra vida y la terrenal." },
    14: { fr: "Je vous ai donc mis en garde contre un Feu qui flambe,", en: "So I have warned you of a Fire which is blazing", es: "Os advierto, pues, de un Fuego abrasador," },
    15: { fr: "Où ne brûlera que le plus malheureux,", en: "None will [enter to] burn therein except the most wretched one.", es: "En el que solo entrará el más desdichado," },
    16: { fr: "Qui traite la vérité de mensonge et s'en détourne.", en: "Who had denied and turned away.", es: "Aquel que desmintió la verdad y le dio la espalda." },
    17: { fr: "Alors qu'en sera écarté le pieux,", en: "But the righteous one will avoid it -", es: "En cambio, se mantendrá lejos de él quien tema a su Señor," },
    18: { fr: "Qui donne de ses biens pour se purifier,", en: "[He] who gives [from] his wealth to purify himself", es: "Quien da de sus bienes para purificarse," },
    19: { fr: "Sans attendre de quiconque une récompense à rendre,", en: "And not [giving] for anyone having owed him a favor to be rewarded", es: "Sin esperar que nadie le devuelva ningún favor," },
    20: { fr: "Mais seulement par recherche de la Face de son Seigneur, le Très-Haut.", en: "But only seeking the countenance of his Lord, Most High.", es: "Buscando únicamente el rostro de su Señor, el Altísimo." },
    21: { fr: "Et très bientôt, il sera pleinement comblé et satisfait.", en: "And he is going to be satisfied.", es: "¡Y ciertamente quedará plenamente complacido!" }
  },

  // 93. Ad-Duha
  93: {
    1: { fr: "Par le jour montant !", en: "By the morning brightness", es: "¡Por la claridad de la mañana!" },
    2: { fr: "Et par la nuit quand elle s'étend et devient paisible !", en: "And [by] the night when it covers with darkness,", es: "¡Y por la noche cuando serena reina!" },
    3: { fr: "Ton Seigneur ne t'a ni abandonné, ni pris en haine.", en: "Your Lord has not taken leave of you, [O Muhammad], nor has He detested [you].", es: "Tu Señor no te ha abandonado ni te aborrece." },
    4: { fr: "La vie future est bien meilleure pour toi que la vie présente.", en: "And the Hereafter is better for you than the first [life].", es: "La vida futura será mucho mejor para ti que la presente." },
    5: { fr: "Et ton Seigneur te donnera tant que tu seras comblé.", en: "And your Lord is going to give you, and you will be satisfied.", es: "Y tu Señor te concederá Sus dones hasta que quedes complacido." },
    6: { fr: "Ne t'a-t-Il pas trouvé orphelin, puis t'a accordé un refuge ?", en: "Did He not find you an orphan and give [you] refuge?", es: "¿Acaso no te halló huérfano y te dio amparo?" },
    7: { fr: "Ne t'a-t-Il pas trouvé en quête, puis t'a guidé ?", en: "And He found you lost and guided [you],", es: "¿Y no te encontró en búsqueda y te guio con Su luz?" },
    8: { fr: "Et ne t'a-t-Il pas trouvé dans le besoin, puis t'a enrichi ?", en: "And He found you poor and made [you] self-sufficient.", es: "¿Y no te encontró en necesidad y te enriqueció con Su gracia?" },
    9: { fr: "Quant à l'orphelin, ne le maltraite donc point.", en: "So as for the orphan, do not oppress [him].", es: "Por tanto, no trates nunca con dureza al huérfano," },
    10: { fr: "Quant au demandeur, ne le repousse point.", en: "And as for the petitioner, do not repel [him].", es: "Ni rechaces con rudeza a quien te pida ayuda," },
    11: { fr: "Et quant au bienfait de ton Seigneur, proclame-le avec joie !", en: "But as for the favor of your Lord, report [it].", es: "¡Y proclama con agradecimiento las bendiciones de tu Señor!" }
  },

  // 94. Ash-Sharh
  94: {
    1: { fr: "N'avons-Nous pas ouvert et apaisé ta poitrine ?", en: "Did We not expand for you, [O Muhammad], your breast?", es: "¿Acaso no hemos abierto y ensanchado tu pecho de paz?" },
    2: { fr: "Et ne t'avons-Nous pas déchargé du fardeau", en: "And We removed from you your burden", es: "¿Y no te hemos liberado del pesado fardo" },
    3: { fr: "Qui accablait ton dos ?", en: "Which had weighed upon your back", es: "Que abrumaba tu espalda?" },
    4: { fr: "Et n'avons-Nous pas élevé pour toi ta renommée ?", en: "And raised high for you your repute.", es: "¿Y no elevamos tu noble mención en todo el mundo?" },
    5: { fr: "Car avec la difficulté vient certes la facilité,", en: "For indeed, with hardship [will be] ease.", es: "Pues en verdad, tras toda dificultad llega el alivio," },
    6: { fr: "Oui, avec la difficulté vient la facilité !", en: "Indeed, with hardship [will be] ease.", es: "¡Sí, verdaderamente tras toda dificultad llega el alivio!" },
    7: { fr: "Quand tu as terminé tes devoirs, lève-toi pour la prière,", en: "So when you have finished [your duties], labor hard,", es: "Así pues, cuando concluyas tus quehaceres, aplícate con devoción," },
    8: { fr: "Et vers ton Seigneur, consacre tous tes espoirs et désirs.", en: "And to your Lord direct [your] longing.", es: "¡Y anhela de corazón la complacencia de tu Señor!" }
  },

  // 95. At-Tin
  95: {
    1: { fr: "Par le figuier et l'olivier béni !", en: "By the fig and the olive", es: "¡Por la higuera y el noble olivo!" },
    2: { fr: "Et par le Mont Sinaï !", en: "And [by] Mount Sinai", es: "¡Por el sagrado Monte Sinaí!" },
    3: { fr: "Et par cette cité sûre et paisible (La Mecque) !", en: "And [by] this secure city [Makkah],", es: "¡Y por esta ciudad pacífica y segura [La Meca]!" },
    4: { fr: "Certes, Nous avons créé l'homme dans la plus parfaite harmonie,", en: "We have certainly created man in the best of stature;", es: "Que ciertamente creamos al ser humano en la más bella conformación," },
    5: { fr: "Puis Nous l'avons ramené au plus bas de la déchéance,", en: "Then We return him to the lowest of the low,", es: "Para luego relegarlo al grado más bajo," },
    6: { fr: "Sauf ceux qui croient et accomplissent de bonnes œuvres : ils auront une récompense ininterrompue.", en: "Except for those who believe and do righteous deeds, for they will have a reward uninterrupted.", es: "Salvo a los que creen y hacen el bien: ellos tendrán una recompensa inagotable." },
    7: { fr: "Après cela, qu'est-ce qui te fait encore douter du Jugement dernier ?", en: "So what yet causes you to deny the Recompense?", es: "¿Qué te induce, pues, a dudar aún del Día del Juicio?" },
    8: { fr: "Allah n'est-Il pas le plus Juste et Parfait des juges ?", en: "Is not Allah the most just of judges?", es: "¿Acaso no es Al-lah el más justo de los jueces?" }
  },

  // 96. Al-Alaq
  96: {
    1: { fr: "Lis, au nom de ton Seigneur qui a créé,", en: "Recite in the name of your Lord who created -", es: "¡Lee en el nombre de tu Señor, Quien todo lo ha creado!" },
    2: { fr: "Qui a créé l'homme d'une adhérence.", en: "Created man from a clinging substance.", es: "Creó al ser humano de un embrión adherido." },
    3: { fr: "Lis ! Et ton Seigneur est le Très Noble,", en: "Recite, and your Lord is the most Generous -", es: "¡Lee! Pues tu Señor es el Más Generoso," },
    4: { fr: "Qui a enseigné par le moyen de la plume,", en: "Who taught by the pen -", es: "Quien enseñó el uso de la pluma," },
    5: { fr: "A enseigné à l'homme ce qu'il ne savait pas.", en: "Taught man that which he knew not.", es: "Enseñó al ser humano lo que desconocía." },
    6: { fr: "Prenez garde ! L'homme dépasse certes les limites,", en: "No! [But] indeed, man transgresses", es: "¡Pero no! El hombre suele extralimitarse" },
    7: { fr: "Dès qu'il se voit comblé de richesses.", en: "Because he sees himself self-sufficient.", es: "En cuanto se contempla autosuficiente." },
    8: { fr: "Mais vers ton Seigneur est le retour ultime.", en: "Indeed, to your Lord is the return.", es: "Ciertamente hacia tu Señor es el retorno final." },
    9: { fr: "As-tu vu celui qui interdit", en: "Have you seen the one who forbids", es: "¿Has visto a aquel que prohíbe" },
    10: { fr: "À un serviteur d'accomplir sa prière ?", en: "A servant when he prays?", es: "A un siervo cuando se dispone a rezar?" },
    11: { fr: "Vois-tu s'il est sur la bonne voie,", en: "Have you seen if he is upon guidance", es: "¿Acaso no ves que este último está en la guía recta," },
    12: { fr: "Ou s'il ordonne la piété sincère ?", en: "Or enjoins righteousness?", es: "O invita a practicar la piedad sincera?" },
    13: { fr: "Vois-tu s'il traite la vérité de mensonge et s'en détourne ?", en: "Have you seen if he denies and turns away -", es: "¿Y has visto si el opositor miente y da la espalda?" },
    14: { fr: "Ne sait-il pas qu'Allah voit tout ?", en: "Does he not know that Allah sees?", es: "¿Acaso ignora que Al-lah lo ve absolutamente todo?" },
    15: { fr: "Prenez garde ! S'il ne cesse pas, Nous le saisirons par le toupet,", en: "No! If he does not desist, We will surely drag him by the forelock -", es: "¡Guárdese! Si no desiste, lo asiremos con rigor por su frente," },
    16: { fr: "Un toupet menteur et pécheur !", en: "A lying, sinning forelock.", es: "Una frente mentirosa y pecadora." },
    17: { fr: "Qu'il appelle donc son assemblée de partisans !", en: "Then let him call his associates;", es: "¡Que convoque a su clan de partidarios!" },
    18: { fr: "Nous appellerons les gardiens de l'Enfer !", en: "We will call the angels of Hell.", es: "¡Que Nosotros llamaremos a los ángeles custodios del Fuego!" },
    19: { fr: "Non ! Ne lui obéis point ; prosterne-toi et rapproche-toi de ton Seigneur !", en: "No! Do not obey him. But prostrate and draw near [to Allah].", es: "¡No le obedezcas en nada! ¡Póstrate en oración y acércate a tu Señor!" }
  },

  // 97. Al-Qadr
  97: {
    1: { fr: "Certes, Nous avons fait descendre le Coran pendant la Nuit du Destin.", en: "Indeed, We sent the Qur'an down during the Night of Decree.", es: "Ciertamente revelamos el Corán en la Noche del Destino." },
    2: { fr: "Et qui te dira ce qu'est la Nuit du Destin ?", en: "And what can make you know what is the Night of Decree?", es: "¿Y qué te hará comprender la grandeza de la Noche del Destino?" },
    3: { fr: "La Nuit du Destin est meilleure que mille mois.", en: "The Night of Decree is better than a thousand months.", es: "La Noche del Destino es mejor que mil meses enteros." },
    4: { fr: "En elle descendent les Anges ainsi que l'Esprit Gabriel, avec la permission de leur Seigneur, pour tout ordre décrété.", en: "The angels and the Spirit descend therein by permission of their Lord for every matter.", es: "En ella descienden los ángeles y el arcángel Gabriel con la venia de su Señor, con decretos de paz para todo asunto." },
    5: { fr: "Elle est paix et sérénité jusqu'à l'apparition de l'aube.", en: "Peace it is until the emergence of dawn.", es: "¡Es paz y sosiego absoluto hasta el despuntar del alba!" }
  },

  // 98. Al-Bayyina
  98: {
    1: { fr: "Les infidèles parmi les gens du Livre ainsi que les polythéistes ne pouvaient renoncer à leur croyance jusqu'à ce que leur vienne la preuve évidente :", en: "Those who disbelieved among the People of the Scripture and the polytheists were not to be parted [from misbelief] until there came to them clear evidence -", es: "Los incrédulos de la gente del Libro y los idólatras no se iban a apartar de sus errores hasta que les llegara la prueba evidente:" },
    2: { fr: "Un Messager d'Allah récitant des feuillets purs,", en: "A Messenger from Allah, reciting purified scriptures", es: "Un Mensajero de Al-lah recitando páginas purificadas," },
    3: { fr: "Contenant des prescriptions d'une droiture parfaite.", en: "Within which are correct writings.", es: "En las que hay decretos de perfecta rectitud." },
    4: { fr: "Et ceux à qui le Livre a été donné ne se sont divisés qu'après que la preuve leur fut parvenue.", en: "Nor did those who were given the Scripture become divided until after there had come to them clear evidence.", es: "Y no se dividieron los destinatarios de las escrituras sino después de llegarles la prueba clara." },
    5: { fr: "Il ne leur avait été ordonné que d'adorer Allah, Lui vouant un culte exclusif et sincère, d'accomplir la prière et d'acquitter la Zakat. Et voilà la religion de la droiture.", en: "And they were not commanded except to worship Allah, [being] sincere to Him in religion, inclining to truth, and to establish prayer and to give zakah. And that is the correct religion.", es: "Y solo se les prescribió adorar sinceramente a Al-lah, profesar el monoteísmo puro, cumplir con la oración y pagar el azaque. Esa es la religión de la rectitud." },
    6: { fr: "Ceux qui mécroient parmi les gens du Livre et les polythéistes seront dans le feu de l'Enfer pour y demeurer éternellement. Ceux-là sont la pire des créations.", en: "Indeed, they who disbelieved among the People of the Scripture and the polytheists will be in the fire of Hell, abiding eternally therein. Those are the worst of creatures.", es: "Los que se obstinan en la incredulidad arderán en el Fuego del Infierno donde morarán por siempre. Ellos son las peores criaturas." },
    7: { fr: "Quant à ceux qui croient et accomplissent de bonnes œuvres, ceux-là sont la meilleure des créations.", en: "Indeed, they who have believed and done righteous deeds - those are the best of creatures.", es: "En cambio, quienes creen y practican obras buenas son lo mejor de la creación." },
    8: { fr: "Leur récompense auprès de leur Seigneur sera les Jardins du Séjour éternel sous lesquels coulent les ruisseaux. Allah est satisfait d'eux et ils sont satisfaits de Lui. Cela est pour quiconque craint son Seigneur.", en: "Their reward with their Lord will be gardens of perpetual residence beneath which rivers flow, wherein they will abide forever, Allah being well-pleased with them and they with Him. That is for whoever has feared his Lord.", es: "Su recompensa junto a su Señor serán los Jardines del Edén por donde corren ríos, donde vivirán eternamente. Al-lah estará complacido con ellos y ellos con Él. Esa dicha es para quien teme y ama a su Señor." }
  },

  // 99. Az-Zalzala
  99: {
    1: { fr: "Quand la terre sera secouée de son ultime secousse,", en: "When the earth is shaken with its [final] earthquake", es: "¡Cuando la tierra sea sacudida por su violento temblor final!" },
    2: { fr: "Et que la terre rejettera ses lourds fardeaux,", en: "And the earth discharges its burdens", es: "Y la tierra expulse sus más pesadas cargas," },
    3: { fr: "Et que l'homme dira : Qu'a-t-elle donc ?", en: "And man says, 'What is [wrong] with it?' -", es: "Y el ser humano exclame atónito: '¿Qué le sucede?'" },
    4: { fr: "Ce jour-là, elle racontera toutes ses histoires,", en: "That Day, it will report its news", es: "Ese Día revelará todas sus noticias," },
    5: { fr: "Selon ce que ton Seigneur lui aura révélé et ordonné.", en: "Because your Lord has commanded it.", es: "Porque tu Señor le habrá ordenado hacerlo." },
    6: { fr: "Ce jour-là, les êtres humains sortiront par groupes pour voir leurs œuvres.", en: "That Day, the people will depart separated to be shown their deeds.", es: "Ese Día los humanos saldrán en grupos dispersos para contemplar sus obras." },
    7: { fr: "Quiconque fait un bien du poids d'un atome le verra,", en: "So whoever does an atom's weight of good will see it,", es: "¡Quien haya realizado el peso de un átomo de bien, lo verá!" },
    8: { fr: "Et quiconque fait un mal du poids d'un atome le verra.", en: "And whoever does an atom's weight of evil will see it.", es: "¡Y quien haya realizado el peso de un átomo de mal, lo verá!" }
  },

  // 100. Al-Adiyat
  100: {
    1: { fr: "Par les nobles coursiers qui galopent en haletant,", en: "By the racers, panting,", es: "¡Por los nobles corceles que galopan jadeando!" },
    2: { fr: "Qui font jaillir des étincelles sous leurs fers,", en: "And the producers of sparks [when] striking", es: "¡Haciendo brotar chispas al chocar con las piedras!" },
    3: { fr: "Qui fondent sur l'ennemi au matin,", en: "And the chargers at dawn,", es: "¡Lanzando su avance con la primera luz del alba!" },
    4: { fr: "Soulevant alors un épais nuage de poussière,", en: "Stirring up thereby [clouds of] dust,", es: "¡Levantando densas nubes de polvo en su carrera!" },
    5: { fr: "Pénétrant ainsi au cœur de la troupe adverse !", en: "Arriving thereby in the center collectively,", es: "¡Penetrando valientes en el centro de las filas enemigas!" },
    6: { fr: "Certes, l'homme est très ingrat envers son Seigneur,", en: "Indeed mankind, to his Lord, is ungrateful.", es: "En verdad el ser humano es a menudo ingrato con su Señor," },
    7: { fr: "Et de cela, il en est lui-même témoin.", en: "And indeed, to that he is a witness.", es: "Y él mismo es testigo consciente de ello." },
    8: { fr: "Et pour l'amour des richesses, il est certes ardent.", en: "And indeed, he is, in love of wealth, intense.", es: "Y por amor a las riquezas terrenales muestra un apego apasionado." },
    9: { fr: "Ne sait-il donc pas que lorsque ce qui est dans les tombes sera ressuscité,", en: "Does he not know that when the contents of the graves are scattered", es: "¿Acaso no sabe que cuando se descubra lo que hay en las tumbas," },
    10: { fr: "Et que ce qui est dans les poitrines sera dévoilé,", en: "And that within the breasts is obtained,", es: "Y salga a la luz cuanto guardaban los pechos," },
    11: { fr: "Certes, leur Seigneur, ce jour-là, sera parfaitement Informé d'eux tous !", en: "Indeed, their Lord with them, that Day, is [fully] Acquainted.", es: "Ciertamente su Señor ese Día estará enterado de todo cuanto hicieron!" }
  },

  // 101. Al-Qaria
  101: {
    1: { fr: "Le Fracas !", en: "The Striking Calamity -", es: "¡El Gran Cataclismo que conmociona los corazones!" },
    2: { fr: "Qu'est-ce que le Fracas ?", en: "What is the Striking Calamity?", es: "¿Qué es el Gran Cataclismo?" },
    3: { fr: "Et qui te dira ce qu'est le Fracas ?", en: "And what can make you know what is the Striking Calamity?", es: "¿Y qué te hará comprender qué es el Gran Cataclismo?" },
    4: { fr: "C'est le jour où les gens seront comme des papillons éparpillés,", en: "It is the Day when people will be like moths, dispersed,", es: "El Día en que los humanos serán como mariposas dispersas," },
    5: { fr: "Et où les montagnes seront comme de la laine cardée.", en: "And the mountains will be like wool, fluffed up.", es: "Y las inmensas montañas quedarán como copos de lana cardada." },
    6: { fr: "Quant à celui dont la balance des bonnes actions sera lourde,", en: "Then as for one whose scales are heavy [with good deeds],", es: "Aquel cuyas balanzas pesen abundantemente por sus buenas obras," },
    7: { fr: "Il vivra dans une existence pleine de félicité et de satisfaction.", en: "He will be in a pleasant life.", es: "Gozará de una vida colmada de eterna satisfacción." },
    8: { fr: "Quant à celui dont la balance sera légère,", en: "But as for one whose scales are light,", es: "En cambio, aquel cuyas balanzas resulten livianas," },
    9: { fr: "Sa demeure ultime sera un gouffre insondable.", en: "His refuge will be an abyss.", es: "Tendrá por morada un abismo profundo." },
    10: { fr: "Et qui te dira ce qu'est ce gouffre ?", en: "And what can make you know what that is?", es: "¿Y qué te hará comprender qué es ese abismo?" },
    11: { fr: "C'est un Feu ardent et incandescent !", en: "It is a Fire, intensely hot.", es: "¡Es un Fuego ardiente y abrasador!" }
  },

  // 102. At-Takathur
  102: {
    1: { fr: "La course aux richesses et au nombre vous distrait et vous passionne,", en: "Competition in [worldly] increase diverts you", es: "El afán de acumular riquezas y prestigio os distrae por completo," },
    2: { fr: "Jusqu'à ce que vous visitiez les tombes.", en: "Until you visit the graveyards.", es: "Hasta que visitáis los sepulcros." },
    3: { fr: "Mais non ! Vous saurez bientôt la vérité !", en: "No! You are going to know.", es: "¡De ningún modo! Pronto lo sabréis con certeza." },
    4: { fr: "Encore une fois, non ! Vous saurez bientôt !", en: "Then no! You are going to know.", es: "¡Sí, verdaderamente pronto lo sabréis!" },
    5: { fr: "Prenez garde ! Si seulement vous saviez de la science de la certitude !", en: "No! If you only knew with knowledge of certainty...", es: "¡Si supierais la realidad con conocimiento certero!" },
    6: { fr: "Vous verrez certes la Fournaise ardente.", en: "You will surely see the Hellfire.", es: "Sin duda contemplaréis el fuego del Infierno." },
    7: { fr: "Puis vous la verrez, assurément, avec l'œil de la certitude.", en: "Then you will surely see it with the eye of certainty.", es: "Luego lo contemplaréis con los ojos de la certeza." },
    8: { fr: "Puis, ce jour-là, vous serez très certainement interrogés sur les bienfaits reçus.", en: "Then you will surely be asked that Day about pleasure.", es: "Y ese Día seréis preguntados con detalle sobre todas las bendiciones recibidas." }
  },

  // 103. Al-Asr
  103: {
    1: { fr: "Par le Temps qui s'écoule !", en: "By time,", es: "¡Por el tiempo que transcurre veloz!" },
    2: { fr: "Certes, l'être humain est en perdition,", en: "Indeed, mankind is in loss,", es: "En verdad el ser humano está en constante pérdida," },
    3: { fr: "Sauf ceux qui croient, accomplissent les bonnes œuvres, s'enjoignent mutuellement la vérité et s'enjoignent mutuellement la patience.", en: "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience.", es: "Salvo quienes creen firmemente, practican el bien, se aconsejan mutuamente la verdad y se exhortan a la paciencia." }
  },

  // 104. Al-Humaza
  104: {
    1: { fr: "Malheur à tout calomniateur, diffamateur,", en: "Woe to every scorner and mocker", es: "¡Ay de todo murmurador que calumnia a sus semejantes!" },
    2: { fr: "Qui amasse une fortune et la compte inlassablement,", en: "Who collects wealth and [continuously] counts it.", es: "Aquel que atesora riquezas y no cesa de contarlas," },
    3: { fr: "Pensant que sa fortune le rendra immortel !", en: "He thinks that his wealth will make him immortal.", es: "Creyendo falsamente que su dinero lo hará inmortal." },
    4: { fr: "Point du tout ! Il sera certes jeté dans la Hutamah !", en: "No! He will surely be thrown into the Crusher.", es: "¡De ningún modo! Será arrojado al fuego Demoledor." },
    5: { fr: "Et qui te dira ce qu'est la Hutamah ?", en: "And what can make you know what is the Crusher?", es: "¿Y qué te hará comprender qué es el fuego Demoledor?" },
    6: { fr: "C'est le Feu d'Allah attisé,", en: "It is the fire of Allah, [eternally] fueled,", es: "Es el Fuego sagrado de Al-lah, encendido y vivaz," },
    7: { fr: "Qui monte jusqu'au tréfonds des cœurs.", en: "Which mounts directed at the hearts.", es: "Que llega a penetrar hasta las entrañas de los corazones." },
    8: { fr: "Il se refermera sur eux en voûte,", en: "Indeed, Hellfire will be closed down upon them", es: "Se cerrará herméticamente sobre ellos," },
    9: { fr: "En colonnes immenses et étirées.", en: "In extended columns.", es: "Atados a columnas de inmensa altura." }
  },

  // 105. Al-Fil
  105: {
    1: { fr: "N'as-tu pas vu comment ton Seigneur a agi envers les gens de l'Éléphant ?", en: "Have you not considered, [O Muhammad], how your Lord dealt with the companions of the elephant?", es: "¿Acaso no viste cómo actuó tu Señor con el ejército del elefante?" },
    2: { fr: "N'a-t-Il pas rendu leur ruse vaine et confuse ?", en: "Did He not make their plan into misguidance?", es: "¿No hizo que su artero plan fracasara por completo?" },
    3: { fr: "Et envoyé sur eux des oiseaux par volées successives,", en: "And He sent against them birds in flocks,", es: "¿Y envió contra ellos bandadas de pájaros en vuelo," },
    4: { fr: "Qui leur lançaient des pierres d'argile cuite,", en: "Striking them with stones of hard clay,", es: "Que les arrojaban piedras de arcilla incandescente," },
    5: { fr: "Les rendant semblables à une paille mâchée et broyée ?", en: "And He made them like eaten straw.", es: "Dejándolos devastados como paja comida por el ganado?" }
  },

  // 106. Quraysh
  106: {
    1: { fr: "Pour le pacte coutumier des Quraysh,", en: "For the accustomed security of the Quraysh -", es: "Por la protección y costumbre de los coraichitas," },
    2: { fr: "Leur sécurité durant le voyage d'hiver et d'été !", en: "Their accustomed security [in] the caravan of winter and summer -", es: "Su costumbre de emprender las caravanas de invierno y de verano," },
    3: { fr: "Qu'ils adorent donc le Seigneur de cette Maison sacrée (la Kaaba),", en: "Let them worship the Lord of this House,", es: "Que adoren al Señor de esta sagrada Casa [la Kaaba]," },
    4: { fr: "Qui les a nourris contre la faim et rassurés contre toute peur !", en: "Who has fed them, [saving them] from hunger and made them safe, [saving them] from fear.", es: "Quien los alimentó protegiéndolos del hambre y les brindó seguridad ante el temor." }
  },

  // 107. Al-Ma'un
  107: {
    1: { fr: "As-tu vu celui qui traite de mensonge la Rétribution dernière ?", en: "Have you seen the one who denies the Recompense?", es: "¿Has visto a aquel que desmiente el Juicio final?" },
    2: { fr: "C'est bien lui qui repousse l'orphelin avec dureté,", en: "For that is the one who drives away the orphan", es: "Ese es quien rechaza al huérfano con aspereza," },
    3: { fr: "Et qui n'encourage point à nourrir le pauvre.", en: "And does not encourage the feeding of the poor.", es: "Y no promueve alimentar al necesitado." },
    4: { fr: "Malheur donc à ceux qui prient,", en: "So woe to those who pray", es: "¡Ay de aquellos que oran" },
    5: { fr: "Tout en étant négligents envers leur prière,", en: "[But] who are heedless of their prayer -", es: "Siendo negligentes y olvidadizos con sus rezos," },
    6: { fr: "Ceux qui ne font que paraître et se donner en spectacle,", en: "Those who make a show [of their deeds]", es: "Aquellos que solo oran por mera ostentación," },
    7: { fr: "Et refusent de prêter la moindre aide et le plus petit ustensile !", en: "And withhold [simple] assistance.", es: "Y niegan hasta el más elemental acto de auxilio o utensilio prestado!" }
  },

  // 108. Al-Kawthar
  108: {
    1: { fr: "Certes, Nous t'avons accordé l'Abondance infinie (Al-Kawthar).", en: "Indeed, We have granted you, [O Muhammad], al-Kawthar.", es: "En verdad te hemos concedido la Gracia y Abundancia infinita [Al-Kawzar]." },
    2: { fr: "Prie donc ton Seigneur avec dévotion, et accomplis le sacrifice !", en: "So pray to your Lord and sacrifice [to Him alone].", es: "Ora, pues, a tu Señor y conságrale tu ofrenda con gratitud." },
    3: { fr: "Certes, c'est celui qui te hait qui sera privé de toute postérité.", en: "Indeed, your enemy is the one cut off.", es: "Ciertamente aquel que te aborrece es el que quedará sin posteridad ni bendición." }
  },

  // 109. Al-Kafirun
  109: {
    1: { fr: "Dis : Ô vous les infidèles !", en: "Say, 'O disbelievers,", es: "Di: '¡Oh, vosotros los que no creéis!" },
    2: { fr: "Je n'adore pas ce que vous adorez,", en: "I do not worship what you worship.", es: "Yo no adoro lo que vosotros adoráis," },
    3: { fr: "Et vous n'êtes pas adorateurs de ce que j'adore.", en: "Nor are you worshippers of what I worship.", es: "Ni vosotros adoráis a Quien yo adoro." },
    4: { fr: "Je ne suis pas adorateur de ce que vous avez adoré,", en: "Nor will I be a worshipper of what you worship.", es: "Jamás rendiré culto a lo que habéis adorado," },
    5: { fr: "Et vous n'êtes pas adorateurs de ce que j'adore.", en: "Nor will you be worshippers of what I worship.", es: "Ni vosotros adoráis a Quien yo adoro." },
    6: { fr: "À vous votre religion, et à moi ma religion !", en: "For you is your religion, and for me is my religion.'", es: "Vosotros tenéis vuestra religión, y yo tengo la mía.'" }
  },

  // 110. An-Nasr
  110: {
    1: { fr: "Lorsque viennent le secours d'Allah et la victoire éclatante,", en: "When the victory of Allah has come and the conquest,", es: "Cuando llegue el auxilio de Al-lah y la gran victoria," },
    2: { fr: "Et que tu vois les gens entrer en foule dans la religion d'Allah,", en: "And you see the people entering into the religion of Allah in multitudes,", es: "Y veas a la gente abrazar la religión de Al-lah en multitudes," },
    3: { fr: "Glorifie alors les louanges de ton Seigneur et implore Son pardon. Certes, Il est le Grand Accueillant au repentir.", en: "Then exalt [Him] with praise of your Lord and ask forgiveness of Him. Indeed, He is ever Accepting of repentance.", es: "Glorifica a tu Señor con alabanzas y pide Su perdón; ciertamente Él acepta el sincero arrepentimiento." }
  },

  // 111. Al-Masad
  111: {
    1: { fr: "Périssent les deux mains d'Abou Lahab, et qu'il périsse lui-même !", en: "May the hands of Abu Lahab be ruined, and ruined is he.", es: "¡Que perezcan las dos manos de Abu Lahab, y perezca él mismo!" },
    2: { fr: "Ni ses richesses ni ce qu'il a acquis ne lui ont servi à rien.", en: "His wealth will not avail him or that which he gained.", es: "De nada le valieron sus riquezas ni todo cuanto acumuló." },
    3: { fr: "Il brûlera bientôt dans un Feu plein de flammes,", en: "He will [enter to] burn in a Fire of [blazing] flame", es: "Pronto arderá en un Fuego de abrasadoras llamas," },
    4: { fr: "De même que sa femme, la porteuse de bois d'épines,", en: "And his wife [as well] - the carrier of firewood.", es: "Junto con su esposa, la portadora de leña con espinas," },
    5: { fr: "Portant à son cou une corde rugueuse de fibres de palmier.", en: "Around her neck is a rope of [twisted] fiber.", es: "Llevando atada a su cuello una áspera soga de fibras trenzadas." }
  },

  // 112. Al-Ikhlas
  112: {
    1: { fr: "Dis : Il est Allah, Unique,", en: "Say, 'He is Allah, [who is] One,", es: "Di: 'Él es Al-lah, Uno y Único," },
    2: { fr: "Allah, Le Seul à être imploré pour ce que nous désirons (Le Refuge éternel),", en: "Allah, the Eternal Refuge.", es: "Al-lah, el Señor Absoluto, de Quien todos necesitan y Él no necesita de nadie," },
    3: { fr: "Il n'a jamais engendré, n'a pas été engendré non plus,", en: "He neither begets nor is born,", es: "No engendró ni fue engendrado," },
    4: { fr: "Et nul n'est égal ni comparable à Lui.", en: "Nor is there to Him any equivalent.'", es: "Y no hay nada ni nadie semejante a Él.'" }
  },

  // 113. Al-Falaq
  113: {
    1: { fr: "Dis : Je cherche protection auprès du Seigneur de l'aube naissante,", en: "Say, 'I seek refuge in the Lord of daybreak", es: "Di: 'Me refugio en el Señor del alba luminosa," },
    2: { fr: "Contre le mal des êtres qu'Il a créés,", en: "From the evil of that which He created", es: "Del mal de cuanto ha creado," },
    3: { fr: "Contre le mal de l'obscurité quand elle s'approfondit,", en: "And from the evil of darkness when it settles", es: "Del mal de la noche cuando extiende sus sombras," },
    4: { fr: "Contre le mal de celles qui soufflent sur les nœuds,", en: "And from the evil of the blowers in knots", es: "Del mal de quienes soplan en los nudos con hechicería," },
    5: { fr: "Et contre le mal de l'envieux quand il envie.", en: "And from the evil of an envier when he envies.'", es: "Y del mal del envidioso cuando siente envidia.'" }
  },

  // 114. An-Nas
  114: {
    1: { fr: "Dis : Je cherche protection auprès du Seigneur des êtres humains,", en: "Say, 'I seek refuge in the Lord of mankind,", es: "Di: 'Me refugio en el Señor de los seres humanos," },
    2: { fr: "Le Roi souverain des êtres humains,", en: "The Sovereign of mankind,", es: "El Soberano Rey de los seres humanos," },
    3: { fr: "Le Dieu adoré des êtres humains,", en: "The God of mankind,", es: "El único Dios de los seres humanos," },
    4: { fr: "Contre le mal du tentateur sournois qui se dérobe,", en: "From the evil of the retreating whisperer -", es: "Del mal del susurrador furtivo que acecha en las sombras," },
    5: { fr: "Qui insuffle le doute et le mal dans les cœurs des hommes,", en: "Who whispers [evil] into the breasts of mankind -", es: "Aquel que susurra tentaciones en los corazones," },
    6: { fr: "Qu'il soit d'entre les djinns ou d'entre les hommes.", en: "From among the jinn and mankind.'", es: "Ya provenga de entre los genios o de entre los propios humanos.'" }
  }
};
