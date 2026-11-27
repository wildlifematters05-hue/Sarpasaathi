import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { LanguageCode } from '../types/domain';

type GuideTrack = 'stay_away' | 'bite_response';

interface AnimatedStep {
  id: string;
  badgeEn: string;
  badgeHi: string;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
  tipEn: string;
  tipHi: string;
}

const STAY_AWAY_STEPS: AnimatedStep[] = [
  {
    id: 'freeze_distance',
    badgeEn: 'Rule 1 of 3 · Stay Away',
    badgeHi: 'नियम 1 / 3 · दूर रहें',
    titleEn: 'Stop Immediately & Keep 2+ Metres Distance',
    titleHi: 'तुरंत रुकें और कम से कम 2 मीटर की दूरी रखें',
    descEn:
      'If you spot a snake, freeze calmly for a moment and slowly take a few steps back. Most snakebites happen when people step closer or try to touch the snake.',
    descHi:
      'साँप दिखने पर तुरंत रुक जाएँ और धीरे-धीरे पीछे हटें। अधिकांश सर्पदंश तब होते हैं जब लोग पास जाते हैं या साँप को छूने की कोशिश करते हैं।',
    tipEn: 'Snakes cannot chase people to bite — backing away keeps both of you safe.',
    tipHi: 'साँप पीछा नहीं करते — पीछे हटना आप दोनों को सुरक्षित रखता है।',
  },
  {
    id: 'open_exit',
    badgeEn: 'Rule 2 of 3 · Never Corner',
    badgeHi: 'नियम 2 / 3 · घेरें नहीं',
    titleEn: 'Never Poke, Corner, Kill, or Try to Catch',
    titleHi: 'साँप को घेरें, छेड़ें, मारें या पकड़ने की कोशिश न करें',
    descEn:
      'Do not throw stones, poke with sticks, or crowd around a snake for photos. Leave a clear open path so it can glide away into bushes on its own.',
    descHi:
      'पत्थर न फेंकें, डंडे से न छेड़ें और फ़ोटो के लिए भीड़ न लगाएँ। साँप को झाड़ियों में निकलने का खुला रास्ता दें।',
    tipEn: 'Indoors? Close room doors safely, keep pets away, and call a verified rescuer.',
    tipHi: 'घर के अंदर हो तो दरवाज़ा बंद रखें, पालतू जानवर दूर रखें और रेस्क्यूअर बुलाएँ।',
  },
  {
    id: 'torch_boots',
    badgeEn: 'Rule 3 of 3 · Night Prevention',
    badgeHi: 'नियम 3 / 3 · रात में सावधानी',
    titleEn: 'Use a Bright Torch at Night & Check Shoes',
    titleHi: 'रात में टॉर्च जलाएँ और जूते झाड़कर पहनें',
    descEn:
      'Always carry a bright torch on paths, fields, or outdoor toilets after dusk. Tap and inspect shoes, helmets, and firewood before touching them.',
    descHi:
      'अंधेरे में खेत, रास्ते या आँगन में हमेशा तेज़ टॉर्च लेकर चलें। जूते, हेलमेट और लकड़ियों को पहनने या उठाने से पहले जाँच लें।',
    tipEn: 'Sleep on a raised cot with a tucked mosquito net in rural areas.',
    tipHi: 'ग्रामीण क्षेत्रों में ज़मीन के बजाय चारपाई पर मच्छरदानी लगाकर सोएँ।',
  },
];

const BITE_RESPONSE_STEPS: AnimatedStep[] = [
  {
    id: 'step_away',
    badgeEn: 'Step 1 of 5 · Immediate Safety',
    badgeHi: 'कदम 1 / 5 · तुरंत सुरक्षा',
    titleEn: 'Move Calmly Away From the Snake',
    titleHi: 'साँप से सुरक्षित दूरी पर हट जाएँ',
    descEn:
      'Help the bitten person step safely away out of striking range. Do NOT try to chase, catch, or kill the snake for identification.',
    descHi:
      'प्रभावित व्यक्ति को साँप की पहुँच से तुरंत दूर ले जाएँ। पहचान के लिए साँप को पकड़ने या मारने की कोशिश न करें।',
    tipEn: 'Doctors treat symptoms directly and use polyvalent antivenom when needed.',
    tipHi: 'अस्पताल में लक्षणों के आधार पर तुरंत सही उपचार और एंटी-वेनम दिया जाता है।',
  },
  {
    id: 'keep_calm',
    badgeEn: 'Step 2 of 5 · Slow Spread',
    badgeHi: 'कदम 2 / 5 · ज़हर धीमा करें',
    titleEn: 'Keep the Person Calm, Sitting or Lying Still',
    titleHi: 'व्यक्ति को शांत रखें और हिलने-डुलने न दें',
    descEn:
      'Panic and running speed up heart rate and venom movement. Help them lie comfortably on their side or sit still, reassuring them that hospital care works.',
    descHi:
      'घबराने या दौड़ने से दिल की धड़कन बढ़ती है और ज़हर तेज़ी से फैलता है। व्यक्ति को शांत बैठाएँ या करवट से लिटाएँ और हिम्मत बँधाएँ।',
    tipEn: 'Never let a bite victim walk or run to the vehicle if carrying is possible.',
    tipHi: 'संभव हो तो व्यक्ति को चलने या दौड़ने न दें — सहारा देकर वाहन तक ले जाएँ।',
  },
  {
    id: 'remove_tight',
    badgeEn: 'Step 3 of 5 · Before Swelling',
    badgeHi: 'कदम 3 / 5 · सूजन से पहले',
    titleEn: 'Remove Rings, Watches & Tight Bangles Gently',
    titleHi: 'अंगूठी, घड़ी, चूड़ियाँ और तंग कपड़े हटा दें',
    descEn:
      'Swelling can build rapidly around the bitten limb. Gently slip off rings, watches, anklets, or tight sleeves right away before the skin swells.',
    descHi:
      'काटने वाली जगह के आसपास तेज़ी से सूजन आ सकती है। सूजन बढ़ने से पहले घड़ी, अंगूठी, कंगन या तंग कपड़े आराम से उतार दें।',
    tipEn: 'Do not wash aggressively or scrub the wound.',
    tipHi: 'घाव को ज़ोर से रगड़ें या धोएँ नहीं।',
  },
  {
    id: 'immobilize_splint',
    badgeEn: 'Step 4 of 5 · Immobilise Limb',
    badgeHi: 'कदम 4 / 5 · अंग स्थिर रखें',
    titleEn: 'Splint the Limb Loosely (No Tight Tourniquet)',
    titleHi: 'अंग को हल्की खपच्ची से स्थिर करें (कसकर न बाँधें)',
    descEn:
      'Support the bitten arm or leg against a straight stick or rolled cardboard with a soft, loose wrap so joints stay still — keep circulation flowing freely.',
    descHi:
      'प्रभावित हाथ या पैर को सीधी लकड़ी या गत्ते की खपच्ची से हल्के और आरामदायक कपड़े से बाँधें ताकि जोड़ न हिलें — रक्त प्रवाह बिल्कुल न रोकें।',
    tipEn: 'Keep the bitten limb resting at or slightly below heart level.',
    tipHi: 'प्रभावित अंग को हृदय के स्तर के बराबर या थोड़ा नीचे स्थिर रखें।',
  },
  {
    id: 'rush_hospital',
    badgeEn: 'Step 5 of 5 · Urgent Care',
    badgeHi: 'कदम 5 / 5 · तुरंत अस्पताल',
    titleEn: 'Call 112 / 108 & Rush to Hospital (Avoid Myths)',
    titleHi: '112 / 108 पर कॉल करें और तुरंत अस्पताल ले जाएँ',
    descEn:
      'Transport immediately to the nearest government or anti-venom equipped hospital. Never cut the skin, suck venom, apply ice, or waste time on herbs/mantras.',
    descHi:
      'तुरंत नज़दीकी अस्पताल पहुँचें जहाँ सर्पदंश उपचार उपलब्ध हो। घाव न काटें, मुँह से ज़हर न चूसें, बर्फ न लगाएँ और झाड़-फूँक में समय न गँवाएँ।',
    tipEn: 'Anti-venom is the only scientifically proven cure for venomous snakebite.',
    tipHi: 'केवल अस्पताल का एंटी-वेनम और चिकित्सकीय देखभाल ही ज़हरीले सर्पदंश का प्रमाणित इलाज है।',
  },
];

const CartoonSceneCanvas: React.FC<{
  stepId: string;
  reducedMotion: boolean;
  language: LanguageCode;
}> = ({ stepId, reducedMotion, language }) => {
  const dur = reducedMotion ? 0 : 1;
  const isHi = language === 'hi';

  return (
    <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#252C28]/12 bg-[#F8F4E8]">
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full"
        role="img"
        aria-label={
          isHi
            ? `चरण ${stepId} के लिए एनिमेटेड सुरक्षा चित्रण`
            : `Animated cartoon illustration for ${stepId}`
        }
      >
        <defs>
          <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E4F0E7" />
            <stop offset="100%" stopColor="#F8F4E8" />
          </linearGradient>
          <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14232B" />
            <stop offset="100%" stopColor="#233C36" />
          </linearGradient>
          <radialGradient id="torchBeam" cx="0%" cy="50%" r="100%">
            <stop offset="0%" stopColor="#FFF5B8" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FFF5B8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Background */}
        <rect
          width="640"
          height="400"
          fill={stepId === 'torch_boots' ? 'url(#skyNight)' : 'url(#skyDay)'}
        />

        {/* Soft rolling meadow ground */}
        <path
          d="M0 290 Q180 268 360 288 T640 282 L640 400 L0 400 Z"
          fill={stepId === 'torch_boots' ? '#1A2D24' : '#DCE7D3'}
        />
        <path
          d="M0 322 Q200 308 420 326 T640 318 L640 400 L0 400 Z"
          fill={stepId === 'torch_boots' ? '#13221B' : '#C8D8BE'}
        />

        {/* RULE 1: Freeze & Step Back 2+ Meters */}
        {stepId === 'freeze_distance' && (
          <g>
            {/* Bushes right */}
            <circle cx="560" cy="270" r="46" fill="#7FA67B" />
            <circle cx="605" cy="285" r="38" fill="#5D895B" />

            {/* Dashed 2m safety zone */}
            <motion.path
              d="M255 315 L455 315"
              stroke="#174B35"
              strokeWidth="4"
              strokeDasharray="10 8"
              strokeLinecap="round"
              animate={reducedMotion ? undefined : { opacity: [0.45, 1, 0.45] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <rect x="298" y="286" width="116" height="24" rx="12" fill="#174B35" />
            <text
              x="356"
              y="302"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="12"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              {isHi ? '2m+ सुरक्षित' : '2m+ SAFE'}
            </text>

            {/* Cartoon person stepping calmly back */}
            <motion.g
              animate={
                reducedMotion
                  ? undefined
                  : { x: [18, -22, -22, 18] }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Shadow */}
              <ellipse cx="185" cy="336" rx="34" ry="8" fill="#103426" fillOpacity="0.16" />
              {/* Legs */}
              <path d="M174 265 L162 328" stroke="#2B4257" strokeWidth="14" strokeLinecap="round" />
              <path d="M196 265 L208 328" stroke="#2B4257" strokeWidth="14" strokeLinecap="round" />
              {/* Shoes */}
              <ellipse cx="158" cy="332" rx="13" ry="6" fill="#3B2E26" />
              <ellipse cx="212" cy="332" rx="13" ry="6" fill="#3B2E26" />
              {/* Torso */}
              <rect x="163" y="185" width="44" height="84" rx="16" fill="#2E7D5B" />
              {/* Raised calm hands */}
              <path d="M204 205 L234 190" stroke="#E8B48F" strokeWidth="11" strokeLinecap="round" />
              <path d="M165 205 L146 235" stroke="#E8B48F" strokeWidth="11" strokeLinecap="round" />
              {/* Head */}
              <circle cx="185" cy="155" r="24" fill="#E8B48F" />
              <path d="M161 150 Q185 124 209 148 Q205 130 182 130 Q162 132 161 150 Z" fill="#26211E" />
              {/* Eyes looking right toward snake */}
              <circle cx="195" cy="153" r="3" fill="#1A1A1A" />
              <path d="M188 166 Q195 168 201 165" stroke="#5E3B29" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            </motion.g>

            {/* Cartoon snake coiled calmly on grass */}
            <motion.g
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, -2, 0] }
              }
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <ellipse cx="500" cy="332" rx="44" ry="8" fill="#103426" fillOpacity="0.16" />
              <path
                d="M466 326 C464 306 534 306 536 324 C538 338 468 338 470 322 C472 308 518 308 514 292 C510 278 486 280 480 288"
                stroke="#6C7A3D"
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
              />
              <ellipse cx="478" cy="288" rx="12" ry="8" fill="#5D6B33" />
              <circle cx="474" cy="286" r="2.2" fill="#111" />
              {/* Forked tongue flick */}
              <motion.path
                d="M466 290 L454 292 M454 292 L449 288 M454 292 L449 296"
                stroke="#D94848"
                strokeWidth="2"
                strokeLinecap="round"
                animate={reducedMotion ? undefined : { opacity: [0, 1, 0, 0] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
            </motion.g>
          </g>
        )}

        {/* RULE 2: Never Poke / Leave Open Exit */}
        {stepId === 'open_exit' && (
          <g>
            {/* Bush exit path on right */}
            <circle cx="575" cy="255" r="56" fill="#6F9A6A" />
            <circle cx="540" cy="285" r="40" fill="#578254" />
            <motion.path
              d="M360 302 L485 302"
              stroke="#174B35"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="10 8"
              animate={reducedMotion ? undefined : { strokeDashoffset: [0, -36] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
            />
            <polygon points="484,292 504,302 484,312" fill="#174B35" />

            {/* Snake gliding peacefully into bushes */}
            <motion.g
              animate={reducedMotion ? undefined : { x: [0, 48, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path
                d="M310 330 Q345 312 380 328 T450 326 Q470 324 484 316"
                stroke="#6C7A3D"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
              />
              <ellipse cx="486" cy="316" rx="11" ry="7" fill="#5B6930" />
              <circle cx="489" cy="314" r="2" fill="#111" />
            </motion.g>

            {/* Red prohibition circle over stick/poking hand on left */}
            <g transform="translate(80, 95)">
              <rect x="0" y="0" width="180" height="150" rx="20" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3" />
              {/* Stick icon */}
              <path d="M40 112 L132 45" stroke="#8C5A34" strokeWidth="10" strokeLinecap="round" />
              <circle cx="90" cy="75" r="46" stroke="#DC2626" strokeWidth="8" fill="none" />
              <path d="M58 107 L122 43" stroke="#DC2626" strokeWidth="8" strokeLinecap="round" />
              <text x="90" y="138" textAnchor="middle" fontSize="12" fontWeight="700" fill="#991B1B" fontFamily="sans-serif">
                {isHi ? 'डंडे से न छेड़ें' : 'NO STICKS / CATCHING'}
              </text>
            </g>
          </g>
        )}

        {/* RULE 3: Torch at Night & Check Boots */}
        {stepId === 'torch_boots' && (
          <g>
            {/* Stars / crescent moon */}
            <circle cx="540" cy="74" r="24" fill="#FDE68A" />
            <circle cx="552" cy="68" r="21" fill="#14232B" />
            <circle cx="140" cy="68" r="2.5" fill="#FDE68A" />
            <circle cx="290" cy="52" r="2" fill="#FDE68A" />
            <circle cx="420" cy="84" r="2.5" fill="#FDE68A" />

            {/* Person holding bright sweeping torch */}
            <g>
              <rect x="125" y="180" width="44" height="84" rx="16" fill="#2E7D5B" />
              <circle cx="147" cy="148" r="24" fill="#E8B48F" />
              <path d="M124 143 Q147 118 170 142 Q165 124 146 124 Q126 126 124 143 Z" fill="#1E1B18" />
              <path d="M138 264 L132 325" stroke="#2B4257" strokeWidth="14" strokeLinecap="round" />
              <path d="M158 264 L168 325" stroke="#2B4257" strokeWidth="14" strokeLinecap="round" />
              <path d="M167 205 L210 220" stroke="#E8B48F" strokeWidth="11" strokeLinecap="round" />
              {/* Flashlight */}
              <rect x="206" y="212" width="28" height="13" rx="4" fill="#B69A55" />
              <motion.polygon
                points="234,213 540,145 540,340 234,224"
                fill="url(#torchBeam)"
                animate={reducedMotion ? undefined : { opacity: [0.65, 0.95, 0.65] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
            </g>

            {/* Boot check illustration card on right */}
            <motion.g
              transform="translate(425, 225)"
              animate={reducedMotion ? undefined : { rotate: [0, -8, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <rect x="-15" y="-15" width="150" height="125" rx="18" fill="#FFFFFF" fillOpacity="0.95" />
              {/* Hiking Boot upside down tap */}
              <path
                d="M35 28 L72 28 L72 68 L98 76 L98 90 L30 90 L35 28 Z"
                fill="#7C4F2B"
                stroke="#3B2313"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <text x="60" y="106" textAnchor="middle" fontSize="11" fontWeight="700" fill="#103426" fontFamily="sans-serif">
                {isHi ? 'जूते पहले झाड़ें' : 'SHAKE BOOTS FIRST'}
              </text>
            </motion.g>
          </g>
        )}

        {/* BITE STEP 1: Move Calmly Away */}
        {stepId === 'step_away' && (
          <g>
            {/* Snake receding left */}
            <motion.g
              animate={reducedMotion ? undefined : { x: [0, -28, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <path
                d="M70 330 Q105 314 140 328 T205 322"
                stroke="#6C7A3D"
                strokeWidth="14"
                strokeLinecap="round"
                fill="none"
              />
              <ellipse cx="66" cy="330" rx="11" ry="7" fill="#5B6930" />
            </motion.g>

            {/* Person stepping calmly to safe bench/ground right */}
            <motion.g
              animate={reducedMotion ? undefined : { x: [-20, 26, 26] }}
              transition={{ duration: 2.8, repeat: Infinity }}
            >
              <ellipse cx="420" cy="336" rx="34" ry="8" fill="#103426" fillOpacity="0.16" />
              <path d="M408 265 L398 326" stroke="#2B4257" strokeWidth="14" strokeLinecap="round" />
              <path d="M432 265 L442 326" stroke="#2B4257" strokeWidth="14" strokeLinecap="round" />
              <rect x="398" y="185" width="44" height="84" rx="16" fill="#2E7D5B" />
              <circle cx="420" cy="155" r="24" fill="#E8B48F" />
              <path d="M396 150 Q420 124 444 148 Q440 130 417 130 Q397 132 396 150 Z" fill="#26211E" />
            </motion.g>

            {/* Clear Safe Direction Arrow */}
            <rect x="232" y="110" width="180" height="36" rx="18" fill="#174B35" />
            <text x="322" y="133" textAnchor="middle" fill="#FFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              {isHi ? 'सुरक्षित दूर हटें →' : 'STEP AWAY SAFELY →'}
            </text>
          </g>
        )}

        {/* BITE STEP 2: Stay Calm & Still */}
        {stepId === 'keep_calm' && (
          <g>
            {/* Resting mat */}
            <rect x="130" y="302" width="380" height="24" rx="12" fill="#B69A55" fillOpacity="0.45" />
            {/* Person sitting calmly / reclining still */}
            <ellipse cx="320" cy="330" rx="150" ry="10" fill="#103426" fillOpacity="0.12" />
            {/* Legs stretched still */}
            <path d="M295 292 L425 292" stroke="#2B4257" strokeWidth="22" strokeLinecap="round" />
            <path d="M295 304 L420 304" stroke="#23374A" strokeWidth="18" strokeLinecap="round" />
            {/* Torso leaning calmly */}
            <rect x="230" y="218" width="76" height="82" rx="22" fill="#2E7D5B" transform="rotate(-12 268 260)" />
            {/* Head */}
            <circle cx="245" cy="192" r="25" fill="#E8B48F" />
            <path d="M221 186 Q245 162 269 184 Q264 166 244 166 Q223 168 221 186 Z" fill="#26211E" />
            {/* Gentle breathing aura */}
            <motion.circle
              cx="265"
              cy="245"
              r="74"
              stroke="#174B35"
              strokeWidth="3"
              strokeDasharray="6 6"
              fill="none"
              animate={reducedMotion ? undefined : { scale: [0.95, 1.08, 0.95], opacity: [0.35, 0.8, 0.35] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            {/* Calm heart rate card */}
            <g transform="translate(410, 82)">
              <rect x="0" y="0" width="165" height="92" rx="18" fill="#FFFFFF" stroke="#174B35" strokeWidth="2" />
              <motion.path
                d="M22 48 H48 L60 28 L74 68 L86 42 L96 48 H142"
                stroke="#174B35"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                animate={reducedMotion ? undefined : { pathLength: [0.3, 1, 0.3] }}
                transition={{ duration: 2.4 * dur, repeat: Infinity }}
              />
              <text x="82" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#174B35" fontFamily="sans-serif">
                {isHi ? 'शांत व स्थिर रहें' : 'STAY STILL & CALM'}
              </text>
            </g>
          </g>
        )}

        {/* BITE STEP 3: Remove Rings & Watches */}
        {stepId === 'remove_tight' && (
          <g>
            {/* Large Cartoon Forearm & Hand */}
            <rect x="90" y="210" width="290" height="72" rx="34" fill="#E8B48F" stroke="#C58B65" strokeWidth="3" />
            {/* Fingers */}
            <rect x="350" y="205" width="95" height="22" rx="11" fill="#E8B48F" stroke="#C58B65" strokeWidth="2.5" />
            <rect x="358" y="229" width="108" height="22" rx="11" fill="#E8B48F" stroke="#C58B65" strokeWidth="2.5" />
            <rect x="354" y="253" width="98" height="20" rx="10" fill="#E8B48F" stroke="#C58B65" strokeWidth="2.5" />
            <rect x="325" y="182" width="60" height="22" rx="11" fill="#E8B48F" stroke="#C58B65" strokeWidth="2.5" transform="rotate(-18 335 192)" />

            {/* Two tiny puncture dots safely marked */}
            <circle cx="290" cy="242" r="4" fill="#B91C1C" />
            <circle cx="304" cy="242" r="4" fill="#B91C1C" />

            {/* Watch sliding off upward */}
            <motion.g
              animate={reducedMotion ? undefined : { y: [0, -76, -76, 0], opacity: [1, 1, 0.35, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <rect x="208" y="198" width="22" height="96" rx="6" fill="#2B343D" />
              <circle cx="219" cy="246" r="18" fill="#F8FAFC" stroke="#B69A55" strokeWidth="4" />
              <path d="M219 237 V247 H227" stroke="#103426" strokeWidth="2.5" strokeLinecap="round" />
            </motion.g>

            {/* Ring sliding off finger to the right */}
            <motion.g
              animate={reducedMotion ? undefined : { x: [0, 74, 74, 0], opacity: [1, 1, 0.35, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <ellipse cx="406" cy="240" rx="7" ry="15" stroke="#D97706" strokeWidth="5" fill="none" />
            </motion.g>

            <rect x="170" y="64" width="300" height="38" rx="19" fill="#174B35" />
            <text x="320" y="88" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              {isHi ? 'अंगूठी व घड़ी तुरंत उतारें' : 'REMOVE RINGS & WATCH EARLY'}
            </text>
          </g>
        )}

        {/* BITE STEP 4: Immobilise Limb With Splint */}
        {stepId === 'immobilize_splint' && (
          <g>
            {/* Resting padded cushion */}
            <rect x="130" y="294" width="380" height="26" rx="13" fill="#DCE7DA" stroke="#174B35" strokeWidth="2" />
            {/* Straight Wooden Splint Board */}
            <rect x="155" y="268" width="320" height="22" rx="6" fill="#B5814C" stroke="#7A522B" strokeWidth="2.5" />
            {/* Immobilised Limb resting straight on splint */}
            <rect x="175" y="218" width="270" height="50" rx="24" fill="#E8B48F" stroke="#C58B65" strokeWidth="2.5" />
            {/* Soft Loose Bandage Wraps animating gently */}
            <motion.g
              animate={reducedMotion ? undefined : { opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <rect x="210" y="214" width="32" height="78" rx="6" fill="#FFFFFF" stroke="#174B35" strokeWidth="2.5" />
              <rect x="285" y="214" width="32" height="78" rx="6" fill="#FFFFFF" stroke="#174B35" strokeWidth="2.5" />
              <rect x="360" y="214" width="32" height="78" rx="6" fill="#FFFFFF" stroke="#174B35" strokeWidth="2.5" />
            </motion.g>
            {/* Check badge */}
            <rect x="160" y="84" width="320" height="40" rx="20" fill="#174B35" />
            <text x="320" y="109" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
              {isHi ? 'हल्की खपच्ची · कसी पट्टी नहीं' : 'LOOSE SPLINT · NO TOURNIQUET'}
            </text>
          </g>
        )}

        {/* BITE STEP 5: Rush to Hospital & Avoid Myths */}
        {stepId === 'rush_hospital' && (
          <g>
            {/* Hospital building on right */}
            <g transform="translate(445, 118)">
              <rect x="0" y="0" width="145" height="175" rx="14" fill="#FFFFFF" stroke="#174B35" strokeWidth="3" />
              <rect x="58" y="22" width="30" height="30" rx="6" fill="#DC2626" />
              <rect x="70" y="27" width="6" height="20" fill="#FFFFFF" />
              <rect x="63" y="34" width="20" height="6" fill="#FFFFFF" />
              <rect x="24" y="72" width="36" height="28" rx="4" fill="#DCE7DA" />
              <rect x="84" y="72" width="36" height="28" rx="4" fill="#DCE7DA" />
              <rect x="52" y="122" width="42" height="53" rx="6" fill="#174B35" />
            </g>

            {/* Animated Ambulance driving right toward hospital */}
            <motion.g
              animate={reducedMotion ? undefined : { x: [-30, 32, -30] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="85" y="212" width="175" height="84" rx="14" fill="#FFFFFF" stroke="#991B1B" strokeWidth="3" />
              <path d="M225 224 L268 224 L286 254 L286 296 L225 296 Z" fill="#FFFFFF" stroke="#991B1B" strokeWidth="3" />
              <rect x="234" y="234" width="32" height="24" rx="4" fill="#BAE6FD" />
              {/* Siren Light flashing */}
              <motion.rect
                x="196"
                y="198"
                width="20"
                height="14"
                rx="6"
                fill="#EF4444"
                animate={reducedMotion ? undefined : { opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 0.7, repeat: Infinity }}
              />
              {/* Red cross */}
              <rect x="138" y="232" width="12" height="38" rx="3" fill="#DC2626" />
              <rect x="125" y="245" width="38" height="12" rx="3" fill="#DC2626" />
              {/* Wheels */}
              <circle cx="132" cy="298" r="18" fill="#1F2937" />
              <circle cx="132" cy="298" r="8" fill="#E5E7EB" />
              <circle cx="246" cy="298" r="18" fill="#1F2937" />
              <circle cx="246" cy="298" r="8" fill="#E5E7EB" />
            </motion.g>

            {/* Bottom prohibition bar */}
            <rect x="42" y="54" width="370" height="38" rx="19" fill="#991B1B" />
            <text x="227" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700" fontFamily="sans-serif">
              {isHi ? 'न काटें · न चूसें · न बर्फ · न जड़ी-बूटी' : 'NO CUTTING · NO SUCKING · NO ICE · NO HERBS'}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const EmergencyAnimatedGuide: React.FC<{
  language: LanguageCode;
}> = ({ language }) => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [track, setTrack] = useState<GuideTrack>('stay_away');
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const steps = track === 'stay_away' ? STAY_AWAY_STEPS : BITE_RESPONSE_STEPS;
  const activeStep = steps[stepIdx] ?? steps[0];

  useEffect(() => {
    setStepIdx(0);
  }, [track]);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % steps.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlaying, prefersReducedMotion, steps.length]);

  return (
    <section
      aria-label={
        language === 'hi'
          ? 'एनिमेटेड कदम-दर-कदम साँप सुरक्षा और सर्पदंश प्रतिक्रिया मार्गदर्शिका'
          : 'Animated step-by-step snake safety and bite response guide'
      }
      className="rounded-3xl bg-white border border-[#252C28]/10 p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#B69A55]">
            {language === 'hi'
              ? 'एनिमेटेड दृश्य मार्गदर्शिका · ऑफ़लाइन उपलब्ध'
              : 'Animated Visual Storyboard · Works Offline'}
          </p>
          <h2 className="font-editorial text-2xl font-semibold text-[#103426]">
            {language === 'hi'
              ? 'कदम-दर-कदम दृश्य सहायता: दूर कैसे रहें और काटने पर क्या करें'
              : 'Step-by-Step Visual Guide: Stay Safe & Respond Fast'}
          </h2>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex items-center gap-1 rounded-xl bg-[#F6F3E9] p-1 border border-[#252C28]/10 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setTrack('stay_away')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              track === 'stay_away'
                ? 'bg-[#174B35] text-white'
                : 'text-[#103426]/80 hover:text-[#103426]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{language === 'hi' ? 'साँप से दूर कैसे रहें' : 'How to Stay Away'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTrack('bite_response')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              track === 'bite_response'
                ? 'bg-red-800 text-white'
                : 'text-[#103426]/80 hover:text-[#103426]'
            }`}
          >
            <Siren className="h-3.5 w-3.5" />
            <span>{language === 'hi' ? 'साँप काट ले तो क्या करें' : 'If a Snake Bites You'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        {/* Animated Cartoon Frame */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={prefersReducedMotion ? false : { opacity: 0.2, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0.2, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              <CartoonSceneCanvas
                stepId={activeStep.id}
                reducedMotion={prefersReducedMotion}
                language={language}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Synchronized Explanation & Playback Controls */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <p
              className={`text-xs font-semibold ${
                track === 'stay_away' ? 'text-[#174B35]' : 'text-red-800'
              }`}
            >
              {language === 'hi' ? activeStep.badgeHi : activeStep.badgeEn}
            </p>
            <h3 className="font-editorial text-2xl font-semibold text-[#103426] leading-snug">
              {language === 'hi' ? activeStep.titleHi : activeStep.titleEn}
            </h3>
            <p className="text-sm text-[#252C28]/85 leading-relaxed">
              {language === 'hi' ? activeStep.descHi : activeStep.descEn}
            </p>
            <div className="rounded-xl bg-[#DCE7DA]/55 p-3.5 text-xs text-[#103426] leading-relaxed">
              <strong>{language === 'hi' ? 'मुख्य बात: ' : 'Key Reminder: '}</strong>
              {language === 'hi' ? activeStep.tipHi : activeStep.tipEn}
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#252C28]/10">
            {/* Step Dots */}
            <div className="flex flex-wrap items-center gap-1.5">
              {steps.map((st, idx) => {
                const active = idx === stepIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setStepIdx(idx);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? track === 'stay_away'
                          ? 'bg-[#174B35] text-white'
                          : 'bg-red-800 text-white'
                        : 'bg-[#F6F3E9] text-[#252C28]/75 hover:bg-[#DCE7DA]/60'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Playback & Prev/Next */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#252C28]/15 bg-[#F6F3E9]/70 px-3 py-2 text-xs font-semibold text-[#103426] hover:bg-[#F6F3E9] cursor-pointer whitespace-nowrap"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>
                  {isPlaying
                    ? language === 'hi'
                      ? 'रोकें'
                      : 'Pause'
                    : language === 'hi'
                    ? 'चलाएँ'
                    : 'Auto-Play'}
                </span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((prev) => (prev - 1 + steps.length) % steps.length);
                  }}
                  aria-label={language === 'hi' ? 'पिछला कदम' : 'Previous step'}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#252C28]/15 bg-white px-3 py-2 text-xs font-semibold text-[#103426] hover:bg-[#F6F3E9] cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>{language === 'hi' ? 'पिछला' : 'Prev'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStepIdx((prev) => (prev + 1) % steps.length);
                  }}
                  aria-label={language === 'hi' ? 'अगला कदम' : 'Next step'}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#174B35] px-3 py-2 text-xs font-semibold text-white hover:bg-[#103426] cursor-pointer"
                >
                  <span>{language === 'hi' ? 'अगला' : 'Next'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
