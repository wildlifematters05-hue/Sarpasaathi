import type { LearningLesson, MythBusterItem, QuizQuestion } from '../types/domain';

export interface SafetyTopic {
  id: string;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  pointsEn: string[];
  pointsHi: string[];
  source: string;
}

export const SAFETY_TOPICS: SafetyTopic[] = [
  {
    id: 'encounter-do',
    titleEn: 'What to Do When You Encounter a Snake',
    titleHi: 'साँप दिखने पर क्या करें',
    summaryEn: 'Stay calm and give the animal space. Most snakes retreat quickly when not cornered.',
    summaryHi: 'शांत रहें और साँप को पर्याप्त जगह दें। घेरने न पर अधिकांश साँप अपने आप सुरक्षित स्थान की ओर चले जाते हैं।',
    pointsEn: [
      'Stop moving immediately and keep a distance of at least 2–3 metres.',
      'Keep children and pets indoors or well clear of the area.',
      'Watch the snake calmly from afar so a trained rescuer knows where it sheltered.',
      'Only if completely safe without stepping closer, take a zoomed photo to share with a rescuer.',
    ],
    pointsHi: [
      'तुरंत रुक जाएँ और साँप से कम से कम 2–3 मीटर की सुरक्षित दूरी बनाए रखें।',
      'बच्चों और पालतू जानवरों को तुरंत अंदर या सुरक्षित दूरी पर ले जाएँ।',
      'दूर से ही नज़र रखें ताकि प्रशिक्षित रेस्क्यूअर को पता रहे कि साँप किस दिशा में गया है।',
      'यदि पास जाए बिना सुरक्षित हो, तो केवल ज़ूम करके फ़ोटो लें और रेस्क्यूअर से साझा करें।',
    ],
    source: 'Indian Herpetological Coexistence Guidelines / Madras Crocodile Bank Trust awareness material',
  },
  {
    id: 'encounter-dont',
    titleEn: 'What NOT to Do During a Snake Encounter',
    titleHi: 'साँप दिखने पर क्या बिल्कुल न करें',
    summaryEn: 'Most snakebites happen when people attempt to catch, poke, chase, or kill a snake.',
    summaryHi: 'अधिकांश सर्पदंश की घटनाएँ तब होती हैं जब लोग साँप को पकड़ने, छेड़ने, भगाने या मारने की कोशिश करते हैं।',
    pointsEn: [
      'Never try to catch, pin down, lift, or kill the snake.',
      'Never throw stones, pour hot water, kerosene, or chemical sprays.',
      'Never crowd around the snake to take close-up selfies or videos.',
      'Never poke blindly into burrows, woodpiles, or tall grass with sticks or bare hands.',
    ],
    pointsHi: [
      'कभी भी साँप को पकड़ने, दबाने, उठाने या मारने की कोशिश न करें।',
      'पत्थर न फेंकें, और न ही गर्म पानी, मिट्टी का तेल या रसायन डालें।',
      'नज़दीकी सेल्फ़ी या वीडियो बनाने के लिए साँप के चारों ओर भीड़ न लगाएँ।',
      'बिल, लकड़ी के ढेर या घनी घास में हाथ या डंडे से बिना देखे टटोलें नहीं।',
    ],
    source: 'Wildlife Trust of India & WHO Snakebite Prevention Guidance',
  },
  {
    id: 'inside-house',
    titleEn: 'When a Snake Enters a House',
    titleHi: 'यदि साँप घर के अंदर आ जाए',
    summaryEn: 'Contain the room safely without trapping or harming the snake and call a verified rescuer.',
    summaryHi: 'साँप को नुकसान पहुँचाए बिना कमरे को सुरक्षित करें और तुरंत सत्यापित रेस्क्यूअर को बुलाएँ।',
    pointsEn: [
      'Guide everyone out of the room calmly; close internal doors leading to bedrooms.',
      'If possible from outside, place a folded towel under the door gap to keep it in one room.',
      'If the snake is near an open exterior exit with nobody blocking it, keep lights low and stay back so it can exit on its own.',
      'Contact a verified wildlife rescuer or local Forest Department helpline.',
    ],
    pointsHi: [
      'सभी लोगों को शांत तरीके से कमरे से बाहर निकालें और अन्य कमरों के दरवाज़े बंद कर दें।',
      'बाहर से संभव हो तो दरवाज़े के नीचे के खाली स्थान में मुड़ा हुआ तौलिया लगा दें।',
      'यदि साँप खुले बाहर जाने वाले दरवाज़े के पास है और रास्ता साफ है, तो भीड़ हटा दें ताकि वह स्वयं बाहर जा सके।',
      'तुरंत सत्यापित वन्यजीव रेस्क्यूअर या स्थानीय वन विभाग हेल्पलाइन से संपर्क करें।',
    ],
    source: 'State Forest Department Human-Wildlife Conflict Protocols',
  },
  {
    id: 'why-enter',
    titleEn: 'Why Snakes Enter Residential Areas & Why Not to Kill Them',
    titleHi: 'साँप रिहायशी इलाकों में क्यों आते हैं और उन्हें क्यों नहीं मारना चाहिए',
    summaryEn: 'Snakes follow prey (rats, frogs) and shelter during heavy rain or heat—they are vital ecosystem allies.',
    summaryHi: 'साँप भोजन (चूहे, मेंढक) और बारिश या गर्मी से आश्रय की तलाश में आते हैं—वे हमारे पर्यावरण के महत्वपूर्ण सहयोगी हैं।',
    pointsEn: [
      'Unsecured grain, garbage, and rodent holes attract rats—which in turn attract snakes.',
      'Monsoon flooding drives burrowing snakes toward dry porches and garden sheds.',
      'Killing snakes destabilises rodent control and increases bite risk during the confrontation.',
      'All native Indian snake species are protected under India’s Wildlife (Protection) Act, 1972.',
    ],
    pointsHi: [
      'खुला अनाज, कचरा और चूहों के बिल चूहों को बुलाते हैं—और उन्हीं का पीछा करते हुए साँप आते हैं।',
      'मानसून में पानी भरने पर बिलों में रहने वाले साँप सूखी जगह की तलाश में बाहर आते हैं।',
      'साँप को मारने से चूहों पर प्राकृतिक नियंत्रण बिगड़ता है और मारने की कोशिश में ही काटने का खतरा सबसे अधिक होता है।',
      'भारत में सभी देशी साँप वन्यजीव (संरक्षण) अधिनियम, 1972 के तहत संरक्षित हैं।',
    ],
    source: 'Wildlife (Protection) Act, 1972 & ZSI Conservation Publications',
  },
  {
    id: 'pets-children',
    titleEn: 'Keeping Children, Pets & Homes Safe',
    titleHi: 'बच्चों, पालतू जानवरों और घर को सुरक्षित कैसे रखें',
    summaryEn: 'Simple preventive habits dramatically lower accidental encounters around Indian homes and farms.',
    summaryHi: 'कुछ सरल सावधानियाँ अपनाकर घर और खेत के आसपास अनचाही मुठभेड़ को काफी हद तक रोका जा सकता है।',
    pointsEn: [
      'Keep grass trimmed and clear piles of bricks, scrap wood, or unused flowerpots away from walls.',
      'Seal gaps under exterior doors and fit fine mesh over ground-level drain outlets.',
      'Always use a bright torch after sunset and shake out boots, helmets, or folded mats kept outdoors.',
      'Keep dogs on a short leash near thick bushes at dusk; curious pets often provoke defensive bites.',
    ],
    pointsHi: [
      'घर की दीवारों से सटे ईंट, लकड़ी या कबाड़ के ढेर न रखें और घास छोटी रखें।',
      'बाहरी दरवाज़ों के नीचे के बड़े अंतर को बंद करें और जमीनी नालियों पर जाली लगाएँ।',
      'सूर्यास्त के बाद हमेशा तेज़ टॉर्च का उपयोग करें और बाहर रखे जूते या चटाई पहनने से पहले जाँच लें।',
      'शाम के समय झाड़ियों के पास पालतू कुत्तों को पट्टे में रखें, क्योंकि जिज्ञासावश पास जाने पर दुर्घटना हो सकती है।',
    ],
    source: 'WHO South-East Asia Snakebite Prevention Framework',
  },
];

export const LEARNING_LESSONS: LearningLesson[] = [
  {
    id: 'lesson-anatomy',
    level: 'beginner',
    titleEn: 'Snake Anatomy & Locomotion',
    titleHi: 'साँपों की शरीर रचना और चाल',
    topicTag: 'Anatomy',
    topicTagHi: 'शरीर रचना',
    readTime: '4 min read',
    readTimeHi: '4 मिनट पठन',
    summaryEn: 'How snakes thrive without limbs using specialised vertebrae, ribs, and ventral scales.',
    summaryHi: 'बिना पैरों के भी साँप विशेष रीढ़ की हड्डियों, पसलियों और पेट की शल्कों (स्केल्स) की मदद से कैसे चलते हैं।',
    sections: [
      {
        headingEn: 'Flexible Spine & Ribs',
        headingHi: 'लचीली रीढ़ और पसलियाँ',
        bodyEn:
          'Depending on the species, a snake skeleton can have 150 to over 400 vertebrae, each paired with flexible ribs anchored to strong muscles. Snakes do not have a sternum (breastbone), allowing their ribcage to expand when swallowing prey whole.',
        bodyHi:
          'प्रजाति के अनुसार साँप के कंकाल में 150 से 400 से अधिक कशेरुकाएँ (रीढ़ की हड्डियाँ) होती हैं। इनमें छाती की हड्डी नहीं होती, जिससे वे पूरा शिकार निगलते समय अपनी पसलियों को फैला सकते हैं।',
      },
      {
        headingEn: 'Scales & Shedding (Ecdysis)',
        headingHi: 'शल्क और केंचुली उतारना',
        bodyEn:
          'Snake skin is dry and made of keratin (like human fingernails), never slimy. As snakes grow, they periodically shed their outer skin layer in one piece—including a clear protective scale over each eye called the brille.',
        bodyHi:
          'साँप की त्वचा सूखी और केराटिन से बनी होती है, चिपचिपी नहीं। बढ़ने के साथ वे समय-समय पर अपनी बाहरी त्वचा (केंचुली) उतारते हैं, जिसमें आँखों की पारदर्शी परत भी शामिल होती है।',
      },
    ],
    keyTakeawayEn: 'Snakes have dry keratin scales and elongated internal organs adapted to a limbless body plan.',
    keyTakeawayHi: 'साँपों की त्वचा सूखी होती है और उनका पूरा शरीर बिना पैरों के जीवन के लिए अनुकूलित होता है।',
    source: 'Whitaker & Captain (2004), Snakes of India',
  },
  {
    id: 'lesson-sensory',
    level: 'beginner',
    titleEn: 'Forked Tongue, Jacobson’s Organ & Vibrations',
    titleHi: 'दोमुँही जीभ, जैकबसन अंग और कंपन की समझ',
    topicTag: 'Sensory Systems',
    topicTagHi: 'संवेदी तंत्र',
    readTime: '4 min read',
    readTimeHi: '4 मिनट पठन',
    summaryEn: 'Why snakes flick their tongues, how they sense ground vibrations, and how pit vipers detect heat.',
    summaryHi: 'साँप बार-बार जीभ बाहर क्यों निकालते हैं, ज़मीन के कंपन को कैसे महसूस करते हैं और पिट वाइपर गर्मी कैसे पहचानते हैं।',
    sections: [
      {
        headingEn: 'Stereo Chemical Sensing',
        headingHi: 'दिशा के साथ गंध की पहचान',
        bodyEn:
          'A snake flicks its forked tongue to collect microscopic scent molecules from the air and ground, then delivers them to the vomeronasal (Jacobson’s) organ in the roof of its mouth. The two tips help the snake tell which direction a scent trail leads.',
        bodyHi:
          'साँप अपनी दोमुँही जीभ से हवा और ज़मीन से गंध के सूक्ष्म कण इकट्ठा करते हैं और तालु में स्थित जैकबसन अंग तक पहुँचाते हैं। जीभ के दो सिरे उन्हें गंध की दिशा समझने में मदद करते हैं।',
      },
      {
        headingEn: 'Hearing Vibrations & Thermal Pits',
        headingHi: 'कंपन और ऊष्मा संवेदन',
        bodyEn:
          'Snakes lack external ears, so they hear poorly through air, but their lower jawbone (quadrate bone) conducts low-frequency ground vibrations straight to the inner ear. Pit vipers and pythons also possess infrared-sensing pits to detect warm-blooded prey in darkness.',
        bodyHi:
          'साँपों के बाहरी कान नहीं होते, लेकिन उनका निचला जबड़ा ज़मीन के कंपन को सीधे भीतरी कान तक पहुँचाता है। पिट वाइपर और अजगर में अंधेरे में गर्मी पहचानने वाले विशेष संवेदी गड्ढे (पिट्स) भी होते हैं।',
      },
    ],
    keyTakeawayEn: 'Heavy footsteps alert snakes through ground vibrations long before you see them, giving them a chance to move away.',
    keyTakeawayHi: 'ज़मीन पर भारी कदमों के कंपन से साँप पहले ही सतर्क होकर दूर हट जाते हैं।',
    source: 'Herpetological Sensory Physiology / ZSI Educational Monographs',
  },
  {
    id: 'lesson-venom-repro',
    level: 'intermediate',
    titleEn: 'Venom Systems, Reproduction & Defensive Behaviour',
    titleHi: 'विष प्रणाली, प्रजनन और रक्षात्मक व्यवहार',
    topicTag: 'Biology & Ecology',
    topicTagHi: 'जीव विज्ञान व पारिस्थितिकी',
    readTime: '5 min read',
    readTimeHi: '5 मिनट पठन',
    summaryEn: 'Understanding why snakes produce venom primarily for hunting, egg vs live birth strategies, and warning displays.',
    summaryHi: 'साँपों में विष का मुख्य उद्देश्य, अंडे बनाम जीवित बच्चे देने की प्रक्रिया और चेतावनी देने के तरीके।',
    sections: [
      {
        headingEn: 'Venom Is Modified Saliva for Prey',
        headingHi: 'विष मुख्य रूप से शिकार के लिए होता है',
        bodyEn:
          'Venom evolved primarily to subdue fast-moving prey and begin digestion, not to hunt humans. Producing venom costs metabolic energy, so many defensive bites by venomous snakes are actually "dry bites" without venom injection—though every suspected bite must still receive urgent hospital care.',
        bodyHi:
          'विष मुख्यतः शिकार को काबू करने और पचाने के लिए विकसित हुआ है, इंसानों पर हमले के लिए नहीं। कभी-कभी आत्मरक्षा में साँप बिना विष छोड़े (ड्राई बाइट) भी काट सकते हैं, फिर भी हर संदिग्ध सर्पदंश में तुरंत अस्पताल जाना आवश्यक है।',
      },
      {
        headingEn: 'Oviparous vs Viviparous Snakes',
        headingHi: 'अंडे देने वाले और बच्चे देने वाले साँप',
        bodyEn:
          'Many Indian snakes like cobras, kraits, and rat snakes lay eggs (oviparous). Others like Russell’s Viper, Saw-scaled Viper, and sea snakes give birth to live young (viviparous). Defensive displays—hood spreading, hissing, or tail rattling—are warnings asking threats to back away.',
        bodyHi:
          'नाग, करैत और धामन जैसे कई भारतीय साँप अंडे देते हैं, जबकि रसेल वाइपर, सॉ-स्केल्ड वाइपर और समुद्री साँप सीधे जीवित बच्चों को जन्म देते हैं। फन फैलाना या फुफकारना हमला नहीं, बल्कि दूर हटने की चेतावनी है।',
      },
    ],
    keyTakeawayEn: 'Defensive postures are warning signals meant to avoid confrontation, not signs of aggression.',
    keyTakeawayHi: 'फन फैलाना या फुफकारना टकराव टालने की चेतावनी होती है, न कि हमला करने की इच्छा।',
    source: 'WHO Guidelines & Whitaker & Captain (2004)',
  },
  {
    id: 'lesson-conservation',
    level: 'intermediate',
    titleEn: 'Indian Snake Diversity & Conservation Coexistence',
    titleHi: 'भारतीय साँप विविधता और संरक्षण सह-अस्तित्व',
    topicTag: 'Conservation',
    topicTagHi: 'संरक्षण',
    readTime: '4 min read',
    readTimeHi: '4 मिनट पठन',
    summaryEn: 'The ecological value of India’s 300+ snake species and how safe coexistence protects both farmers and wildlife.',
    summaryHi: 'भारत की 300 से अधिक साँप प्रजातियों का पारिस्थितिक महत्व और सुरक्षित सह-अस्तित्व कैसे सभी की रक्षा करता है।',
    sections: [
      {
        headingEn: 'Most Species Are Non-Venomous',
        headingHi: 'अधिकांश प्रजातियाँ विषहीन हैं',
        bodyEn:
          'India is home to over 300 described snake species, of which only a small fraction are medically significant to humans. The four species responsible for the majority of severe bites across India—Spectacled Cobra, Common Krait, Russell’s Viper, and Saw-scaled Viper—are often referred to as the "Big Four", though regional species like Monocled Cobra and Hump-nosed Pit Viper are also medically important.',
        bodyHi:
          'भारत में साँपों की 300 से अधिक प्रजातियाँ पाई जाती हैं, जिनमें से बहुत कम प्रजातियाँ चिकित्सकीय रूप से खतरनाक हैं। मुख्यतः चार प्रमुख प्रजातियों के साथ कुछ क्षेत्रीय प्रजातियाँ ही गंभीर सर्पदंश के लिए उत्तरदायी होती हैं।',
      },
      {
        headingEn: 'Prevention Beats Confrontation',
        headingHi: 'रोकथाम ही सबसे बड़ा बचाव है',
        bodyEn:
          'Simple environmental hygiene, nocturnal torch use, elevated sleeping practices in rural areas, and calling trained rescuers protect human lives without destroying vital rodent-eating wildlife.',
        bodyHi:
          'आसपास सफाई रखना, रात में टॉर्च का प्रयोग, सुरक्षित बिस्तर और प्रशिक्षित रेस्क्यूअर को बुलाना मानव जीवन और वन्यजीव दोनों की रक्षा करता है।',
      },
    ],
    keyTakeawayEn: 'Understanding species diversity and preventive habits lets communities and snakes coexist safely.',
    keyTakeawayHi: 'प्रजातियों की सही समझ और बचाव की आदतें इंसान और साँप के सुरक्षित सह-अस्तित्व को संभव बनाती हैं।',
    source: 'Zoological Survey of India & Wildlife (Protection) Act, 1972',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    questionEn: 'Why do snakes flick their forked tongue repeatedly?',
    questionHi: 'साँप अपनी दोमुँही जीभ बार-बार बाहर क्यों निकालते हैं?',
    optionsEn: [
      'To sting threats',
      'To collect scent molecules for the Jacobson’s organ',
      'To cool their body temperature',
      'To drink water from the air',
    ],
    optionsHi: [
      'डंक मारने के लिए',
      'जैकबसन अंग के लिए गंध के कण इकट्ठा करने के लिए',
      'शरीर ठंडा रखने के लिए',
      'हवा से पानी पीने के लिए',
    ],
    correctIndex: 1,
    explanationEn:
      'Snakes use their forked tongue to sample chemical cues and transfer them to the Jacobson’s organ to track scent trails.',
    explanationHi:
      'साँप जीभ से हवा और ज़मीन की गंध के कण लेकर जैकबसन अंग तक पहुँचाते हैं जिससे वे रास्ता और शिकार पहचानते हैं।',
  },
  {
    id: 'q2',
    questionEn: 'Which action should NEVER be taken after a suspected snakebite?',
    questionHi: 'संदिग्ध सर्पदंश के बाद इनमें से कौन-सा काम कभी नहीं करना चाहिए?',
    optionsEn: [
      'Keep the person calm and still',
      'Remove tight rings or watches safely',
      'Cut the wound, suck venom, or tie a tight tourniquet',
      'Arrange immediate transport to a hospital',
    ],
    optionsHi: [
      'प्रभावित व्यक्ति को शांत और स्थिर रखना',
      'अंगूठी या घड़ी सुरक्षित रूप से उतारना',
      'घाव काटना, मुँह से ज़हर चूसना या कसकर पट्टी बाँधना',
      'तुरंत अस्पताल पहुँचाने की व्यवस्था करना',
    ],
    correctIndex: 2,
    explanationEn:
      'Cutting, sucking, applying ice, or tying tight tourniquets causes severe tissue damage and delays life-saving hospital care.',
    explanationHi:
      'घाव काटना, ज़हर चूसना, बर्फ लगाना या कसकर टूर्निकेट बाँधना गंभीर नुकसान पहुँचाता है और सही इलाज में देरी करता है।',
  },
  {
    id: 'q3',
    questionEn: 'Which of the following Indian snakes gives birth to live young (viviparous)?',
    questionHi: 'निम्न में से कौन-सा भारतीय साँप अंडे देने के बजाय जीवित बच्चों को जन्म देता है?',
    optionsEn: ['Spectacled Cobra (Naja naja)', 'Russell’s Viper (Daboia russelii)', 'Common Krait (Bungarus caeruleus)', 'Common Indian Rat Snake (Ptyas mucosa)'],
    optionsHi: ['स्पेक्टेकल्ड कोबरा (Naja naja)', 'रसेल वाइपर (Daboia russelii)', 'कॉमन करैत (Bungarus caeruleus)', 'धामन / रैट स्नेक (Ptyas mucosa)'],
    correctIndex: 1,
    explanationEn: 'Russell’s Viper (Daboia russelii) is viviparous and gives birth to live young.',
    explanationHi: 'रसेल वाइपर (Daboia russelii) जीवित बच्चों को जन्म देता है, जबकि नाग, करैत और धामन अंडे देते हैं।',
  },
  {
    id: 'q4',
    questionEn: 'What is the safest immediate response when you spot a snake in your yard?',
    questionHi: 'यदि आपको अपने आँगन में साँप दिखे, तो सबसे सुरक्षित तुरंत कदम क्या है?',
    optionsEn: [
      'Approach closely to identify its scales',
      'Keep a safe distance, move children and pets indoors, and call a verified rescuer',
      'Pour kerosene near it to scare it away',
      'Use a broom to push it into a bucket',
    ],
    optionsHi: [
      'शल्क देखने के लिए पास जाना',
      'सुरक्षित दूरी रखें, बच्चों और पालतू जानवरों को अंदर करें और सत्यापित रेस्क्यूअर को बुलाएँ',
      'भगाने के लिए मिट्टी का तेल डालना',
      'झाड़ू से बाल्टी में धकेलना',
    ],
    correctIndex: 1,
    explanationEn: 'Keeping distance and contacting a trained wildlife rescuer avoids provoking defensive bites.',
    explanationHi: 'दूरी बनाए रखना और प्रशिक्षित रेस्क्यूअर को बुलाना आत्मरक्षा में होने वाले दंश से बचाता है।',
  },
  {
    id: 'q5',
    questionEn: 'Why is the Common Rat Snake (Ptyas mucosa) valuable to Indian farmers?',
    questionHi: 'धामन (Ptyas mucosa) भारतीय किसानों के लिए क्यों उपयोगी है?',
    optionsEn: [
      'It pollinates rice crops',
      'It is non-venomous and consumes large numbers of crop-destroying rodents',
      'It drinks milk left in fields',
      'It frightens away birds only',
    ],
    optionsHi: [
      'यह धान में परागण करता है',
      'यह विषहीन है और फसल बर्बाद करने वाले चूहों को खाता है',
      'यह खेतों में रखा दूध पीता है',
      'यह केवल पक्षियों को भगाता है',
    ],
    correctIndex: 1,
    explanationEn: 'Rat snakes are non-venomous and act as natural rodent control agents across agricultural landscapes.',
    explanationHi: 'धामन एक विषहीन साँप है जो खेतों में चूहों की संख्या को प्राकृतिक रूप से नियंत्रित रखता है।',
  },
  {
    id: 'q6',
    questionEn: 'Can a snake remember a human face to take revenge later?',
    questionHi: 'क्या कोई साँप बदला लेने के लिए किसी इंसान का चेहरा याद रख सकता है?',
    optionsEn: [
      'Yes, snakes have long-term revenge instincts',
      'No, snakes lack the cognitive areas for revenge and rely on immediate survival instincts',
      'Only cobras can do this',
      'Only during the monsoon',
    ],
    optionsHi: [
      'हाँ, साँपों में बदला लेने की प्रवृत्ति होती है',
      'नहीं, साँपों में बदला लेने की क्षमता नहीं होती; वे केवल तुरंत आत्मरक्षा और अस्तित्व के लिए प्रतिक्रिया करते हैं',
      'केवल नाग ऐसा कर सकते हैं',
      'केवल मानसून में ऐसा होता है',
    ],
    correctIndex: 1,
    explanationEn: 'Snake brains are adapted for survival, prey detection, and avoiding danger—never personal grudges or revenge.',
    explanationHi: 'साँप का मस्तिष्क केवल जीवित रहने, शिकार और खतरे से बचने के लिए बना है; बदला लेने की बात पूरी तरह मिथक है।',
  },
];

export const MYTH_BUSTERS: MythBusterItem[] = [
  {
    id: 'myth-milk',
    mythEn: 'Snakes love drinking milk, especially during festivals.',
    mythHi: 'साँप दूध पीते हैं, खासकर त्योहारों पर।',
    verdict: 'False',
    factEn: 'Snakes are obligate carnivores and cannot digest lactose.',
    factHi: 'साँप पूर्णतः मांसाहारी होते हैं और दूध (लैक्टोज़) नहीं पचा सकते।',
    scienceEn:
      'Snakes lack the enzymes to digest mammalian milk. When severely dehydrated captive snakes drink liquid offered to them, it can cause digestive distress and serious illness.',
    scienceHi:
      'साँपों के शरीर में दूध पचाने वाले एंजाइम नहीं होते। यदि प्यासे और कैद किए गए साँप को दूध पिलाया जाए, तो वह उन्हें बीमार कर सकता है।',
    source: 'Zoological Survey of India & Wildlife Trust of India',
  },
  {
    id: 'myth-revenge',
    mythEn: 'If you harm a snake, its mate will remember your face and take revenge.',
    mythHi: 'यदि किसी साँप को मारा जाए, तो उसका साथी चेहरा याद रखकर बदला लेता है।',
    verdict: 'False',
    factEn: 'Snakes do not form lifelong revenge bonds or remember human faces.',
    factHi: 'साँप न तो चेहरे याद रखते हैं और न ही बदला लेते हैं।',
    scienceEn:
      'Snakes lack the cerebral cortex structures required for complex social memory or revenge. Sometimes pheromones released by a distressed or injured snake attract another snake nearby, which led to this misconception.',
    scienceHi:
      'साँपों में बदला लेने या चेहरे पहचानने वाली मानसिक क्षमता नहीं होती। घायल साँप से निकलने वाले रासायनिक संकेत (फेरोमोन) कभी-कभी दूसरे साँप को पास खींच सकते हैं, जिससे यह भ्रम पैदा हुआ।',
    source: 'Whitaker & Captain (2004), Snakes of India',
  },
  {
    id: 'myth-chase',
    mythEn: 'Snakes actively chase humans to attack them.',
    mythHi: 'साँप इंसानों को काटने के लिए उनके पीछे दौड़ते हैं।',
    verdict: 'False',
    factEn: 'Snakes view humans as large predators and try to escape.',
    factHi: 'साँप इंसान को बड़ा खतरा मानते हैं और बचने के लिए भागते हैं।',
    scienceEn:
      'When startled, a snake darts toward the nearest dark shelter or burrow—if a person happens to stand along its escape route, it can look as if the snake is moving toward them.',
    scienceHi:
      'डरने पर साँप नज़दीकी बिल या झाड़ी की तरफ भागता है। यदि कोई व्यक्ति उसी रास्ते में खड़ा हो, तो ऐसा लगता है कि साँप पीछे आ रहा है।',
    source: 'Indian Herpetological Education Guidelines',
  },
  {
    id: 'myth-all-dangerous',
    mythEn: 'Every snake is venomous and dangerous.',
    mythHi: 'हर साँप ज़हरीला और जानलेवा होता है।',
    verdict: 'False',
    factEn: 'The vast majority of Indian snake species are non-venomous.',
    factHi: 'भारत में पाई जाने वाली अधिकांश साँप प्रजातियाँ विषहीन होती हैं।',
    scienceEn:
      'Of more than 300 snake species in India, only a small percentage possess venom medically dangerous to humans. Still, because look-alikes exist (such as Wolf Snakes resembling Kraits), always keep distance and never handle any wild snake.',
    scienceHi:
      'भारत की 300 से अधिक प्रजातियों में बहुत कम ही इंसानों के लिए खतरनाक हैं। फिर भी कई विषहीन साँप विषैले साँपों जैसे दिखते हैं, इसलिए किसी भी जंगली साँप को छूना नहीं चाहिए।',
    source: 'ZSI / WHO South-East Asia Snakebite Prevention',
  },
  {
    id: 'myth-hearing',
    mythEn: 'Snakes dance to the sound of a flute (been).',
    mythHi: 'साँप बीन की धुन सुनकर नाचते हैं।',
    verdict: 'False',
    factEn: 'Snakes cannot hear airborne music like humans; they react to movement and vibrations.',
    factHi: 'साँप हवा में गूँजने वाली धुन नहीं सुन सकते; वे हरकत और कंपन पर प्रतिक्रिया देते हैं।',
    scienceEn:
      'Snakes have no external ear openings or eardrums. In snake-charming displays, a defensive cobra tracks and follows the swaying motion of the flute as a perceived visual threat.',
    scienceHi:
      'साँपों के बाहरी कान या कान के पर्दे नहीं होते। वे बीन की हिलती हुई आकृति को संभावित खतरा मानकर उसके साथ-साथ अपनी नज़र और शरीर घुमाते हैं।',
    source: 'Wildlife (Protection) Act, 1972 Awareness Notes & Herpetology Textbooks',
  },
  {
    id: 'myth-hypnotise',
    mythEn: 'Snakes can hypnotise birds or frogs with their stare.',
    mythHi: 'साँप अपनी आँखों से शिकार को सम्मोहित (हिप्नोटाइज़) कर लेते हैं।',
    verdict: 'False',
    factEn: 'Prey animals freeze due to survival reflex (tonic immobility), not hypnosis.',
    factHi: 'शिकार डर या बचाव की स्वाभाविक प्रतिक्रिया (फ्रीज़ रिफ्लेक्स) के कारण स्थिर हो जाता है, सम्मोहन से नहीं।',
    scienceEn:
      'Many prey species freeze motionless when spotting a predator so movement will not give them away. Snakes also lack eyelids and never blink, giving an illusion of a fixed stare.',
    scienceHi:
      'कई छोटे जीव शिकारी को देखकर बचाव के लिए बिल्कुल स्थिर हो जाते हैं ताकि हरकत न दिखे। साँपों की पलकें न होने से वे लगातार घूरते हुए प्रतीत होते हैं।',
    source: 'Behavioural Ecology Reference Studies',
  },
  {
    id: 'myth-dry-bite',
    mythEn: 'Every bite from a venomous snake always injects a fatal dose of venom.',
    mythHi: 'विषैले साँप के हर दंश में हमेशा घातक मात्रा में विष जाता ही है।',
    verdict: 'False',
    factEn: 'Defensive bites can sometimes be "dry bites", though ALL suspected bites still need urgent hospital care.',
    factHi: 'आत्मरक्षा में कभी-कभी बिना विष छोड़े दंश (ड्राई बाइट) भी हो सकता है, लेकिन हर संदिग्ध दंश में तुरंत अस्पताल जाना ज़रूरी है।',
    scienceEn:
      'Snakes conserve venom for catching prey and can control venom release. Because symptoms can also be delayed (especially in krait bites), never assume a bite was dry—always go immediately to a hospital.',
    scienceHi:
      'साँप शिकार के लिए विष बचाते हैं, इसलिए कभी-कभी बिना विष के भी काट सकते हैं। परंतु करैत जैसे साँपों में लक्षण देर से दिखते हैं, इसलिए बिना देर किए अस्पताल पहुँचना अनिवार्य है।',
    source: 'WHO Guidelines for Management of Snakebites',
  },
];
