/**
 * Full Hizb 60 (الحزب الستون كاملاً من القرآن الكريم)
 * From Surah Al-A'la (87) to Surah An-Nas (114) + Surah Al-Fatiha (1)
 * Complete with proper Tashkeel, Spanish translations, and EveryAyah recitation audio.
 */

export interface QuranVerse {
  number: number;
  text: string;
  meaning: string;
  audioUrl: string;
}

export interface QuranSurah {
  number: number;
  name: string;
  nameArabic: string;
  nameEs: string;
  versesCount: number;
  revelationType: 'مَكِّيَّة' | 'مَدَنِيَّة';
  description: string;
  verses: QuranVerse[];
}

const getAyahAudio = (surahNum: number, ayahNum: number): string => {
  const s = String(surahNum).padStart(3, '0');
  const a = String(ayahNum).padStart(3, '0');
  return `https://everyayah.com/data/Alafasy_128kbps/${s}${a}.mp3`;
};

export const FULL_HIZB_60_SURAHS: QuranSurah[] = [
  // 1. Al-Fatiha (أم الكتاب)
  {
    number: 1,
    name: 'Al-Fatiha',
    nameArabic: 'سُورَةُ الفَاتِحَةِ',
    nameEs: 'La Apertura (Al-Fatiha)',
    versesCount: 7,
    revelationType: 'مَكِّيَّة',
    description: 'أُمُّ الكِتَابِ وَأَعْظَمُ سُورَةٍ فِي القُرْآنِ الكَرِيمِ، نَفْتَتِحُ بِهَا كُلَّ صَلَاةٍ',
    verses: [
      { number: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', meaning: 'En el nombre de Al-lah, el Clemente, el Misericordioso', audioUrl: getAyahAudio(1, 1) },
      { number: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', meaning: 'Alabado sea Al-lah, Señor de todos los mundos', audioUrl: getAyahAudio(1, 2) },
      { number: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ', meaning: 'El Clemente, el Misericordioso', audioUrl: getAyahAudio(1, 3) },
      { number: 4, text: 'مَالِكِ يَوْمِ الدِّينِ', meaning: 'Soberano del Día del Juicio', audioUrl: getAyahAudio(1, 4) },
      { number: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ', meaning: 'Solo a Ti adoramos y solo a Ti pedimos ayuda', audioUrl: getAyahAudio(1, 5) },
      { number: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ', meaning: 'Guíanos por el camino recto', audioUrl: getAyahAudio(1, 6) },
      { number: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ', meaning: 'El camino de aquellos a quienes has favorecido', audioUrl: getAyahAudio(1, 7) }
    ]
  },

  // 87. Al-A'la (بداية الحزب الستون)
  {
    number: 87,
    name: "Al-A'la",
    nameArabic: 'سُورَةُ الأَعْلَى',
    nameEs: "El Altísimo (Al-A'la)",
    versesCount: 19,
    revelationType: 'مَكِّيَّة',
    description: 'بِدَايَةُ الحِزْبِ السِّتِّينَ، تَدْعُونَا لِتَسْبِيحِ اللهِ العَظِيمِ خَالِقِ الكَوْنِ',
    verses: [
      { number: 1, text: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى', meaning: 'Glorifica el nombre de tu Señor, el Altísimo', audioUrl: getAyahAudio(87, 1) },
      { number: 2, text: 'الَّذِي خَلَقَ فَسَوَّىٰ', meaning: 'Que creó todas las cosas con perfecta armonía', audioUrl: getAyahAudio(87, 2) },
      { number: 3, text: 'وَالَّذِي قَدَّرَ فَهَدَىٰ', meaning: 'Y que decretó el destino de cada criatura y la guió', audioUrl: getAyahAudio(87, 3) },
      { number: 4, text: 'وَالَّذِي أَخْرَجَ الْمَرْعَىٰ', meaning: 'Y que hace brotar los pastos verdes', audioUrl: getAyahAudio(87, 4) },
      { number: 5, text: 'فَجَعَلَهُ غُثَاءً أَحْوَىٰ', meaning: 'Y luego los convierte en heno seco y oscuro', audioUrl: getAyahAudio(87, 5) },
      { number: 6, text: 'سَنُقْرِئُكَ فَلَا تَنسَىٰ', meaning: 'Haremos que recites el Corán y no olvidarás nada', audioUrl: getAyahAudio(87, 6) },
      { number: 7, text: 'إِلَّا مَا شَاءَ اللَّهُ ۚ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَىٰ', meaning: 'Salvo lo que Al-lah quiera; Él conoce lo manifiesto y lo oculto', audioUrl: getAyahAudio(87, 7) },
      { number: 8, text: 'وَنُيَسِّرُكَ لِلْيُسْرَىٰ', meaning: 'Y te facilitaremos el camino del bien y la facilidad', audioUrl: getAyahAudio(87, 8) },
      { number: 9, text: 'فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ', meaning: 'Aconseja a la gente mientras el recuerdo sea beneficioso', audioUrl: getAyahAudio(87, 9) },
      { number: 10, text: 'سَيَذَّكَّرُ مَن يَخْشَىٰ', meaning: 'Prestará atención y aprenderá quien teme a Dios', audioUrl: getAyahAudio(87, 10) },
      { number: 11, text: 'وَيَتَجَنَّبُهَا الْأَشْقَى', meaning: 'Y se apartará de ella el desdichado', audioUrl: getAyahAudio(87, 11) },
      { number: 12, text: 'الَّذِي يَصْلَى النَّارَ الْكُبْرَىٰ', meaning: 'Aquel que entrará en el gran Fuego', audioUrl: getAyahAudio(87, 12) },
      { number: 13, text: 'ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَىٰ', meaning: 'Donde ni morirá para descansar ni vivirá en paz', audioUrl: getAyahAudio(87, 13) },
      { number: 14, text: 'قَدْ أَفْلَحَ مَن تَزَكَّىٰ', meaning: 'Ciertamente habrá triunfado quien purifique su alma', audioUrl: getAyahAudio(87, 14) },
      { number: 15, text: 'وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ', meaning: 'Y recuerde el nombre de su Señor y rece', audioUrl: getAyahAudio(87, 15) },
      { number: 16, text: 'بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا', meaning: 'Pero vosotros preferís la vida mundanal pasajera', audioUrl: getAyahAudio(87, 16) },
      { number: 17, text: 'وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ', meaning: 'Cuando la Otra Vida es infinitamente mejor y eterna', audioUrl: getAyahAudio(87, 17) },
      { number: 18, text: 'إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ', meaning: 'Ciertamente esto estaba ya en las primeras escrituras', audioUrl: getAyahAudio(87, 18) },
      { number: 19, text: 'صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ', meaning: 'En las páginas sagradas de Abraham y de Moisés', audioUrl: getAyahAudio(87, 19) }
    ]
  },

  // 88. Al-Ghashiyah
  {
    number: 88,
    name: 'Al-Ghashiyah',
    nameArabic: 'سُورَةُ الغَاشِيَةِ',
    nameEs: 'La Envolvente (Al-Ghashiyah)',
    versesCount: 26,
    revelationType: 'مَكِّيَّة',
    description: 'تَصِفُ يَوْمَ القِيَامَةِ وَنَعِيمَ أَهْلِ الجَنَّةِ وَعَظَمَةَ خَلْقِ الإِبِلِ وَالسَّمَاءِ',
    verses: [
      { number: 1, text: 'هَلْ أَتَاكَ حَدِيثُ الْغَاشِيَةِ', meaning: '¿Te ha llegado la noticia del evento que lo cubrirá todo?', audioUrl: getAyahAudio(88, 1) },
      { number: 2, text: 'وُجُوهٌ يَوْمَئِذٍ خَاشِعَةٌ', meaning: 'Ese día habrá rostros humillados y temerosos', audioUrl: getAyahAudio(88, 2) },
      { number: 3, text: 'عَامِلَةٌ نَّاصِبَةٌ', meaning: 'Agotados por sus malas obras', audioUrl: getAyahAudio(88, 3) },
      { number: 4, text: 'تَصْلَىٰ نَارًا حَامِيَةً', meaning: 'Entrarán en un fuego abrasador', audioUrl: getAyahAudio(88, 4) },
      { number: 5, text: 'تُسْقَىٰ مِنْ عَيْنٍ آنِيَةٍ', meaning: 'Se les dará a beber de una fuente hirviente', audioUrl: getAyahAudio(88, 5) },
      { number: 6, text: 'لَّيْسَ لَهُمْ طَعَامٌ إِلَّا مِن ضَرِيعٍ', meaning: 'No tendrán más alimento que espinas secas y amargas', audioUrl: getAyahAudio(88, 6) },
      { number: 7, text: 'لَّا يُسْمِنُ وَلَا يُغْنِي مِن جُوعٍ', meaning: 'Que no nutre ni quita el hambre', audioUrl: getAyahAudio(88, 7) },
      { number: 8, text: 'وُجُوهٌ يَوْمَئِذٍ نَّاعِمَةٌ', meaning: 'Otros rostros ese día estarán resplandecientes y dichosos', audioUrl: getAyahAudio(88, 8) },
      { number: 9, text: 'لِّسَعْيِهَا رَاضِيَةٌ', meaning: 'Satisfechos con el fruto de sus buenas acciones', audioUrl: getAyahAudio(88, 9) },
      { number: 10, text: 'فِي جَنَّةٍ عَالِيَةٍ', meaning: 'En un Jardín elevado del Paraíso', audioUrl: getAyahAudio(88, 10) },
      { number: 11, text: 'لَّا تَسْمَعُ فِيهَا لَاغِيَةً', meaning: 'Donde no escucharán palabra vana o desagradable', audioUrl: getAyahAudio(88, 11) },
      { number: 12, text: 'فِيهَا عَيْنٌ جَارِيَةٌ', meaning: 'En él fluirá un manantial cristalino', audioUrl: getAyahAudio(88, 12) },
      { number: 13, text: 'فِيهَا سُرُرٌ مَّرْفُوعَةٌ', meaning: 'Habrá en él tronos elevados y hermosos', audioUrl: getAyahAudio(88, 13) },
      { number: 14, text: 'وَأَكْوَابٌ مَّوْضُوعَةٌ', meaning: 'Y copas puestas al alcance de la mano', audioUrl: getAyahAudio(88, 14) },
      { number: 15, text: 'وَنَمَارِقُ مَصْفُوفَةٌ', meaning: 'Y cojines alineados con esmero', audioUrl: getAyahAudio(88, 15) },
      { number: 16, text: 'وَزَرَابِيُّ مَبْثُوثَةٌ', meaning: 'Y finas alfombras desplegadas por doquier', audioUrl: getAyahAudio(88, 16) },
      { number: 17, text: 'أَفَلَا يَنظُرُونَ إِلَى الْإِبِلِ كَيْفَ خُلِقَتْ', meaning: '¿Acaso no observan a los camellos, cómo fueron creados?', audioUrl: getAyahAudio(88, 17) },
      { number: 18, text: 'وَإِلَى السَّمَاءِ كَيْفَ رُفِعَتْ', meaning: '¿Y al cielo, cómo fue elevado?', audioUrl: getAyahAudio(88, 18) },
      { number: 19, text: 'وَإِلَى الْجِبَالِ كَيْفَ نُصِبَتْ', meaning: '¿Y a las montañas, cómo fueron fijadas con firmeza?', audioUrl: getAyahAudio(88, 19) },
      { number: 20, text: 'وَإِلَى الْأَرْضِ كَيْفَ سُطِحَتْ', meaning: '¿Y a la tierra, cómo fue allanada y extendida?', audioUrl: getAyahAudio(88, 20) },
      { number: 21, text: 'فَذَكِّرْ إِنَّمَا أَنتَ مُذَكِّرٌ', meaning: 'Recuérdales pues, tú eres solo un recordador', audioUrl: getAyahAudio(88, 21) },
      { number: 22, text: 'لَّسْتَ عَلَيْهِم بِمُصَيْطِرٍ', meaning: 'No estás ahí para forzarlos a creer', audioUrl: getAyahAudio(88, 22) },
      { number: 23, text: 'إِلَّا مَن تَوَلَّىٰ وَكَفَرَ', meaning: 'Pero quien dé la espalda y niegue la Verdad', audioUrl: getAyahAudio(88, 23) },
      { number: 24, text: 'فَيُعَذِّبُهُ اللَّهُ الْعَذَابَ الْأَكْبَرَ', meaning: 'Al-lah le castigará con el mayor de los castigos', audioUrl: getAyahAudio(88, 24) },
      { number: 25, text: 'إِنَّ إِلَيْنَا إِيَابَهُمْ', meaning: 'Ciertamente a Nosotros será su retorno', audioUrl: getAyahAudio(88, 25) },
      { number: 26, text: 'ثُمَّ إِنَّ عَلَيْنَا حِسَابَهُم', meaning: 'Y luego a Nosotros nos corresponderá pedirles cuentas', audioUrl: getAyahAudio(88, 26) }
    ]
  },

  // 89. Al-Fajr
  {
    number: 89,
    name: 'Al-Fajr',
    nameArabic: 'سُورَةُ الفَجْرِ',
    nameEs: 'El Alba (Al-Fajr)',
    versesCount: 30,
    revelationType: 'مَكِّيَّة',
    description: 'قَسَمٌ بِالفَجْرِ وَاللَّيَالِي العَشْرِ وَدَعْوَةٌ لِإِكْرَامِ اليَتِيمِ وَالمِسْكِينِ',
    verses: [
      { number: 1, text: 'وَالْفَجْرِ', meaning: 'Por el alba radiante', audioUrl: getAyahAudio(89, 1) },
      { number: 2, text: 'وَلَيَالٍ عَشْرٍ', meaning: 'Y por las diez benditas noches', audioUrl: getAyahAudio(89, 2) },
      { number: 3, text: 'وَالشَّفْعِ وَالْوَتْرِ', meaning: 'Por lo par y por lo impar', audioUrl: getAyahAudio(89, 3) },
      { number: 4, text: 'وَاللَّيْلِ إِذَا يَسْرِ', meaning: 'Y por la noche cuando transcurre', audioUrl: getAyahAudio(89, 4) },
      { number: 5, text: 'هَلْ فِي ذَٰلِكَ قَسَمٌ لِّذِي حِجْرٍ', meaning: '¿Acaso no hay en esto un solemne juramento para quien razona?', audioUrl: getAyahAudio(89, 5) },
      { number: 6, text: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِعَادٍ', meaning: '¿No has visto cómo actuó tu Señor con el pueblo de Ad?', audioUrl: getAyahAudio(89, 6) },
      { number: 7, text: 'إِرَمَ ذَاتِ الْعِمَادِ', meaning: 'De Iram, la de las altas y firmes columnas', audioUrl: getAyahAudio(89, 7) },
      { number: 8, text: 'الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي الْبِلَادِ', meaning: 'Como la cual no fue construida otra igual en el mundo', audioUrl: getAyahAudio(89, 8) },
      { number: 9, text: 'وَثَمُودَ الَّذِينَ جَابُوا الصَّخْرَ بِالْوَادِ', meaning: 'Y con Zamud, que labraban la roca viva en el valle', audioUrl: getAyahAudio(89, 9) },
      { number: 10, text: 'وَفِرْعَوْنَ ذِي الْأَوْتَادِ', meaning: 'Y con el Faraón, el de las poderosas fortalezas y estacas', audioUrl: getAyahAudio(89, 10) },
      { number: 11, text: 'الَّذِينَ طَغَوْا فِي الْبِلَادِ', meaning: 'Que se sobrepasaron e imperaron la tiranía en la tierra', audioUrl: getAyahAudio(89, 11) },
      { number: 12, text: 'فَأَكْثَرُوا فِيهَا الْفَسَادَ', meaning: 'Y multiplicaron en ella la corrupción', audioUrl: getAyahAudio(89, 12) },
      { number: 13, text: 'فَصَبَّ عَلَيْهِمْ رَبُّكَ سَوْطَ عَذَابٍ', meaning: 'Por lo que tu Señor derramó sobre ellos el azote del castigo', audioUrl: getAyahAudio(89, 13) },
      { number: 14, text: 'إِنَّ رَبَّكَ لَبِالْمِرْصَادِ', meaning: 'Ciertamente tu Señor vigila todo con perfecta justicia', audioUrl: getAyahAudio(89, 14) },
      { number: 15, text: 'فَأَمَّا الْإِنسَانُ إِذَا مَا ابْتَلَاهُ رَبُّهُ فَأَكْرَمَهُ وَنَعَّمَهُ فَيَقُولُ رَبِّي أَكْرَمَنِ', meaning: 'El ser humano, cuando su Señor lo pone a prueba colmándolo de bienes, dice: Mi Señor me honró', audioUrl: getAyahAudio(89, 15) },
      { number: 16, text: 'وَأَمَّا إِذَا مَا ابْتَلَاهُ فَقَدَرَ عَلَيْهِ رِزْقَهُ فَيَقُولُ رَبِّي أَهَانَنِ', meaning: 'Pero cuando lo prueba limitando su sustento, dice: Mi Señor me humilló', audioUrl: getAyahAudio(89, 16) },
      { number: 17, text: 'كَلَّا ۖ بَل لَّا تُكْرِمُونَ الْيَتِيمَ', meaning: '¡Pues no! No tratáis al huérfano con generosidad y cariño', audioUrl: getAyahAudio(89, 17) },
      { number: 18, text: 'وَلَا تَحَاضُّونَ عَلَىٰ طَعَامِ الْمِسْكِينِ', meaning: 'Ni os animáis mutuamente a alimentar al necesitado', audioUrl: getAyahAudio(89, 18) },
      { number: 19, text: 'وَتَأْكُلُونَ التُّرَاثَ أَكْلًا لَّمًّا', meaning: 'Y devoráis la herencia ajena con desmedida avidez', audioUrl: getAyahAudio(89, 19) },
      { number: 20, text: 'وَتُحِبُّونَ الْمَالَ حُبًّا جَمًّا', meaning: 'Y amáis la riqueza mundana con pasión excesiva', audioUrl: getAyahAudio(89, 20) },
      { number: 21, text: 'كَلَّا إِذَا دُكَّتِ الْأَرْضُ دَكًّا دَكًّا', meaning: '¡No hagáis eso! Cuando la tierra sea sacudida y allanada por completo', audioUrl: getAyahAudio(89, 21) },
      { number: 22, text: 'وَجَاءَ رَبُّكَ وَالْمَلَكُ صَفًّا صَفًّا', meaning: 'Y comparezca el mandato de tu Señor y los ángeles en filas', audioUrl: getAyahAudio(89, 22) },
      { number: 23, text: 'وَجِيءَ يَوْمَئِذٍ بِجَهَنَّمَ ۚ يَوْمَئِذٍ يَتَذَكَّرُ الْإِنسَانُ وَأَنَّىٰ لَهُ الذِّكْرَىٰ', meaning: 'Ese día se traerá el Infierno; entonces el ser humano recordará, pero ¿de qué le servirá recordar?', audioUrl: getAyahAudio(89, 23) },
      { number: 24, text: 'يَقُولُ يَا لَيْتَنِي قَدَّمْتُ لِحَيَاتِي', meaning: 'Dirá compungido: ¡Ojalá hubiera hecho buenas obras para esta vida mía eterna!', audioUrl: getAyahAudio(89, 24) },
      { number: 25, text: 'فَيَوْمَئِذٍ لَّا يُعَذِّبُ عَذَابَهُ أَحَدٌ', meaning: 'Ese día nadie podrá castigar como Él castiga', audioUrl: getAyahAudio(89, 25) },
      { number: 26, text: 'وَلَا يُوثِقُ وَثَاقَهُ أَحَدٌ', meaning: 'Ni nadie podrá atar como Él ata', audioUrl: getAyahAudio(89, 26) },
      { number: 27, text: 'يَا أَيَّتُهَا النَّفْسُ الْمُطْمَئِنَّةُ', meaning: '¡Oh alma pacífica, serena y en paz con la fe!', audioUrl: getAyahAudio(89, 27) },
      { number: 28, text: 'ارْجِعِي إِلَىٰ رَبِّكِ رَاضِيَةً مَّرْضِيَّةً', meaning: 'Regresa a tu Señor complacida y complaciente', audioUrl: getAyahAudio(89, 28) },
      { number: 29, text: 'فَادْخُلِي فِي عِبَادِي', meaning: 'Y entra entre Mis siervos devotos', audioUrl: getAyahAudio(89, 29) },
      { number: 30, text: 'وَادْخُلِي جَنَّتِي', meaning: 'Y entra en Mi Paraíso eterno', audioUrl: getAyahAudio(89, 30) }
    ]
  },

  // 90. Al-Balad
  {
    number: 90,
    name: 'Al-Balad',
    nameArabic: 'سُورَةُ البَلَدِ',
    nameEs: 'La Ciudad (Al-Balad)',
    versesCount: 20,
    revelationType: 'مَكِّيَّة',
    description: 'قَسَمٌ بِمَكَّةَ المُكَرَّمَةِ وَدَعْوَةٌ لِإِطْعَامِ المِسْكِينِ وَالتَّوَاصِي بِالصَّبْرِ وَالمَرْحَمَةِ',
    verses: [
      { number: 1, text: 'لَا أُقْسِمُ بِهَٰذَا الْبَلَدِ', meaning: 'Juro por esta bendita ciudad sagrada (La Meca)', audioUrl: getAyahAudio(90, 1) },
      { number: 2, text: 'وَأَنتَ حِلٌّ بِهَٰذَا الْبَلَدِ', meaning: 'En la cual tú habitas con todo honor', audioUrl: getAyahAudio(90, 2) },
      { number: 3, text: 'وَوَالِدٍ وَمَا وَلَدَ', meaning: 'Y juro por Adán y por toda su descendencia', audioUrl: getAyahAudio(90, 3) },
      { number: 4, text: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي كَبَدٍ', meaning: 'Que creamos al ser humano para esforzarse y afrontar pruebas', audioUrl: getAyahAudio(90, 4) },
      { number: 5, text: 'أَيَحْسَبُ أَن لَّن يَقْدِرَ عَلَيْهِ أَحَدٌ', meaning: '¿Acaso cree que nadie tendrá poder sobre él?', audioUrl: getAyahAudio(90, 5) },
      { number: 6, text: 'يَقُولُ أَهْلَكْتُ مَالًا لُّبَدًا', meaning: 'Se jacta diciendo: He gastado caudales inmensos', audioUrl: getAyahAudio(90, 6) },
      { number: 7, text: 'أَيَحْسَبُ أَن لَّمْ يَرَهُ أَحَدٌ', meaning: '¿Acaso cree que nadie lo vio en sus intenciones?', audioUrl: getAyahAudio(90, 7) },
      { number: 8, text: 'أَلَمْ نَجْعَل لَّهُ عَيْنَيْنِ', meaning: '¿Acaso no le dimos dos ojos para contemplar?', audioUrl: getAyahAudio(90, 8) },
      { number: 9, text: 'وَلِسَانًا وَشَفَتَيْنِ', meaning: '¿Y una lengua y dos labios para comunicarse?', audioUrl: getAyahAudio(90, 9) },
      { number: 10, text: 'وَهَدَيْنَاهُ النَّجْدَيْنِ', meaning: '¿Y no le mostramos con claridad el camino del bien y el del mal?', audioUrl: getAyahAudio(90, 10) },
      { number: 11, text: 'فَلَا اقْتَحَمَ الْعَقَبَةَ', meaning: 'Pero no ha emprendido el camino empinado y noble', audioUrl: getAyahAudio(90, 11) },
      { number: 12, text: 'وَمَا أَدْرَاكَ مَا الْعَقَبَةُ', meaning: '¿Y qué te hará comprender qué es ese camino empinado?', audioUrl: getAyahAudio(90, 12) },
      { number: 13, text: 'فَكُّ رَقَبَةٍ', meaning: 'Es liberar a un prisionero o esclavo', audioUrl: getAyahAudio(90, 13) },
      { number: 14, text: 'أَوْ إِطْعَامٌ فِي يَوْمٍ ذِي مَسْغَبَةٍ', meaning: 'O alimentar en días de hambruna', audioUrl: getAyahAudio(90, 14) },
      { number: 15, text: 'يَتِيمًا ذَا مَقْرَبَةٍ', meaning: 'A un huérfano con lazos familiares', audioUrl: getAyahAudio(90, 15) },
      { number: 16, text: 'أَوْ مِسْكِينًا ذَا مَتْرَبَةٍ', meaning: 'O a un necesitado en extrema pobreza', audioUrl: getAyahAudio(90, 16) },
      { number: 17, text: 'ثُمَّ كَانَ مِنَ الَّذِينَ آمَنُوا وَتَوَاصَوْا بِالصَّبْرِ وَتَوَاصَوْا بِالْمَرْحَمَةِ', meaning: 'Y ser además de los que creen y se aconsejan paciencia y compasión', audioUrl: getAyahAudio(90, 17) },
      { number: 18, text: 'أُولَٰئِكَ أَصْحَابُ الْمَيْمَنَةِ', meaning: 'Esos serán los bienaventurados compañeros de la derecha', audioUrl: getAyahAudio(90, 18) },
      { number: 19, text: 'وَالَّذِينَ كَفَرُوا بِآيَاتِنَا هُمْ أَصْحَابُ الْمَشْأَمَةِ', meaning: 'Mientras que quienes niegan Nuestros signos serán los desdichados', audioUrl: getAyahAudio(90, 19) },
      { number: 20, text: 'عَلَيْهِمْ نَارٌ مُّؤْصَدَةٌ', meaning: 'Sobre ellos habrá un fuego cerrado que los rodeará', audioUrl: getAyahAudio(90, 20) }
    ]
  },

  // 91. Ash-Shams
  {
    number: 91,
    name: 'Ash-Shams',
    nameArabic: 'سُورَةُ الشَّمْسِ',
    nameEs: 'El Sol (Ash-Shams)',
    versesCount: 15,
    revelationType: 'مَكِّيَّة',
    description: 'قَسَمٌ بِالشَّمْسِ وَالقَمَرِ وَالأَرْضِ وَتَأْكِيدٌ عَلَى فَلاَحِ مَنْ زَكَّى نَفْسَهُ',
    verses: [
      { number: 1, text: 'وَالشَّمْسِ وَضُحَاهَا', meaning: 'Por el sol y su brillante resplandor', audioUrl: getAyahAudio(91, 1) },
      { number: 2, text: 'وَالْقَمَرِ إِذَا تَلَاهَا', meaning: 'Por la luna cuando lo sigue en la noche', audioUrl: getAyahAudio(91, 2) },
      { number: 3, text: 'وَالنَّهَارِ إِذَا جَلَّاهَا', meaning: 'Por el día cuando muestra su luz con claridad', audioUrl: getAyahAudio(91, 3) },
      { number: 4, text: 'وَاللَّيْلِ إِذَا يَغْشَاهَا', meaning: 'Por la noche cuando cubre todo en oscuridad', audioUrl: getAyahAudio(91, 4) },
      { number: 5, text: 'وَالسَّمَاءِ وَمَا بَنَاهَا', meaning: 'Por el firmamento y por Quien lo construyó', audioUrl: getAyahAudio(91, 5) },
      { number: 6, text: 'وَالْأَرْضِ وَمَا طَحَاهَا', meaning: 'Por la tierra y por Quien la extendió para la vida', audioUrl: getAyahAudio(91, 6) },
      { number: 7, text: 'وَنَفْسٍ وَمَا سَوَّاهَا', meaning: 'Por el alma humana y por Quien la modeló con equilibrio', audioUrl: getAyahAudio(91, 7) },
      { number: 8, text: 'فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا', meaning: 'Inspirándole a distinguir entre el mal y el bien', audioUrl: getAyahAudio(91, 8) },
      { number: 9, text: 'قَدْ أَفْلَحَ مَن زَكَّاهَا', meaning: 'Habrá triunfado con certeza quien purifique su alma', audioUrl: getAyahAudio(91, 9) },
      { number: 10, text: 'وَقَدْ خَابَ مَن دَسَّاهَا', meaning: 'Y habrá fracasado quien la corrompa en el pecado', audioUrl: getAyahAudio(91, 10) },
      { number: 11, text: 'كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا', meaning: 'El pueblo de Zamud desmintió la Verdad por su rebeldía', audioUrl: getAyahAudio(91, 11) },
      { number: 12, text: 'إِذِ انبَعَثَ أَشْقَاهَا', meaning: 'Cuando se alzó el más malvado de entre ellos', audioUrl: getAyahAudio(91, 12) },
      { number: 13, text: 'فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا', meaning: 'El mensajero de Al-lah les dijo: ¡Respetad a la camella de Al-lah y su turno de beber!', audioUrl: getAyahAudio(91, 13) },
      { number: 14, text: 'فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمْدَمَ عَلَيْهِمْ رَبُّهُم بِذَنبِهِمْ فَسَوَّاهَا', meaning: 'Pero lo desmintieron y la sacrificaron cruelmente; su Señor los destruyó por su culpa', audioUrl: getAyahAudio(91, 14) },
      { number: 15, text: 'وَلَا يَخَافُ عُقْبَاهَا', meaning: 'Y Él no teme las consecuencias de Su decreto', audioUrl: getAyahAudio(91, 15) }
    ]
  },

  // 92. Al-Layl
  {
    number: 92,
    name: 'Al-Layl',
    nameArabic: 'سُورَةُ اللَّيْلِ',
    nameEs: 'La Noche (Al-Layl)',
    versesCount: 21,
    revelationType: 'مَكِّيَّة',
    description: 'قَسَمٌ بِاللَّيْلِ وَالنَّهَارِ وَبَيَانُ أَنَّ مَنْ أَعْطَى وَاتَّقَى يُيَسِّرُهُ اللهُ لِلْيُسْرَى',
    verses: [
      { number: 1, text: 'وَاللَّيْلِ إِذَا يَغْشَىٰ', meaning: 'Por la noche cuando cubre todo con su manto', audioUrl: getAyahAudio(92, 1) },
      { number: 2, text: 'وَالنَّهَارِ إِذَا تَجَلَّىٰ', meaning: 'Por el día cuando resplandece radiante', audioUrl: getAyahAudio(92, 2) },
      { number: 3, text: 'وَمَا خَلَقَ الذَّكَرَ وَالْأُنثَىٰ', meaning: 'Y por Quien creó al varón y a la mujer', audioUrl: getAyahAudio(92, 3) },
      { number: 4, text: 'إِنَّ سَعْيَكُمْ لَشَتَّىٰ', meaning: 'Ciertamente vuestros caminos y esfuerzos son muy diversos', audioUrl: getAyahAudio(92, 4) },
      { number: 5, text: 'فَأَمَّا مَن أَعْطَىٰ وَاتَّقَىٰ', meaning: 'A quien dé con generosidad y sea piadoso', audioUrl: getAyahAudio(92, 5) },
      { number: 6, text: 'وَصَدَّقَ بِالْحُسْنَىٰ', meaning: 'Y crea firmemente en la mejor recompensa divina', audioUrl: getAyahAudio(92, 6) },
      { number: 7, text: 'فَسَنُيَسِّرُهُ لِلْيُسْرَىٰ', meaning: 'Le facilitaremos el camino hacia el bien y la dicha', audioUrl: getAyahAudio(92, 7) },
      { number: 8, text: 'وَأَمَّا مَن بَخِلَ وَاسْتَغْنَىٰ', meaning: 'Pero a quien sea tacaño y se crea autosuficiente', audioUrl: getAyahAudio(92, 8) },
      { number: 9, text: 'وَكَذَّبَ بِالْحُسْنَىٰ', meaning: 'Y niegue la recompensa de la fe', audioUrl: getAyahAudio(92, 9) },
      { number: 10, text: 'فَسَنُيَسِّرُهُ لِلْعُسْرَىٰ', meaning: 'Le allanaremos el camino hacia la dificultad y el pesar', audioUrl: getAyahAudio(92, 10) },
      { number: 11, text: 'وَمَا يُغْنِي عَنْهُ مَالُهُ إِذَا تَرَدَّىٰ', meaning: 'Y de nada le servirá su riqueza cuando caiga en el abismo', audioUrl: getAyahAudio(92, 11) },
      { number: 12, text: 'إِنَّ عَلَيْنَا لَلْهُدَىٰ', meaning: 'Ciertamente a Nosotros nos corresponde mostrar la Guía', audioUrl: getAyahAudio(92, 12) },
      { number: 13, text: 'وَإِنَّ لَنَا لَلْآخِرَةَ وَالْأُولَىٰ', meaning: 'Y a Nosotros pertenece la Otra Vida y esta vida terrenal', audioUrl: getAyahAudio(92, 13) },
      { number: 14, text: 'فَأَنذَرْتُكُمْ نَارًا تَلَظَّىٰ', meaning: 'Os he advertido pues de un fuego que arde vivamente', audioUrl: getAyahAudio(92, 14) },
      { number: 15, text: 'لَا يَصْلَاهَا إِلَّا الْأَشْقَى', meaning: 'En el que no entrará sino el más desdichado', audioUrl: getAyahAudio(92, 15) },
      { number: 16, text: 'الَّذِي كَذَّبَ وَتَوَلَّىٰ', meaning: 'Aquel que desmintió la Verdad y se apartó de ella', audioUrl: getAyahAudio(92, 16) },
      { number: 17, text: 'وَسَيُجَنَّبُهَا الْأَتْقَى', meaning: 'Y será apartado de él el más temeroso de Dios', audioUrl: getAyahAudio(92, 17) },
      { number: 18, text: 'الَّذِي يُؤْتِي مَالَهُ يَتَزَكَّىٰ', meaning: 'Aquel que da de su riqueza para purificarse', audioUrl: getAyahAudio(92, 18) },
      { number: 19, text: 'وَمَا لِأَحَدٍ عِندَهُ مِن نِّعْمَةٍ تُجْزَىٰ', meaning: 'Sin esperar devolver favores terrenales a nadie', audioUrl: getAyahAudio(92, 19) },
      { number: 20, text: 'إِلَّا ابْتِغَاءَ وَجْهِ رَبِّهِ الْأَعْلَىٰ', meaning: 'Sino buscando únicamente el agrado de su Señor Altísimo', audioUrl: getAyahAudio(92, 20) },
      { number: 21, text: 'وَلَسَوْفَ يَرْضَىٰ', meaning: 'Y ciertamente quedará plenamente satisfecho', audioUrl: getAyahAudio(92, 21) }
    ]
  },

  // 93. Ad-Duha
  {
    number: 93,
    name: 'Ad-Duhaa',
    nameArabic: 'سُورَةُ الضُّحَى',
    nameEs: 'La Mañana (Ad-Duhaa)',
    versesCount: 11,
    revelationType: 'مَكِّيَّة',
    description: 'بُشْرَى وَمَحَبَّةٌ مِنَ اللهِ لِنَبِيِّهِ الكَرِيمِ، وَتَوْجِيهٌ لِرِعَايَةِ اليَتِيمِ وَالسَّائِلِ',
    verses: [
      { number: 1, text: 'وَالضُّحَىٰ', meaning: 'Por la luminosa luz de la mañana', audioUrl: getAyahAudio(93, 1) },
      { number: 2, text: 'وَاللَّيْلِ إِذَا سَجَىٰ', meaning: 'Por la noche serena cuando se aquieta en silencio', audioUrl: getAyahAudio(93, 2) },
      { number: 3, text: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ', meaning: 'Tu Señor jamás te ha abandonado ni te ha desairado', audioUrl: getAyahAudio(93, 3) },
      { number: 4, text: 'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ', meaning: 'Y ten por seguro que el Más Allá será mucho mejor para ti que esta vida', audioUrl: getAyahAudio(93, 4) },
      { number: 5, text: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ', meaning: 'Tu Señor te otorgará bendiciones hasta que quedes complacido', audioUrl: getAyahAudio(93, 5) },
      { number: 6, text: 'أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ', meaning: '¿Acaso no te encontró huérfano y te dio amparo y refugio?', audioUrl: getAyahAudio(93, 6) },
      { number: 7, text: 'وَوَجَدَكَ ضَالًّا فَهَدَىٰ', meaning: '¿Y no te encontró en búsqueda y te guió por el camino recto?', audioUrl: getAyahAudio(93, 7) },
      { number: 8, text: 'وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ', meaning: '¿Y no te encontró necesitado y te colmó de sustento?', audioUrl: getAyahAudio(93, 8) },
      { number: 9, text: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ', meaning: 'Así pues, jamás trates con dureza al huérfano', audioUrl: getAyahAudio(93, 9) },
      { number: 10, text: 'وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ', meaning: 'Ni rechaces con rudeza a quien te pida ayuda', audioUrl: getAyahAudio(93, 10) },
      { number: 11, text: 'وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ', meaning: 'Y agradece las bendiciones de tu Señor proclamándolas', audioUrl: getAyahAudio(93, 11) }
    ]
  },

  // 94. Ash-Sharh
  {
    number: 94,
    name: 'Ash-Sharh',
    nameArabic: 'سُورَةُ الشَّرْحِ',
    nameEs: 'El Alivio (Ash-Sharh)',
    versesCount: 8,
    revelationType: 'مَكِّيَّة',
    description: 'تُبَشِّرُنَا أَنَّ مَعَ كُلِّ عُسْرٍ وَضِيقٍ يُسْراً وَفَرَجاً كَبِيراً',
    verses: [
      { number: 1, text: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ', meaning: '¿Acaso no abrimos y confortamos tu corazón?', audioUrl: getAyahAudio(94, 1) },
      { number: 2, text: 'وَوَضَعْنَا عَنكَ وِزْرَكَ', meaning: 'Y aliviamos la pesada carga que llevabas', audioUrl: getAyahAudio(94, 2) },
      { number: 3, text: 'الَّذِي أَنقَضَ ظَهْرَكَ', meaning: 'Aquella carga que tanto oprimía tu espalda', audioUrl: getAyahAudio(94, 3) },
      { number: 4, text: 'وَرَفَعْنَا لَكَ ذِكْرَكَ', meaning: 'Y exaltamos con honor tu memoria en todo el mundo', audioUrl: getAyahAudio(94, 4) },
      { number: 5, text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا', meaning: 'Ciertamente, junto a cada dificultad viene la facilidad', audioUrl: getAyahAudio(94, 5) },
      { number: 6, text: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا', meaning: '¡Sí, con toda dificultad viene siempre el alivio!', audioUrl: getAyahAudio(94, 6) },
      { number: 7, text: 'فَإِذَا فَرَغْتَ فَانصَبْ', meaning: 'Cuando concluyas tus tareas, esfuérzate en la adoración', audioUrl: getAyahAudio(94, 7) },
      { number: 8, text: 'وَإِلَىٰ رَبِّكَ فَارْغَب', meaning: 'Y pon todos tus anhelos y esperanza en tu Señor', audioUrl: getAyahAudio(94, 8) }
    ]
  },

  // 95. At-Tin
  {
    number: 95,
    name: 'At-Tin',
    nameArabic: 'سُورَةُ التِّينِ',
    nameEs: 'La Higuera (At-Tin)',
    versesCount: 8,
    revelationType: 'مَكِّيَّة',
    description: 'تُبَيِّنُ أَنَّ اللهَ تَعَالَى خَلَقَ الإِنْسَانَ فِي أَحْسَنِ تَقْوِيمٍ وَأَكْمَلِ صُورَةٍ',
    verses: [
      { number: 1, text: 'وَالتِّينِ وَالزَّيْتُونِ', meaning: 'Por la higuera y el olivo bendito', audioUrl: getAyahAudio(95, 1) },
      { number: 2, text: 'وَطُورِ سِينِينَ', meaning: 'Y por el sagrado monte Sinaí', audioUrl: getAyahAudio(95, 2) },
      { number: 3, text: 'وَهَٰذَا الْبَلَدِ الْأَمِينِ', meaning: 'Y por esta bendita ciudad segura (La Meca)', audioUrl: getAyahAudio(95, 3) },
      { number: 4, text: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ', meaning: 'Que creamos al ser humano en la forma más hermosa y perfecta', audioUrl: getAyahAudio(95, 4) },
      { number: 5, text: 'ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ', meaning: 'Luego lo degradamos a lo más bajo si rechaza el bien', audioUrl: getAyahAudio(95, 5) },
      { number: 6, text: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ', meaning: 'Excepto quienes crean y hagan buenas obras: tendrán recompensa inagotable', audioUrl: getAyahAudio(95, 6) },
      { number: 7, text: 'فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ', meaning: '¿Qué te hace entonces dudar del Juicio Final?', audioUrl: getAyahAudio(95, 7) },
      { number: 8, text: 'أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ', meaning: '¿Acaso no es Al-lah el más Justo y Sabio de todos los jueces?', audioUrl: getAyahAudio(95, 8) }
    ]
  },

  // 96. Al-'Alaq
  {
    number: 96,
    name: "Al-'Alaq",
    nameArabic: 'سُورَةُ العَلَقِ',
    nameEs: "El Coágulo (Al-'Alaq)",
    versesCount: 19,
    revelationType: 'مَكِّيَّة',
    description: 'أَوَّلُ مَا نَزَلَ مِنَ القُرْآنِ الكَرِيمِ: اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
    verses: [
      { number: 1, text: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ', meaning: '¡Lee en el nombre de tu Señor, Quien creó todas las cosas!', audioUrl: getAyahAudio(96, 1) },
      { number: 2, text: 'خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ', meaning: 'Creó al ser humano a partir de una unión diminuta', audioUrl: getAyahAudio(96, 2) },
      { number: 3, text: 'اقْرَأْ وَرَبُّكَ الْأَكْرَمُ', meaning: '¡Lee! Pues tu Señor es el más Noble y Generoso', audioUrl: getAyahAudio(96, 3) },
      { number: 4, text: 'الَّذِي عَلَّمَ بِالْقَلَمِ', meaning: 'Aquel que enseñó la escritura por medio de la pluma', audioUrl: getAyahAudio(96, 4) },
      { number: 5, text: 'عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ', meaning: 'Enseñó al ser humano todo lo que no sabía', audioUrl: getAyahAudio(96, 5) },
      { number: 6, text: 'كَلَّا إِنَّ الْإِنسَانَ لَيَطْغَىٰ', meaning: 'Sin embargo, el ser humano a menudo se rebela y ensoberbece', audioUrl: getAyahAudio(96, 6) },
      { number: 7, text: 'أَن رَّآهُ اسْتَغْنَىٰ', meaning: 'Al verse lleno de riquezas y autosuficiente', audioUrl: getAyahAudio(96, 7) },
      { number: 8, text: 'إِنَّ إِلَىٰ رَبِّكَ الرُّجْعَىٰ', meaning: 'Ciertamente, el retorno final de todos es hacia tu Señor', audioUrl: getAyahAudio(96, 8) },
      { number: 9, text: 'أَرَأَيْتَ الَّذِي يَنْهَىٰ', meaning: '¿Has visto a aquel tirano que prohíbe', audioUrl: getAyahAudio(96, 9) },
      { number: 10, text: 'عَبْدًا إِذَا صَلَّىٰ', meaning: 'A un siervo devoto cuando realiza su oración?', audioUrl: getAyahAudio(96, 10) },
      { number: 11, text: 'أَرَأَيْتَ إِن كَانَ عَلَى الْهُدَىٰ', meaning: '¿Qué opinas si ese orador está en la verdadera Guía', audioUrl: getAyahAudio(96, 11) },
      { number: 12, text: 'أَوْ أَمَرَ بِالتَّقْوَىٰ', meaning: 'O aconseja la piedad y el temor de Dios?', audioUrl: getAyahAudio(96, 12) },
      { number: 13, text: 'أَرَأَيْتَ إِن كَذَّبَ وَتَوَلَّىٰ', meaning: '¿Y si el tirano desmiente la Verdad y le da la espalda?', audioUrl: getAyahAudio(96, 13) },
      { number: 14, text: 'أَلَمْ يَعْلَم بِأَنَّ اللَّهَ يَرَىٰ', meaning: '¿Acaso no sabe que Al-lah lo ve todo con perfección?', audioUrl: getAyahAudio(96, 14) },
      { number: 15, text: 'كَلَّا لَئِن لَّمْ يَنتَهِ لَنَسْفَعًا بِالنَّاصِيَةِ', meaning: '¡Pues no! Si no desiste, lo asiremos firmemente por la frente', audioUrl: getAyahAudio(96, 15) },
      { number: 16, text: 'نَاصِيَةٍ كَاذِبَةٍ خَاطِئَةٍ', meaning: 'Una frente mentirosa y pecadora', audioUrl: getAyahAudio(96, 16) },
      { number: 17, text: 'فَلْيَدْعُ نَادِيَهُ', meaning: '¡Que convoque entonces a su asamblea y aliados!', audioUrl: getAyahAudio(96, 17) },
      { number: 18, text: 'سَنَدْعُ الزَّبَانِيَةَ', meaning: 'Nosotros llamaremos a los ángeles guardianes rigurosos', audioUrl: getAyahAudio(96, 18) },
      { number: 19, text: 'كَلَّا لَا تُطِعْهُ وَاسْجُدْ وَاقْتَرِب', meaning: '¡No le obedezcas! Póstrate en oración y acércate a tu Señor', audioUrl: getAyahAudio(96, 19) }
    ]
  },

  // 97. Al-Qadr
  {
    number: 97,
    name: 'Al-Qadr',
    nameArabic: 'سُورَةُ القَدْرِ',
    nameEs: 'El Destino (Al-Qadr)',
    versesCount: 5,
    revelationType: 'مَكِّيَّة',
    description: 'فَضْلُ لَيْلَةِ القَدْرِ المُبَارَكَةِ الَّتِي هِيَ خَيْرٌ مِنْ أَلْفِ شَهْرٍ',
    verses: [
      { number: 1, text: 'إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ', meaning: 'Ciertamente lo hicimos descender en la Noche del Destino', audioUrl: getAyahAudio(97, 1) },
      { number: 2, text: 'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ', meaning: '¿Y qué te hará comprender la grandeza de la Noche del Destino?', audioUrl: getAyahAudio(97, 2) },
      { number: 3, text: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ', meaning: 'La Noche del Destino es mejor que mil meses', audioUrl: getAyahAudio(97, 3) },
      { number: 4, text: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ', meaning: 'En ella descienden los ángeles y el arcángel Gabriel con la bendición divina', audioUrl: getAyahAudio(97, 4) },
      { number: 5, text: 'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ', meaning: 'Es una noche de paz total hasta el despuntar del alba', audioUrl: getAyahAudio(97, 5) }
    ]
  },

  // 98. Al-Bayyinah
  {
    number: 98,
    name: 'Al-Bayyinah',
    nameArabic: 'سُورَةُ البَيِّنَةِ',
    nameEs: 'La Prueba Clara (Al-Bayyinah)',
    versesCount: 8,
    revelationType: 'مَدَنِيَّة',
    description: 'بَيَانُ صِدْقِ رِسَالَةِ الإِسْلَامِ وَالإِخْلَاصِ فِي العِبَادَةِ وَجَزَاءِ المُؤْمِنِينَ',
    verses: [
      { number: 1, text: 'لَمْ يَكُنِ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ مُنفَكِّينَ حَتَّىٰ تَأْتِيَهُمُ الْبَيِّنَةُ', meaning: 'No iban a apartarse de su incredulidad hasta que les llegara la prueba clara', audioUrl: getAyahAudio(98, 1) },
      { number: 2, text: 'رَسُولٌ مِّنَ اللَّهِ يَتْلُو صُحُفًا مُّطَهَّرَةً', meaning: 'Un Mensajero de Al-lah que les recita escrituras purificadas', audioUrl: getAyahAudio(98, 2) },
      { number: 3, text: 'فِيهَا كُتُبٌ قَيِّمَةٌ', meaning: 'En las que hay preceptos justos y de inmenso valor', audioUrl: getAyahAudio(98, 3) },
      { number: 4, text: 'وَمَا تَفَرَّقَ الَّذِينَ أُوتُوا الْكِتَابَ إِلَّا مِن بَعْدِ مَا جَاءَتْهُمُ الْبَيِّنَةُ', meaning: 'Y no discreparon sino después de haber recibido la prueba clara', audioUrl: getAyahAudio(98, 4) },
      { number: 5, text: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ وَيُقِيمُوا الصَّلَاةَ وَيُؤْتُوا الزَّكَاةَ ۚ وَذَٰلِكَ دِينُ الْقَيِّمَةِ', meaning: 'Solo se les ordenó adorar a Al-lah con sincera devoción, cumplir la oración y dar la caridad; esta es la religión recta', audioUrl: getAyahAudio(98, 5) },
      { number: 6, text: 'إِنَّ الَّذِينَ كَفَرُوا مِنْ أَهْلِ الْكِتَابِ وَالْمُشْرِكِينَ فِي نَارِ جَهَنَّمَ خَالِدِينَ فِيهَا ۚ أُولَٰئِكَ هُمْ شَرُّ الْبَرِيَّةِ', meaning: 'Quienes nieguen la fe estarán en el fuego del Infierno; ellos son los peores de las criaturas', audioUrl: getAyahAudio(98, 6) },
      { number: 7, text: 'إِنَّ الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ أُولَٰئِكَ هُمْ خَيْرُ الْبَرِيَّةِ', meaning: 'En cambio, quienes crean y obren rectamente son los mejores de entre todas las criaturas', audioUrl: getAyahAudio(98, 7) },
      { number: 8, text: 'جَزَاؤُهُمْ عِندَ رَبِّهِمْ جَنَّاتُ عَدْنٍ تَجْرِي مِن تَحْتِهَا الْأَنْهَارُ خَالِدِينَ فِيهَا أَبَدًا ۚ رَّضِيَ اللَّهُ عَنْهُمْ وَرَضُوا عَنْهُ ۚ ذَٰلِكَ لِمَنْ خَشِيَ رَبَّهُ', meaning: 'Su recompensa junto a su Señor serán los Jardines del Edén; Al-lah está complacido con ellos y ellos con Él', audioUrl: getAyahAudio(98, 8) }
    ]
  },

  // 99. Az-Zalzalah
  {
    number: 99,
    name: 'Az-Zalzalah',
    nameArabic: 'سُورَةُ الزَّلْزَلَةِ',
    nameEs: 'El Terremoto (Az-Zalzalah)',
    versesCount: 8,
    revelationType: 'مَدَنِيَّة',
    description: 'تُذَكِّرُنَا أَنَّ كُلَّ عَمَلٍ مَهْمَا صَغُرَ كَمِثْقَالِ ذَرَّةٍ سَنَرَاهُ عِنْدَ اللهِ',
    verses: [
      { number: 1, text: 'إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا', meaning: 'Cuando la tierra sea sacudida con su gran terremoto final', audioUrl: getAyahAudio(99, 1) },
      { number: 2, text: 'وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا', meaning: 'Y la tierra expulse todo lo que guardaba en su interior', audioUrl: getAyahAudio(99, 2) },
      { number: 3, text: 'وَقَالَ الْإِنسَانُ مَا لَهَا', meaning: 'Y el ser humano asombrado pregunte: ¿Qué le sucede?', audioUrl: getAyahAudio(99, 3) },
      { number: 4, text: 'يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا', meaning: 'Ese día la tierra dará testimonio de cuanto ocurrió sobre ella', audioUrl: getAyahAudio(99, 4) },
      { number: 5, text: 'بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا', meaning: 'Porque tu Señor así se lo habrá ordenado', audioUrl: getAyahAudio(99, 5) },
      { number: 6, text: 'يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ', meaning: 'Ese día las personas comparecerán en grupos para ver sus acciones', audioUrl: getAyahAudio(99, 6) },
      { number: 7, text: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ', meaning: 'Quien haya hecho el peso de un átomo de bien, lo verá', audioUrl: getAyahAudio(99, 7) },
      { number: 8, text: 'وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ', meaning: 'Y quien haya hecho el peso de un átomo de mal, lo verá', audioUrl: getAyahAudio(99, 8) }
    ]
  },

  // 100. Al-'Adiyat
  {
    number: 100,
    name: "Al-'Adiyat",
    nameArabic: 'سُورَةُ العَادِيَاتِ',
    nameEs: "Los Corceles (Al-'Adiyat)",
    versesCount: 11,
    revelationType: 'مَكِّيَّة',
    description: 'قَسَمٌ بِالخَيْلِ السَّرِيعَةِ فِي سَبِيلِ اللهِ وَتَنْبِيهٌ عَلَى شُكْرِ نِعَمِ الرَّبِّ',
    verses: [
      { number: 1, text: 'وَالْعَادِيَاتِ ضَبْحًا', meaning: 'Por los nobles corceles que galopan jadeando', audioUrl: getAyahAudio(100, 1) },
      { number: 2, text: 'فَالْمُورِيَاتِ قَدْحًا', meaning: 'Cuyos cascos despiden chispas al golpear las piedras', audioUrl: getAyahAudio(100, 2) },
      { number: 3, text: 'فَالْمُغِيرَاتِ صُبْحًا', meaning: 'Que avanzan con valentía al amanecer', audioUrl: getAyahAudio(100, 3) },
      { number: 4, text: 'فَأَثَرْنَ بِهِ نَقْعًا', meaning: 'Levantando nubes de polvo en su carrera', audioUrl: getAyahAudio(100, 4) },
      { number: 5, text: 'فَوَسَطْنَ بِهِ جَمْعًا', meaning: 'Penetrando con intrepidez en medio de las filas', audioUrl: getAyahAudio(100, 5) },
      { number: 6, text: 'إِنَّ الْإِنسَانَ لِرَبِّهِ لَكَنُودٌ', meaning: 'Ciertamente el ser humano suele ser ingrato con su Señor', audioUrl: getAyahAudio(100, 6) },
      { number: 7, text: 'وَإِنَّهُ عَلَىٰ ذَٰلِكَ لَشَهِيدٌ', meaning: 'Y él mismo es testigo de ello con sus propias acciones', audioUrl: getAyahAudio(100, 7) },
      { number: 8, text: 'وَإِنَّهُ لِحُبِّ الْخَيْرِ لَشَدِيدٌ', meaning: 'Y por el amor apasionado al dinero y bienes mundanos', audioUrl: getAyahAudio(100, 8) },
      { number: 9, text: 'أَفَلَا يَعْلَمُ إِذَا بُعْثِرَ مَا فِي الْقُبُورِ', meaning: '¿Acaso no sabe qué pasará cuando los sepulcros sean abiertos?', audioUrl: getAyahAudio(100, 9) },
      { number: 10, text: 'وَحُصِّلَ مَا فِي الصُّدُورِ', meaning: 'Y se manifieste todo secreto guardado en los corazones', audioUrl: getAyahAudio(100, 10) },
      { number: 11, text: 'إِنَّ رَبَّهُم بِهِمْ يَوْمَئِذٍ لَّخَبِيرٌ', meaning: 'Ciertamente su Señor ese día estará bien enterado de todo', audioUrl: getAyahAudio(100, 11) }
    ]
  },

  // 101. Al-Qari'ah
  {
    number: 101,
    name: "Al-Qari'ah",
    nameArabic: 'سُورَةُ القَارِعَةِ',
    nameEs: "El Gran Golpe (Al-Qari'ah)",
    versesCount: 11,
    revelationType: 'مَكِّيَّة',
    description: 'تَصِفُ هَوْلَ يَوْمِ القِيَامَةِ وَمِيزَانَ الحَسَنَاتِ وَالسَّيِّئَاتِ',
    verses: [
      { number: 1, text: 'الْقَارِعَةُ', meaning: '¡El estruendo repentino del Día Final!', audioUrl: getAyahAudio(101, 1) },
      { number: 2, text: 'مَا الْقَارِعَةُ', meaning: '¿Qué es ese estruendo conmovedor?', audioUrl: getAyahAudio(101, 2) },
      { number: 3, text: 'وَمَا أَدْرَاكَ مَا الْقَارِعَةُ', meaning: '¿Y qué te hará comprender la magnitud del gran estruendo?', audioUrl: getAyahAudio(101, 3) },
      { number: 4, text: 'يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ', meaning: 'Ese día las personas serán como polillas dispersas', audioUrl: getAyahAudio(101, 4) },
      { number: 5, text: 'وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنفُوشِ', meaning: 'Y las montañas como copos de lana cardada al viento', audioUrl: getAyahAudio(101, 5) },
      { number: 6, text: 'فَأَمَّا مَن ثَقُلَتْ مَوَازِينُهُ', meaning: 'Aquel cuya balanza de buenas acciones resulte pesada', audioUrl: getAyahAudio(101, 6) },
      { number: 7, text: 'فَهُوَ فِي عِيشَةٍ رَّاضِيَةٍ', meaning: 'Disfrutará de una vida llena de dicha y satisfacción', audioUrl: getAyahAudio(101, 7) },
      { number: 8, text: 'وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ', meaning: 'Pero aquel cuya balanza resulte ligera de buenas obras', audioUrl: getAyahAudio(101, 8) },
      { number: 9, text: 'فَأُمُّهُ هَاوِيَةٌ', meaning: 'Su morada y destino será el abismo', audioUrl: getAyahAudio(101, 9) },
      { number: 10, text: 'وَمَا أَدْرَاكَ مَا هِيَهْ', meaning: '¿Y qué te hará comprender qué es ese abismo?', audioUrl: getAyahAudio(101, 10) },
      { number: 11, text: 'نَارٌ حَامِيَةٌ', meaning: '¡Es un Fuego abrasador!', audioUrl: getAyahAudio(101, 11) }
    ]
  },

  // 102. At-Takathur
  {
    number: 102,
    name: 'At-Takathur',
    nameArabic: 'سُورَةُ التَّكَاثُرِ',
    nameEs: 'El Afán de Acumular (At-Takathur)',
    versesCount: 8,
    revelationType: 'مَكِّيَّة',
    description: 'تَحْذِيرٌ مِنَ التَّفَاخُرِ بِالأَمْوَالِ وَالأَوْلَادِ وَنِسْيَانِ شُكْرِ النِّعَمِ',
    verses: [
      { number: 1, text: 'أَلْهَاكُمُ التَّكَاثُرُ', meaning: 'Os distrae y absorbe la rivalidad por acumular riquezas', audioUrl: getAyahAudio(102, 1) },
      { number: 2, text: 'حَتَّىٰ زُرْتُمُ الْمَقَابِرَ', meaning: 'Hasta que llegáis a las tumbas al final de vuestra vida', audioUrl: getAyahAudio(102, 2) },
      { number: 3, text: 'كَلَّا سَوْفَ تَعْلَمُونَ', meaning: '¡No debería ser así! Pronto sabréis la Verdad', audioUrl: getAyahAudio(102, 3) },
      { number: 4, text: 'ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ', meaning: '¡Sí, con toda certeza pronto lo sabréis!', audioUrl: getAyahAudio(102, 4) },
      { number: 5, text: 'كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ', meaning: '¡Si tan solo lo supierais con absoluta certeza!', audioUrl: getAyahAudio(102, 5) },
      { number: 6, text: 'لَتَرَوُنَّ الْجَحِيمَ', meaning: 'Ciertamente veréis el fuego del Infierno', audioUrl: getAyahAudio(102, 6) },
      { number: 7, text: 'ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ', meaning: 'Luego lo veréis con vuestros propios ojos sin duda alguna', audioUrl: getAyahAudio(102, 7) },
      { number: 8, text: 'ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ', meaning: 'Y ese día se os pedirá cuentas de cada bendición recibida', audioUrl: getAyahAudio(102, 8) }
    ]
  },

  // 103. Al-'Asr
  {
    number: 103,
    name: "Al-'Asr",
    nameArabic: 'سُورَةُ العَصْرِ',
    nameEs: "El Tiempo (Al-'Asr)",
    versesCount: 3,
    revelationType: 'مَكِّيَّة',
    description: 'أَوْجَزُ سُورَةٍ تُلَخِّصُ طَرِيقَ النَّجَاةِ: الإِيمَانُ وَالعَمَلُ الصَّالِحُ وَالتَّوَاصِي بِالحَقِّ وَالصَّبْرِ',
    verses: [
      { number: 1, text: 'وَالْعَصْرِ', meaning: 'Juro por el paso sagrado del tiempo', audioUrl: getAyahAudio(103, 1) },
      { number: 2, text: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ', meaning: 'Ciertamente el ser humano camina hacia la perdición', audioUrl: getAyahAudio(103, 2) },
      { number: 3, text: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ', meaning: 'Excepto quienes crean, obren rectamente y se aconsejen mutuamente la Verdad y la paciencia', audioUrl: getAyahAudio(103, 3) }
    ]
  },

  // 104. Al-Humazah
  {
    number: 104,
    name: 'Al-Humazah',
    nameArabic: 'سُورَةُ الهُمَزَةِ',
    nameEs: 'El Difamador (Al-Humazah)',
    versesCount: 9,
    revelationType: 'مَكِّيَّة',
    description: 'نَهْيٌ شَدِيدٌ عَنِ السُّخْرِيَةِ مِنَ النَّاسِ أَوِ الغِيبَةِ وَالتَّكَبُّرِ بِالمَالِ',
    verses: [
      { number: 1, text: 'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ', meaning: '¡Ay de todo calumniador, difamador y murmurador!', audioUrl: getAyahAudio(104, 1) },
      { number: 2, text: 'الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ', meaning: 'Aquel que solo se dedica a acumular riquezas y contarlas', audioUrl: getAyahAudio(104, 2) },
      { number: 3, text: 'يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ', meaning: 'Creyendo falsamente que su dinero lo hará eterno', audioUrl: getAyahAudio(104, 3) },
      { number: 4, text: 'كَلَّا ۖ لَيُنبَذَنَّ فِي الْحُطَمَةِ', meaning: '¡De ningún modo! Será arrojado al fuego triturador', audioUrl: getAyahAudio(104, 4) },
      { number: 5, text: 'وَمَا أَدْرَاكَ مَا الْحُطَمَةُ', meaning: '¿Y qué te hará comprender qué es el fuego triturador?', audioUrl: getAyahAudio(104, 5) },
      { number: 6, text: 'نَارُ اللَّهِ الْمُوقَدَةُ', meaning: 'Es el fuego encendido de Al-lah', audioUrl: getAyahAudio(104, 6) },
      { number: 7, text: 'الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ', meaning: 'Que penetra e inflama hasta los corazones', audioUrl: getAyahAudio(104, 7) },
      { number: 8, text: 'إِنَّهَا عَلَيْهِم مُّؤْصَدَةٌ', meaning: 'Ciertamente se cerrará sobre ellos sin salida', audioUrl: getAyahAudio(104, 8) },
      { number: 9, text: 'فِي عَمَدٍ مُّمَدَّدَةٍ', meaning: 'En columnas extendidas que no podrán derribar', audioUrl: getAyahAudio(104, 9) }
    ]
  },

  // 105. Al-Fil
  {
    number: 105,
    name: 'Al-Fil',
    nameArabic: 'سُورَةُ الفِيلِ',
    nameEs: 'El Elefante (Al-Fil)',
    versesCount: 5,
    revelationType: 'مَكِّيَّة',
    description: 'قِصَّةُ حِمَايَةِ اللهِ لِبَيْتِهِ الحَرَامِ وَإِهْلَاكِ جَيْشِ أَبْرَهَةَ وَالفِيلِ',
    verses: [
      { number: 1, text: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ', meaning: '¿No viste cómo actuó tu Señor contra el ejército del elefante?', audioUrl: getAyahAudio(105, 1) },
      { number: 2, text: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ', meaning: '¿Acaso no desbarató sus planes dejándolos en ruina?', audioUrl: getAyahAudio(105, 2) },
      { number: 3, text: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ', meaning: 'Y envió sobre ellos bandadas de aves celestiales en tropel', audioUrl: getAyahAudio(105, 3) },
      { number: 4, text: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ', meaning: 'Que arrojaban sobre ellos piedras de barro cocido', audioUrl: getAyahAudio(105, 4) },
      { number: 5, text: 'فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ', meaning: 'Dejándolos destrozados como paja comida por el ganado', audioUrl: getAyahAudio(105, 5) }
    ]
  },

  // 106. Quraysh
  {
    number: 106,
    name: 'Quraysh',
    nameArabic: 'سُورَةُ قُرَيْشٍ',
    nameEs: 'Los Quraysh',
    versesCount: 4,
    revelationType: 'مَكِّيَّة',
    description: 'تُذَكِّرُنَا بِنِعَمِ اللهِ عَلَيْنَا وَالأَمْنِ وَالرِّزْقِ وَدَعْوَةٍ لِعِبَادَةِ رَبِّ الكَعْبَةِ',
    verses: [
      { number: 1, text: 'لِإِيلَافِ قُرَيْشٍ', meaning: 'Por la costumbre tradicional de seguridad y viaje de los Quraysh', audioUrl: getAyahAudio(106, 1) },
      { number: 2, text: 'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ', meaning: 'Por sus seguras caravanas de invierno al sur y de verano al norte', audioUrl: getAyahAudio(106, 2) },
      { number: 3, text: 'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ', meaning: 'Que adoren y agradezcan al Señor de esta Casa Sagrada (la Kaaba)', audioUrl: getAyahAudio(106, 3) },
      { number: 4, text: 'الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ', meaning: 'Aquel que los alimentó contra el hambre y los libró de todo temor', audioUrl: getAyahAudio(106, 4) }
    ]
  },

  // 107. Al-Ma'un
  {
    number: 107,
    name: "Al-Ma'un",
    nameArabic: 'سُورَةُ المَاعُونِ',
    nameEs: "La Ayuda Pequeña (Al-Ma'un)",
    versesCount: 7,
    revelationType: 'مَكِّيَّة',
    description: 'تَحُثُّ عَلَى الإِحْسَانِ إِلَى اليَتِيمِ وَإِعَانَةِ النَّاسِ وَالنَّهْيِ عَنِ الرِّيَاءِ',
    verses: [
      { number: 1, text: 'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ', meaning: '¿Has visto a aquel que desmiente el Día del Juicio y la Retribución?', audioUrl: getAyahAudio(107, 1) },
      { number: 2, text: 'فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ', meaning: 'Es aquel que rechaza con aspereza y desprecio al huérfano', audioUrl: getAyahAudio(107, 2) },
      { number: 3, text: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ', meaning: 'Y no anima a alimentar a los pobres y necesitados', audioUrl: getAyahAudio(107, 3) },
      { number: 4, text: 'فَوَيْلٌ لِّلْمُصَلِّينَ', meaning: '¡Ay de aquellos orantes descuidados!', audioUrl: getAyahAudio(107, 4) },
      { number: 5, text: 'الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ', meaning: 'Aquellos que descuidan y postergan sus oraciones sin devoción', audioUrl: getAyahAudio(107, 5) },
      { number: 6, text: 'الَّذِينَ هُمْ يُرَاءُونَ', meaning: 'Que solo oran y actúan para ser vistos y elogiados por la gente', audioUrl: getAyahAudio(107, 6) },
      { number: 7, text: 'وَيَمْنَعُونَ الْمَاعُونَ', meaning: 'Y se niegan a prestar la ayuda más elemental a sus semejantes', audioUrl: getAyahAudio(107, 7) }
    ]
  },

  // 108. Al-Kawthar
  {
    number: 108,
    name: 'Al-Kawthar',
    nameArabic: 'سُورَةُ الكَوْثَرِ',
    nameEs: 'La Abundancia (Al-Kawthar)',
    versesCount: 3,
    revelationType: 'مَكِّيَّة',
    description: 'أَقْصَرُ سُورَةٍ فِي القُرْآنِ الكَرِيمِ، تُبَشِّرُنَا بِالخَيْرِ الكَثِيرِ وَنَهْرِ الكَوْثَرِ فِي الجَنَّةِ',
    verses: [
      { number: 1, text: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ', meaning: 'Te hemos concedido la abundancia del bien y el río Al-Kawthar en el Paraíso', audioUrl: getAyahAudio(108, 1) },
      { number: 2, text: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ', meaning: 'Reza con devoción a tu Señor y realiza ofrendas generosas', audioUrl: getAyahAudio(108, 2) },
      { number: 3, text: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ', meaning: 'Ciertamente quien te guarde odio quedará sin bendición ni recuerdo', audioUrl: getAyahAudio(108, 3) }
    ]
  },

  // 109. Al-Kafirun
  {
    number: 109,
    name: 'Al-Kafirun',
    nameArabic: 'سُورَةُ الكَافِرُونَ',
    nameEs: 'Los Incrédulos (Al-Kafirun)',
    versesCount: 6,
    revelationType: 'مَكِّيَّة',
    description: 'سُورَةُ البَرَاءَةِ مِنَ الشِّرْكِ وَإِخْلَاصِ التَّوْحِيدِ للهِ وَحْدَهُ لَا شَرِيكَ لَهُ',
    verses: [
      { number: 1, text: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ', meaning: 'Di: ¡Oh vosotros que rechazáis la Verdad!', audioUrl: getAyahAudio(109, 1) },
      { number: 2, text: 'لَا أَعْبُدُ مَا تَعْبُدُونَ', meaning: 'Yo no adoro lo que vosotros adoráis', audioUrl: getAyahAudio(109, 2) },
      { number: 3, text: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', meaning: 'Ni vosotros adoráis a Quien yo adoro', audioUrl: getAyahAudio(109, 3) },
      { number: 4, text: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ', meaning: 'Ni yo adoraré jamás lo que vosotros habéis adorado', audioUrl: getAyahAudio(109, 4) },
      { number: 5, text: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ', meaning: 'Ni vosotros adoraréis a Quien yo adoro', audioUrl: getAyahAudio(109, 5) },
      { number: 6, text: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ', meaning: 'Vosotros tenéis vuestra creencia y yo tengo mi religión', audioUrl: getAyahAudio(109, 6) }
    ]
  },

  // 110. An-Nasr
  {
    number: 110,
    name: 'An-Nasr',
    nameArabic: 'سُورَةُ النَّصْرِ',
    nameEs: 'El Socorro (An-Nasr)',
    versesCount: 3,
    revelationType: 'مَدَنِيَّة',
    description: 'بُشْرَى بِنَصْرِ اللهِ وَدُخُولِ النَّاسِ فِي دِينِ اللهِ أَفْوَاجاً وَالأَمْرُ بِالتَّسْبِيحِ وَالاسْتِغْفَارِ',
    verses: [
      { number: 1, text: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ', meaning: 'Cuando llegue el auxilio victorioso de Al-lah y la apertura de La Meca', audioUrl: getAyahAudio(110, 1) },
      { number: 2, text: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا', meaning: 'Y veas a la gente abrazar la religión de Al-lah en multitudes', audioUrl: getAyahAudio(110, 2) },
      { number: 3, text: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا', meaning: 'Glorifica con alabanzas a tu Señor y pídele perdón; Él siempre acepta el arrepentimiento', audioUrl: getAyahAudio(110, 3) }
    ]
  },

  // 111. Al-Masad
  {
    number: 111,
    name: 'Al-Masad',
    nameArabic: 'سُورَةُ المَسَدِ',
    nameEs: 'Las Fibras de Palmera (Al-Masad)',
    versesCount: 5,
    revelationType: 'مَكِّيَّة',
    description: 'عَاقِبَةُ كُلِّ مَنْ يُحَارِبُ الحَقَّ وَيُؤْذِي رَسُولَ اللهِ كَأَبِي لَهَبٍ وَزَوْجَتِهِ',
    verses: [
      { number: 1, text: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ', meaning: '¡Perezcan las manos de Abu Lahab y perezca él mismo!', audioUrl: getAyahAudio(111, 1) },
      { number: 2, text: 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ', meaning: 'De nada le servirá su riqueza ni cuanto acumuló', audioUrl: getAyahAudio(111, 2) },
      { number: 3, text: 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ', meaning: 'Entrará en un fuego de llamas ardientes', audioUrl: getAyahAudio(111, 3) },
      { number: 4, text: 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ', meaning: 'Y su mujer, la portadora de espinas para dañar', audioUrl: getAyahAudio(111, 4) },
      { number: 5, text: 'فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ', meaning: 'Llevará en su cuello una soga retorcida de fibras de palmera', audioUrl: getAyahAudio(111, 5) }
    ]
  },

  // 112. Al-Ikhlas
  {
    number: 112,
    name: 'Al-Ikhlas',
    nameArabic: 'سُورَةُ الإِخْلَاصِ',
    nameEs: 'La Fe Pura (Al-Ikhlas)',
    versesCount: 4,
    revelationType: 'مَكِّيَّة',
    description: 'تُعَلِّمُنَا تَوْحِيدَ اللهِ وَأَنَّهُ الوَاحِدُ الأَحَدُ الصَّمَدُ الَّذِي لَا شَرِيكَ لَهُ',
    verses: [
      { number: 1, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ', meaning: 'Di: Él es Al-lah, Uno y Único', audioUrl: getAyahAudio(112, 1) },
      { number: 2, text: 'اللَّهُ الصَّمَدُ', meaning: 'Al-lah es el Absoluto, de Quien todos dependen y Él no depende de nadie', audioUrl: getAyahAudio(112, 2) },
      { number: 3, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ', meaning: 'No ha engendrado ni ha sido engendrado', audioUrl: getAyahAudio(112, 3) },
      { number: 4, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ', meaning: 'Y no hay nadie semejante ni comparable a Él', audioUrl: getAyahAudio(112, 4) }
    ]
  },

  // 113. Al-Falaq
  {
    number: 113,
    name: 'Al-Falaq',
    nameArabic: 'سُورَةُ الفَلَقِ',
    nameEs: 'El Amanecer (Al-Falaq)',
    versesCount: 5,
    revelationType: 'مَكِّيَّة',
    description: 'المُعَوِّذَةُ الأُولَى: نَسْتَعِيذُ فِيهَا بِاللهِ مِنْ كُلِّ شَرٍّ وَحَسَدٍ فِي الكَوْنِ',
    verses: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', meaning: 'Di: Me refugio en el Señor del alba que disipa la oscuridad', audioUrl: getAyahAudio(113, 1) },
      { number: 2, text: 'مِن شَرِّ مَا خَلَقَ', meaning: 'Del mal que pueda existir en cuanto Él ha creado', audioUrl: getAyahAudio(113, 2) },
      { number: 3, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ', meaning: 'Y del mal de la noche cuando cubre todo con su sombra', audioUrl: getAyahAudio(113, 3) },
      { number: 4, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ', meaning: 'Y del mal de las artes oscuras y los nudos', audioUrl: getAyahAudio(113, 4) },
      { number: 5, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ', meaning: 'Y del mal del envidioso cuando siente envidia', audioUrl: getAyahAudio(113, 5) }
    ]
  },

  // 114. An-Nas (خاتمة القرآن الكريم والحزب الستون)
  {
    number: 114,
    name: 'An-Nas',
    nameArabic: 'سُورَةُ النَّاسِ',
    nameEs: 'Los Hombres (An-Nas)',
    versesCount: 6,
    revelationType: 'مَكِّيَّة',
    description: 'خَاتِمَةُ القُرْآنِ الكَرِيمِ: سُورَةُ الحِمَايَةِ وَالأَمَانِ لِكُلِّ طِفْلٍ مُسْلِمٍ مِنَ الوَسْوَاسِ',
    verses: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', meaning: 'Di: Me refugio en el Creador y Sustentador de toda la humanidad', audioUrl: getAyahAudio(114, 1) },
      { number: 2, text: 'مَلِكِ النَّاسِ', meaning: 'El Rey y Soberano supremo de toda la humanidad', audioUrl: getAyahAudio(114, 2) },
      { number: 3, text: 'إِلَٰهِ النَّاسِ', meaning: 'El único Dios digno de adoración de toda la humanidad', audioUrl: getAyahAudio(114, 3) },
      { number: 4, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ', meaning: 'Del mal del susurrador que huye y retrocede cuando se recuerda a Dios', audioUrl: getAyahAudio(114, 4) },
      { number: 5, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ', meaning: 'Que insinúa pensamientos oscuros en los corazones de las personas', audioUrl: getAyahAudio(114, 5) },
      { number: 6, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ', meaning: 'Tanto provenga de entre los genios como de entre los seres humanos', audioUrl: getAyahAudio(114, 6) }
    ]
  }
];
