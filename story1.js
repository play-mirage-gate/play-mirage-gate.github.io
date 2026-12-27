/* القوانين والدول والمخالفات. كل نص: عربي | English | Español | Français
   بداية السطر: @ راوٍ   > أنت   # الرائد حمد   وبدون علامة = المتحدث */
const NAT = {
  suhail: { n: 'سُهيل|Suhail|Suhail|Suhail', c: '#1f5a55', cities: ['الثريا|Thurayya', 'نجمان|Najman', 'وادي السدر|Wadi Sidr'] },
  qamra: { n: 'قَمرة|Qamra|Qamra|Qamra', c: '#2f4673', cities: ['حصن النسر|Eagle Fort|Fuerte del Águila|Fort de l’Aigle', 'ثلجان|Thaljan', 'رأس القمر|Ras Qamar'] },
  rayhan: { n: 'ريحان|Rayhan|Rayhan|Rayhan', c: '#3f6236', cities: ['المرجان|Marjan', 'ندى|Nada', 'الساحل الأخضر|Green Coast|Costa Verde|Côte Verte'] },
  dukhan: { n: 'دُخان|Dukhan|Dukhan|Dukhan', c: '#51434a', cities: ['المصهرة|Mashara', 'الفرن|Furn', 'حديدة|Hadida'] },
  oases: { n: 'الواحات|The Oases|Los Oasis|Les Oasis', c: '#84452a', cities: ['عين الذهب|Ain Dhahab', 'النخلتين|Nakhlatayn', 'بئر الغزال|Bir Ghazal'] },
};
const PURP = ['زيارة أهل|Family visit|Visita familiar|Visite familiale', 'تجارة|Trade|Comercio|Commerce', 'عمل|Work|Trabajo|Travail', 'عبور|Transit|Tránsito|Transit', 'سياحة|Tourism|Turismo|Tourisme', 'علاج|Medical|Médico|Médical', 'زواج|Wedding|Boda|Mariage'];
const DUR = ['يومان|2 days|2 días|2 jours', 'أسبوع|1 week|1 semana|1 semaine', 'أسبوعان|2 weeks|2 semanas|2 semaines', 'شهر|1 month|1 mes|1 mois', '3 أشهر|3 months|3 meses|3 mois'];
/* police = تستحق استدعاء الشرطة */
const ERR = {
  exp: { m: 'الجواز منتهي الصلاحية|Passport has expired|Pasaporte caducado|Passeport expiré' },
  photo: { police: 1, m: 'الصورة لشخص آخر|The photo shows someone else|La foto es de otra persona|La photo est celle d’un autre' },
  city: { police: 1, m: 'هذه المدينة لا تتبع هذه الدولة|That city isn’t in this country|Esa ciudad no es de ese país|Cette ville n’est pas de ce pays' },
  pname: { m: 'الاسم يختلف بين الورقتين|Names don’t match|Los nombres no coinciden|Les noms diffèrent' },
  pno: { m: 'رقم الجواز لا يطابق التصريح|Passport numbers don’t match|Los números no coinciden|Les numéros diffèrent' },
  pexp: { m: 'التصريح منتهي الصلاحية|Permit has expired|Permiso caducado|Permis expiré' },
  noperm: { m: 'لا يوجد تصريح دخول|No entry permit|Sin permiso de entrada|Pas de permis d’entrée' },
  purp: { m: 'سبب الزيارة يخالف أقواله|Stated purpose doesn’t match|El motivo no coincide|Le motif ne correspond pas' },
  dur: { m: 'المدة تخالف أقواله|Stated duration doesn’t match|La duración no coincide|La durée ne correspond pas' },
  seal: { police: 1, m: 'الختم السري مزوّر|The hidden seal is forged|El sello oculto es falso|Le sceau caché est faux' },
  bag: { police: 1, m: 'ممنوعات في الحقيبة|Contraband in the bag|Contrabando en la maleta|Contrebande dans la valise' },
  bribe: { police: 1, m: 'حاول أن يرشوك|Attempted bribery|Intento de soborno|Tentative de corruption' },
  bomb: { police: 1, m: 'قنبلة موقوتة في الحقيبة|A time bomb in the bag|Una bomba de relojería en la maleta|Une bombe à retardement dans la valise' },
  health: { m: 'الشهادة الصحية منتهية|Health card has expired|Cartilla sanitaria caducada|Carnet de santé expiré' },
  nohealth: { m: 'لا توجد شهادة صحية|No health card|Sin cartilla sanitaria|Pas de carnet de santé' },
  fever: { m: 'عليه بقع الحمى الزرقاء|Blue fever marks|Marcas de fiebre azul|Marques de fièvre bleue' },
  ban: { m: 'مواطنو دُخان ممنوعون اليوم|Dukhani citizens are barred today|Dujaníes vetados hoy|Les Dukhanais sont interdits aujourd’hui' },
  wanted: { police: 1, m: 'هذا وجه مطلوب للعدالة|This face is on the wanted board|Este rostro está en busca y captura|Ce visage est recherché' },
  crow: { police: 1, m: 'وشم الغراب على الفك|The Crow’s mark on the jaw|La marca del Cuervo en la mandíbula|La marque du Corbeau sur la mâchoire' },
  nopass: { m: 'لا يوجد جواز سفر|No passport|Sin pasaporte|Pas de passeport' },
  toy: { m: 'هذا جواز مرسوم بالألوان|This passport is drawn in crayon|Este pasaporte está dibujado con ceras|Ce passeport est dessiné aux crayons' },
  drum: { m: 'الصورة لطبلة|The photo is of a drum|La foto es de un tambor|La photo montre un tambour' },
  dup: { police: 1, m: 'هذا الجواز دخل قبل قليل|This passport already went through|Este pasaporte ya pasó|Ce passeport est déjà passé' },
};
const RULES = {
  pass: ['الجواز|Passport|Pasaporte|Passeport', 'لكل مسافر جواز ساري المفعول، وصورته تطابق وجهه.|Every traveller needs a valid passport with a matching photo.|Todo viajero necesita un pasaporte vigente con foto que coincida.|Tout voyageur doit avoir un passeport valide avec une photo conforme.'],
  permit: ['تصريح الدخول|Entry permit|Permiso de entrada|Permis d’entrée', 'كل أجنبي يحتاج إلى تصريح ساري المفعول، باسمه ورقم جوازه.|Every foreigner needs a valid permit with the same name and passport number.|Todo extranjero necesita un permiso vigente con el mismo nombre y número.|Tout étranger doit avoir un permis valide aux mêmes nom et numéro.'],
  city: ['مدينة الإصدار|Issuing city|Ciudad de emisión|Ville d’émission', 'يجب أن تكون مدينة الإصدار من مدن الدولة نفسها. راجع جدول الدول.|The issuing city must belong to that country. Check the country table.|La ciudad debe pertenecer a ese país. Consulta la tabla.|La ville doit appartenir à ce pays. Voyez le tableau.'],
  said: ['أقوال المسافر|Statement|Declaración|Déclaration', 'سبب الزيارة ومدتها في ورقة الأقوال يجب أن يطابقا التصريح.|Purpose and duration in the statement must match the permit.|Motivo y duración declarados deben coincidir con el permiso.|Motif et durée déclarés doivent correspondre au permis.'],
  wanted: ['المطلوبون|Wanted|Buscados|Recherchés', 'قارن الوجوه بلوحة المطلوبين. إن تطابق الوجه فاستدعِ الشرطة.|Compare faces with the wanted board. Call the police on a match.|Compara los rostros con el tablero. Si coincide, llama a la policía.|Comparez les visages au tableau. Appelez la police si c’est lui.'],
  seal: ['الختم السري|Hidden seal|Sello oculto|Sceau caché', 'تحت المصباح البنفسجي يظهر على التصريح شعار دولة المسافر. إن غاب أو اختلف فهو مزوّر.|Under the violet lamp the permit shows the traveller’s national emblem. Missing or different means forged.|Bajo la lámpara violeta aparece el emblema del país. Si falta o es otro, es falso.|Sous la lampe violette apparaît l’emblème du pays. Absent ou différent, il est faux.'],
  bag: ['الحقائب|Luggage|Equipaje|Bagages', 'ممنوع: الخناجر، وأجهزة اللاسلكي، وسبائك الذهب، والأدوية المهرّبة، والمتفجرات.|Banned: daggers, radios, gold bars, smuggled medicine, explosives.|Prohibido: dagas, radios, lingotes, medicinas de contrabando, explosivos.|Interdits : dagues, radios, lingots, médicaments de contrebande, explosifs.'],
  health: ['الشهادة الصحية|Health card|Cartilla sanitaria|Carnet de santé', 'مطلوبة من الجميع. ومن ظهرت عليه بقع زرقاء يُرفض دائماً.|Required from everyone. Anyone with blue marks is refused.|Obligatoria para todos. Quien tenga marcas azules se rechaza.|Obligatoire pour tous. Toute personne à marques bleues est refusée.'],
  crow: ['جماعة الغراب|The Crow|El Cuervo|Le Corbeau', 'أعضاء الغراب يحملون وشماً أسود على الفك. إن رأيته فاستدعِ الشرطة ولو كانت الأوراق سليمة.|Members of the Crow wear a black mark on the jaw. If you see it, call the police, even if the papers are perfect.|Los miembros del Cuervo llevan una marca negra en la mandíbula. Si la ves, llama a la policía aunque los papeles estén en regla.|Les membres du Corbeau portent une marque noire sur la mâchoire. Si vous la voyez, appelez la police, même si les papiers sont en règle.'],
  ban: ['حظر دُخان|Dukhan ban|Veto a Dujan|Interdiction de Dukhan', 'يُمنع دخول مواطني دُخان حتى إشعار آخر.|Citizens of Dukhan are barred until further notice.|Se prohíbe la entrada a ciudadanos de Dujan hasta nuevo aviso.|Les citoyens de Dukhan sont interdits jusqu’à nouvel ordre.'],
};
/* الهجمات على البوابة */
const RAID = {
  raid1: { who: ['raider'], t: '@ صرخة في الطابور. رجل ملثّم يقفز فوق الحاجز ويركض نحو البوابة!|@ A scream in the queue. A masked man vaults the barrier and runs for the gate!|@ Un grito en la cola. ¡Un enmascarado salta la barrera y corre hacia la puerta!|@ Un cri dans la file. Un homme masqué saute la barrière et court vers la porte !', win: '# أمسكوه! ...على فكه وشم غراب. احفظ هذا الشكل جيداً.|# They got him! ...There’s a crow on his jaw. Learn that shape well.|# ¡Lo tienen! ...Lleva un cuervo en la mandíbula. Apréndete esa marca.|# Ils l’ont ! ...Un corbeau sur la mâchoire. Retiens bien cette marque.', lose: '# أصاب حارساً وهرب. في المرة القادمة لا تفكر. ارفع السماعة.|# He hurt a guard and got away. Next time don’t think. Pick up the phone.|# Hirió a un guardia y escapó. La próxima vez no pienses. Coge el teléfono.|# Il a blessé un garde et s’est enfui. La prochaine fois, ne réfléchis pas. Décroche.' },
  raid2: { who: ['raider', 'crow2'], t: '@ انطفأت أضواء البوابة. اثنان هذه المرة، ومن جهتين!|@ The gate lights go out. Two of them this time, from both sides!|@ Se apagan las luces. ¡Esta vez son dos, por ambos lados!|@ Les lumières s’éteignent. Ils sont deux cette fois, des deux côtés !', win: '# الاثنان! أمسكنا الاثنين! أمي لن تصدقني!|# Both! We got both of them! My mother won’t believe me!|# ¡Los dos! ¡Tenemos a los dos! ¡Mi madre no me creerá!|# Les deux ! On a les deux ! Ma mère ne me croira pas !', lose: '# احترق المستودع الشرقي كله. اجلس. اشرب ماءً. ثم نعود إلى العمل.|# The whole east store is gone. Sit. Drink some water. Then back to work.|# Ardió todo el almacén este. Siéntate. Bebe agua. Y volvemos al trabajo.|# Tout l’entrepôt est a brûlé. Assieds-toi. Bois de l’eau. Puis au travail.' },
};
