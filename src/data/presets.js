/**
 * Predefined style categories and prompt tokens for Prompt Mixer.
 * Display labels and hints support `{ en, tr }` localization via `L(val, lang)`.
 */
export const QUICK_SUBJECTS = [
  "Edit the portrait subject in <image 1>",
  "Transform the cyberpunk samurai standing in the rain-slicked alley",
  "Change the cabin overlooking the misty fjord",
  "Modify the astronaut in the foreground while keeping the helmet visor reflections",
  "Restyle the forest scene with crystal waterfalls"
];

export const PRESET_SECTIONS = [
  {
    id: "subject-character",
    title: { en: "Subject Type & Character", tr: "Özne & Karakter" },
    subtitle: {
      en: "Quickly define the central subject structure and character expression",
      tr: "Sahnenin merkezindeki özne yapısını ve karakter ifadesini hızla tanımlayın"
    },
    groups: [
      {
        id: "subject-focus",
        label: { en: "Subject Focus", tr: "Özne Odağı" },
        mode: "single",
        options: [
          { id: "solo-portrait", label: "Solo Portrait", hint: { en: "Single person portrait focus", tr: "Tek kişi odaklı portre" }, prompt: "single subject solo portrait focus" },
          { id: "dynamic-duo", label: "Dynamic Duo / Two Subjects", hint: { en: "Two characters interacting or in dialogue", tr: "İki karakter arası etkileşim veya diyalog" }, prompt: "two subjects interacting in a dynamic duo" },
          { id: "crowd-battle", label: "Crowd / Epic Battle", hint: { en: "Crowded army, street, or group scene", tr: "Kalabalık ordu, sokak veya grup sahnesi" }, prompt: "crowded group or epic battle scene" },
          { id: "prop-focus", label: "Inanimate Object / Prop Focus", hint: { en: "Product shot focused on weapon, potion, vehicle, or item", tr: "Silah, iksir şişesi, araç veya eşya odaklı ürün çekimi" }, prompt: "focused product or inanimate object centerpiece" },
          { id: "arch-env", label: "Architecture / Environment", hint: { en: "Uninhabited building, interior, or environment focus", tr: "İnsansız mekan, bina veya çevre odaklı" }, prompt: "uninhabited architectural and environmental scene" }
        ]
      },
      {
        id: "character-archetype-type",
        label: { en: "Character Archetypes", tr: "Karakter Arketipleri" },
        mode: "multi",
        options: [
          { id: "arch-veteran", label: "Battle-Scarred Veteran", hint: { en: "Deep scars, wrinkles, stubble, weathered combat experience", tr: "Derin yara izleri, kırışıklar, kirli sakal, yıpranmış savaş tecrübesi" }, prompt: "battle-scarred, facial scar, weathered rugged skin, war veteran" },
          { id: "arch-cyber", label: "Cyber / Augmented Subject", hint: { en: "Cybernetic facial seams, metallic eye prosthetic, neural ports", tr: "Yüzde sibernetik hatlar, metalik göz protezi veya nöral portlar" }, prompt: "cybernetic facial implants, glowing ocular prosthetic, neural wire seams" },
          { id: "arch-noble", label: "Noble / Aristocratic", hint: { en: "Immaculate hair, raised chin, aristocratic poise", tr: "Kusursuz taranmış saçlar, dik çene, asil duruş" }, prompt: "regal noble bearing, aristocratic features, composed high-class poise" },
          { id: "arch-nomad", label: "Weary Wanderer / Nomad", hint: { en: "Sun-tanned dusty skin, windswept hair, nomad vibe", tr: "Güneş yanığı ten, tozlu yüz, dağınık saçlar, göçebe havası" }, prompt: "dusty face, sun-weathered nomad, windblown hair, travel-worn weary traveler" }
        ]
      },
      {
        id: "character-archetype",
        label: { en: "Character Expressions", tr: "Karakter İfadeleri" },
        mode: "multi",
        options: [
          { id: "stoic-hardened", label: "Stoic / Battle-Hardened", hint: { en: "Serious, scarred, weathered warrior gaze", tr: "Ciddi, yara izli, yıpranmış savaşçı bakışı" }, prompt: "stoic, battle-hardened weathered expression with scars" },
          { id: "whimsical-playful", label: "Whimsical / Playful", hint: { en: "Joyful, smiling, energetic expression", tr: "Neşeli, gülümseyen, enerjik ifade" }, prompt: "whimsical, joyful, smiling energetic expression" },
          { id: "villainous-smirking", label: "Villainous / Smirking", hint: { en: "Cynical, dark, sinister facial expression", tr: "Alaycı, karanlık ve tekinsiz mimik" }, prompt: "villainous, dark, cynical smirking expression" },
          { id: "expr-melancholic", label: "Melancholic / Tearful", hint: { en: "Glistening tears, reddened eyes, damp cheeks", tr: "Gözlerde yaşlar, kızarmış göz pınarları ve nemli yanaklar" }, prompt: "glistening tears running down cheeks, red puffy eyes, crying, heartbroken expression, vulnerable emotional gaze" },
          { id: "expr-subtle-grief", label: "Subtle Grief / Somber", hint: { en: "Quiet internal sorrow, tired downward gaze", tr: "İçine atan derin durgunluk; aşağı bakan yorgun gözler" }, prompt: "somber melancholic stare, looking down, suppressed sadness, heavy emotional sorrow, despondent look" },
          { id: "expr-terrified", label: "Terrified / Panic", hint: { en: "Dilated pupils, parted lips, pale skin, cold sweat", tr: "Büyümüş gözbebekleri, aralık ağız, solgun ten ve soğuk ter" }, prompt: "terrified, wide dilated eyes, panicked facial expression, breathless fear, pale skin, horror-stricken" },
          { id: "expr-despair", label: "Despair / Defeated", hint: { en: "Exhausted, defeated, hopeless expression", tr: "Mücadeleyi kaybetmiş, enerjisi tükenmiş çaresiz yüz" }, prompt: "utter despair, defeated posture, hopeless gaze, exhaustion, emotionally drained, grim sorrow" },
          { id: "expr-furious", label: "Furious / Roaring", hint: { en: "Furrowed brows, tense jaw, roaring battle cry", tr: "Çatık kaşlar, gerilmiş çene kasları, açık ağızla kükreme" }, prompt: "furious roar, intense rage, clenched teeth, screaming battle cry, furrowed brows, vein tension" },
          { id: "expr-fierce", label: "Fierce / Battle Focus", hint: { en: "Fearless, locked-in, squinting hunter focus", tr: "Korkusuz, hedefe kilitlenmiş, gözlerini kısmış savaşçı bakışı" }, prompt: "fierce determined glare, locked gaze, intense combat focus, unwavering resolution, steely squint" },
          { id: "expr-menacing", label: "Menacing / Smirking", hint: { en: "One-sided sinister smirk, overconfident glare", tr: "Dudağın tek kenarı kıvrılmış, tekinsiz, özgüvenli gülüş" }, prompt: "wicked smirk, subtle evil grin, menacing sinister look, mocking confident smile, narrow cunning eyes" },
          { id: "expr-shocked", label: "Shocked / Disbelief", hint: { en: "Frozen face, raised eyebrows, sudden shock", tr: "Donup kalmış yüz, kalkmış kaşlar, ani şok anı" }, prompt: "shocked disbelief, gasping for air, raised eyebrows, stunned wide-eyed expression, freezing in shock" },
          { id: "expr-awe", label: "Awe / Wonder", hint: { en: "Mesmerized wonder at grand magic or architecture", tr: "Devasa bir büyü veya mimari karşısında büyülenmiş ifade" }, prompt: "mesmerized, looking up in awe and wonder, glowing eyes, breathless astonishment, captivated expression" },
          { id: "expr-stoic-unflinching", label: "Stoic / Unflinching", hint: { en: "Emotionless poker face, seasoned veteran calm", tr: "Hiçbir duyguyu dışarı vurmayan tecrübeli taş yüz" }, prompt: "stoic emotionless face, poker face, unflinching deadpan stare, hardened veteran calmness" },
          { id: "expr-suspicious", label: "Suspicious / Skeptical", hint: { en: "Raised eyebrow, sideways distrustful glance", tr: "Tek kaş kalkık, hafif yana bakan güvensiz bakış" }, prompt: "skeptical squint, suspicious sideways glance, raised single eyebrow, guarded distrustful expression" },
          { id: "expr-serene-smile", label: "Gentle / Serene Smile", hint: { en: "Crinkled eyes, tranquil soft warm smile", tr: "Göz kenarları kırışmış, dingin, yumuşak ve içten tebessüm" }, prompt: "serene gentle smile, peaceful relaxed expression, soft warm gaze, tranquil happiness, crinkled eyes" },
          { id: "expr-exhausted-relief", label: "Exhausted Relief", hint: { en: "Tired, bruised, grateful survivor smile", tr: "Badireden sağ çıkmış, yorgun ama hayatta kaldığına şükreden gülüş" }, prompt: "relieved tired smile, wiping sweat, catching breath after battle, bruised but relieved expression" },
          { id: "expr-manic-joy", label: "Manic / Crazed Joy", hint: { en: "Uncontrolled, exaggerated manic laughter", tr: "Kontrolsüz, abartılı ve çılgın kahkaha" }, prompt: "manic crazed laughter, wild unhinged grin, wide manic eyes, chaotic frenzy expression" }
        ]
      }
    ]
  },
  {
    id: "framing-angle",
    title: { en: "Framing & Angle", tr: "Kadraj & Kamera Açısı" },
    subtitle: {
      en: "Camera framing, direction, degree, and angle selections",
      tr: "Kadraj ve kamera açısı seçimleri"
    },
    groups: [
      {
        id: "framing",
        label: { en: "Framing", tr: "Kadraj" },
        mode: "single",
        options: [
          { id: "extreme-closeup", label: "Extreme Close-Up", hint: { en: "Tight focus on eyes or fine details", tr: "Göz/detay odaklı çok yakın" }, prompt: "extreme close-up shot" },
          { id: "closeup", label: "Close-Up", hint: { en: "Face or object focused", tr: "Yüz veya nesne odaklı" }, prompt: "close-up shot" },
          { id: "medium-shot", label: "Medium Shot", hint: { en: "Waist-up framing", tr: "Bel üstü kadraj" }, prompt: "medium shot" },
          { id: "cowboy-shot", label: "Cowboy Shot", hint: { en: "Mid-thigh up cinematic framing", tr: "Diz üstü sinematik kadraj" }, prompt: "cowboy shot" },
          { id: "full-body", label: "Full Body Shot", hint: { en: "Full head-to-toe view", tr: "Tam vücut görünümü" }, prompt: "full-body shot" },
          { id: "wide-shot", label: "Wide Shot", hint: { en: "Wide environmental framing", tr: "Geniş çevre kadrajı" }, prompt: "wide-angle establishing shot" },
          { id: "panoramic", label: "Extreme Wide", hint: { en: "Epic landscape scale", tr: "Epik manzara ölçeği" }, prompt: "extreme wide panoramic shot" }
        ]
      },
      {
        id: "viewpoint",
        label: { en: "Camera Direction", tr: "Bakış Yönü" },
        mode: "single",
        options: [
          { id: "front-view", label: { en: "Front View", tr: "Ön Görünüm" }, hint: { en: "Direct front-facing view", tr: "Ön açıdan doğrudan görünüm" }, prompt: "front view" },
          { id: "side-view", label: { en: "Side View", tr: "Yan Profil" }, hint: { en: "Side profile view", tr: "Yan profilden görünüm" }, prompt: "side profile view" },
          { id: "back-view", label: { en: "Back View", tr: "Arka Görünüm" }, hint: { en: "Rear back-facing view", tr: "Arka açıdan görünüm" }, prompt: "back rear view" },
          { id: "top-view", label: { en: "Top-Down View", tr: "Üstten Görünüm" }, hint: { en: "Overhead top-down view", tr: "Tam üstten görünüm" }, prompt: "top-down overhead view" }
        ]
      },
      {
        id: "angle-degree",
        label: { en: "Angle Degree", tr: "Açı Derecesi" },
        mode: "single",
        options: [
          { id: "deg-0", label: "0°", hint: { en: "0-degree flat level", tr: "0 derece düz seviye" }, prompt: "0-degree level angle" },
          { id: "deg-30", label: "30°", hint: { en: "30-degree slight tilt", tr: "30 derece hafif açı" }, prompt: "30-degree angle" },
          { id: "deg-45", label: "45°", hint: { en: "45-degree three-quarter angle", tr: "45 derece üç çeyrek açı" }, prompt: "45-degree three-quarter angle" },
          { id: "deg-60", label: "60°", hint: { en: "60-degree steep angle", tr: "60 derece dik açı" }, prompt: "60-degree steep angle" }
        ]
      },
      {
        id: "angle",
        label: { en: "Camera Angle Style", tr: "Kamera Açısı Stili" },
        mode: "single",
        options: [
          { id: "eye-level", label: "Eye-Level", hint: { en: "Natural eye-level perspective", tr: "Doğal göz hizası" }, prompt: "eye-level camera angle" },
          { id: "low-angle", label: "Low Angle", hint: { en: "Looking up, heroic scale", tr: "Alttan yukarı, görkemli" }, prompt: "dramatic low-angle view" },
          { id: "high-angle", label: "High Angle", hint: { en: "Looking down from above", tr: "Üstten aşağı bakış" }, prompt: "high-angle view" },
          { id: "birds-eye", label: "Bird's-Eye View", hint: { en: "Aerial overhead shot", tr: "Kuşbakışı / Tepe çekimi" }, prompt: "bird's-eye top-down view" },
          { id: "worms-eye", label: "Worm's-Eye View", hint: { en: "Ground looking straight up", tr: "Zeminden gökyüzüne" }, prompt: "worm's-eye view" },
          { id: "dutch-angle", label: "Dutch Angle", hint: { en: "Tilted dynamic horizon", tr: "Eğik dinamik ufuk" }, prompt: "tilted dutch angle" },
          { id: "over-shoulder", label: "Over-the-Shoulder", hint: { en: "Over-the-shoulder framing", tr: "Omuz üstü perspektif" }, prompt: "over-the-shoulder perspective" },
          { id: "pov", label: "First-Person POV", hint: { en: "First-person point of view", tr: "Birinci şahıs gözünden" }, prompt: "first-person POV" }
        ]
      }
    ]
  },
  {
    id: "object-removal",
    title: { en: "Object Removal", tr: "Obje Kaldırma" },
    subtitle: {
      en: "Elements to remove from the image (combinable multi-select)",
      tr: "Görüntüden kaldırılacak öğeler (birden fazla seçip kombine edebilirsiniz)"
    },
    groups: [
      {
        id: "remove-items",
        label: { en: "Remove Elements", tr: "Kaldırılacak Öğeler" },
        mode: "multi",
        isRemoval: true,
        options: [
          { id: "remove-handheld", label: { en: "Handheld Objects", tr: "Elde Tutulan Objeler" }, hint: { en: "Remove all objects held in hands", tr: "Elde tutulan tüm nesneleri kaldır" }, prompt: "any objects held in the hands" },
          { id: "remove-animal", label: { en: "Animals", tr: "Hayvanlar" }, hint: { en: "Remove animals in the scene", tr: "Sahnedeki hayvanları kaldır" }, prompt: "all animals" },
          { id: "remove-child", label: { en: "Child / Children", tr: "Çocuklar" }, hint: { en: "Remove children in the frame", tr: "Sahnedeki çocukları kaldır" }, prompt: "children in the frame" },
          { id: "remove-foreground", label: { en: "Camera Obstructions", tr: "Kamera Önü Engelleri" }, hint: { en: "Remove things between subject and camera", tr: "Obje ile kamera arasında duran şeyler" }, prompt: "foreground objects or obstructions between the subject and the camera" },
          { id: "remove-background", label: { en: "Background", tr: "Arka Plan" }, hint: { en: "Remove the entire background", tr: "Arka planı tamamen kaldır" }, prompt: "the entire background" },
          { id: "remove-bystanders", label: { en: "Bystanders", tr: "Diğer Kişiler" }, hint: { en: "Remove crowd and background people", tr: "Çevredeki kalabalık / kişiler" }, prompt: "bystanders and background people" },
          { id: "remove-texts", label: { en: "Texts on Image", tr: "Görseldeki Yazılar" }, hint: { en: "Remove overlaid text and captions", tr: "İmaj üzerindeki yazılar ve metinler" }, prompt: "all overlaid text, captions, and typography on the image" },
          { id: "remove-watermarks", label: { en: "Watermarks", tr: "Filigran / Watermark" }, hint: { en: "Remove watermarks, logos, and stamps", tr: "Watermark, filigran ve damgalar" }, prompt: "all watermarks, logos, and stamps" }
        ]
      }
    ]
  },
  {
    id: "themes-eras",
    title: { en: "Themes & Eras", tr: "Temalar & Dönemler" },
    subtitle: {
      en: "Historical eras, worlds, and visual theme selections",
      tr: "Dönem, konsept ve görsel tema seçimleri"
    },
    groups: [
      {
        id: "theme",
        label: { en: "Theme & Era", tr: "Tema & Dönem" },
        mode: "multi",
        options: [
          { id: "theme-60s", label: "1960s Retro / Mod", hint: { en: "1960s vintage mod aesthetic", tr: "60'lar vintage ve mod estetiği" }, prompt: "1960s retro mod" },
          { id: "theme-80s", label: "1980s Synthwave", hint: { en: "80s neon retrofuturism", tr: "80'ler neon retrofütürizm" }, prompt: "1980s synthwave retrofuturistic" },
          { id: "theme-90s", label: "1990s Vintage / Y2K", hint: { en: "90s analog & early digital", tr: "90'lar analog & erken dijital" }, prompt: "1990s vintage analog" },
          { id: "theme-cyberpunk", label: "Cyberpunk", hint: { en: "Dystopian high-tech neon", tr: "Distopik yüksek teknoloji" }, prompt: "futuristic cyberpunk" },
          { id: "theme-steampunk", label: "Steampunk", hint: { en: "Victorian steam & brass gears", tr: "Viktorya dönemi buhar & dişli" }, prompt: "Victorian steampunk" },
          { id: "theme-solarpunk", label: "Solarpunk", hint: { en: "Nature-harmonious eco-futurism", tr: "Doğa ile uyumlu eko-fütüristik" }, prompt: "utopian solarpunk eco-futuristic" },
          { id: "theme-scifi", label: "Sci-Fi / Space Opera", hint: { en: "Clean space-age sci-fi", tr: "Temiz uzay çağı bilim kurgu" }, prompt: "sleek sci-fi space opera" },
          { id: "theme-dark-fantasy", label: "Gothic / Dark Fantasy", hint: { en: "Gothic and dark fantasy mood", tr: "Gotik ve karanlık fantezi" }, prompt: "gothic dark fantasy" },
          { id: "theme-noir", label: "1940s Film Noir", hint: { en: "Classic detective noir", tr: "Klasik dedektif kara film" }, prompt: "classic 1940s film noir" },
          { id: "theme-minimalist", label: "Minimalist Modern", hint: { en: "Clean contemporary design", tr: "Çağdaş ve sade tasarım" }, prompt: "clean contemporary minimalist" },
          { id: "theme-mediterranean", label: "Mediterranean", hint: { en: "Warm coastal Mediterranean vibe", tr: "Sıcak Akdeniz atmosferi" }, prompt: "warm Mediterranean coastal" },
          { id: "theme-boho", label: "Bohemian / Boho", hint: { en: "Natural earthy boho texture", tr: "Doğal ve bohem doku" }, prompt: "earthy bohemian" },
          { id: "theme-ottoman-palace", label: { en: "Ottoman Palace", tr: "Osmanlı Sarayı" }, hint: { en: "Ottoman palace architecture & ornate tiles", tr: "Osmanlı saray mimarisi ve çini süslemeler" }, prompt: "imperial Ottoman palace with ornate tiles and arches" },
          { id: "theme-egyptian-palace", label: { en: "Ancient Egyptian Palace", tr: "Antik Mısır Sarayı" }, hint: { en: "Colonnaded pharaonic Egyptian palace", tr: "Firavun dönemi sütunlu Antik Mısır sarayı" }, prompt: "ancient Egyptian royal palace with sandstone columns and hieroglyphs" },
          { id: "theme-chinese-palace", label: { en: "Chinese Imperial Palace", tr: "Çin Sarayı" }, hint: { en: "Traditional imperial Chinese palace", tr: "İmparatorluk dönemi geleneksel Çin sarayı" }, prompt: "imperial Chinese palace with curved roofs and red lacquer" },
          { id: "theme-french-palace", label: { en: "French Baroque Palace", tr: "Fransız Sarayı" }, hint: { en: "Versailles-style baroque French palace", tr: "Versay tarzı barok Fransız sarayı" }, prompt: "opulent French Versailles baroque palace with gilded details" },
          { id: "theme-pirate", label: { en: "Pirate / Nautical", tr: "Korsan (Pirate)" }, hint: { en: "Pirate ship and maritime adventure", tr: "Korsan gemisi ve deniz macerası" }, prompt: "golden age of piracy nautical adventure" },
          { id: "theme-ancient-rome", label: { en: "Ancient Rome / Gladiator", tr: "Antik Roma / Gladyatör" }, hint: { en: "Marble columns, togas, armor, and arenas", tr: "Mermer sütunlar, togalar, zırhlar, arenalar ve forum yapıları" }, prompt: "ancient rome, roman empire, colosseum, classical marble architecture" },
          { id: "theme-ancient-greece", label: { en: "Ancient Greece", tr: "Antik Yunan" }, hint: { en: "Classical sculptural aesthetic, acropolis, temples", tr: "Klasik heykelsi estetik, akropol, tapınaklar ve mitolojik doku" }, prompt: "ancient greece, hellenistic, parthenon, doric columns" },
          { id: "theme-viking", label: { en: "Viking / Norse Age", tr: "Viking / İskandinav" }, hint: { en: "Wooden shields, furs, runes, longships, fjords", tr: "Ahşap kalkanlar, kürkler, rün taşları, drakkar gemileri ve sisli fiyortlar" }, prompt: "viking era, norse mythology, longship, rustic wood and furs" },
          { id: "theme-feudal-japan", label: { en: "Feudal Japan (Edo)", tr: "Feodal Japonya (Edo)" }, hint: { en: "Samurai armor, shrines, katanas, cherry blossoms", tr: "Samuray zırhları, tapınaklar, katanalar, torii kapıları ve kiraz çiçekleri" }, prompt: "feudal japan, edo period, samurai armor, shinto shrine" },
          { id: "theme-wild-west", label: { en: "Wild West", tr: "Vahşi Batı (Wild West)" }, hint: { en: "Dusty frontier towns, saloons, cowboy hats", tr: "Tozlu kasabalar, ahşap saloon'lar, kovboy şapkaları ve kumlu vadiler" }, prompt: "wild west, spaghetti western, 1880s frontier town, leather and dust" },
          { id: "theme-victorian", label: { en: "Victorian Era", tr: "Viktorya Dönemi" }, hint: { en: "19th-century London streets, gas lamps, cobblestones", tr: "19. yüzyıl Londra sokakları, silindir şapkalar, korseler ve gaz lambaları" }, prompt: "victorian era, 19th century london, cobblestone, gas lamps, gothic revival" },
          { id: "theme-high-fantasy", label: { en: "High Fantasy", tr: "Yüksek Fantezi" }, hint: { en: "Grand castles, knights, enchanted forests", tr: "Kaleler, şövalyeler, büyülü ormanlar ve epik zırhlar" }, prompt: "high fantasy, medieval fantasy, grand castles, mythical realm" },
          { id: "theme-grimdark", label: { en: "Dark Gothic / Grimdark", tr: "Karanlık Gotik / Grimdark" }, hint: { en: "Ruined cathedrals, cosmic horror, eerie shadows", tr: "Yıkık katedraller, tekinsiz yaratıklar, dokunaçlar ve gölgeler" }, prompt: "grimdark, cosmic horror, lovecraftian, ruined cathedral" },
          { id: "theme-mesopotamia", label: { en: "Ancient Mesopotamia", tr: "Mitolojik Mezopotamya" }, hint: { en: "Ziggurats, hanging gardens, cuneiform, terracotta", tr: "Zigguratlar, asma bahçeler, çivi yazıları ve pişmiş toprak dokusu" }, prompt: "ancient babylon, mesopotamia, ziggurat, hanging gardens, lapis lazuli" },
          { id: "theme-post-apocalyptic", label: "Post-Apocalyptic / Wasteland", hint: { en: "Ruined cities, scavenged armor, rust and scrap", tr: "Harabe şehirler, derme çatma zırhlar, pas ve hurda mekanikler" }, prompt: "post-apocalyptic, wasteland, scavenged gear, ruined civilization" },
          { id: "theme-dieselpunk", label: "Dieselpunk (1930s)", hint: { en: "1930s-40s heavy industry, Art Deco, riveted steel", tr: "1930'lar-40'lar ağır sanayi, Art Deco hatlar ve çelik gövdeler" }, prompt: "dieselpunk, retro-futurism, art deco industrial, heavy rivets" },
          { id: "theme-biopunk", label: "Biopunk (Organic Sci-Fi)", hint: { en: "Living tissues, chitinous bio-mechanical tech", tr: "Yaşayan dokular, kovan zihinli biyolojik teknolojiler ve mutasyonlar" }, prompt: "biopunk, organic technology, chitinous surfaces, bio-mechanical" },
          { id: "theme-atompunk", label: "Atompunk (1950s)", hint: { en: "1950s atomic futurism, chrome curves, rayguns", tr: "1950'ler nükleer çağ fütürizmi, yuvarlak krom hatlar ve tüplü ekranlar" }, prompt: "atompunk, 1950s retro-futuristic, chrome, raygun aesthetics" },
          { id: "theme-nordic-hygge", label: { en: "Nordic Minimalism (Hygge)", tr: "İskandinav Minimalizm (Hygge)" }, hint: { en: "Light wood, raw stone, calm airy Nordic spaces", tr: "Açık ahşap, taş, soğuk iklim kumaşları ve sakin ferah mekanlar" }, prompt: "scandinavian minimalist, nordic design, raw wood and stone" },
          { id: "theme-seljuk", label: { en: "Seljuk / Medieval Anatolia", tr: "Selçuklu / Ortaçağ Anadolu" }, hint: { en: "Geometric stone carvings, turquoise tiles, caravansarai", tr: "Taş işçiliği, geometrik çiniler, kervansaraylar ve kümbet mimarisi" }, prompt: "seljuk architecture, geometric stone carvings, turquoise tiles, caravansarai" }
        ]
      }
    ]
  },
  {
    id: "art-style",
    title: { en: "Art Style & Medium", tr: "Sanat Stili & Medyum" },
    subtitle: {
      en: "Visual style, rendering technique, and artistic medium",
      tr: "Görsel stil, teknik ve sanat akımı"
    },
    groups: [
      {
        id: "medium",
        label: { en: "Style & Medium", tr: "Stil & Medyum" },
        mode: "multi",
        options: [
          { id: "photorealistic", label: "Photorealistic", hint: { en: "Realistic photograph look", tr: "Gerçekçi fotoğraf" }, prompt: "photorealistic photography" },
          { id: "cinematic-still", label: "Cinematic Film Still", hint: { en: "Movie frame aesthetic", tr: "Sinema karesi" }, prompt: "cinematic film still" },
          { id: "octane-3d", label: "3D Octane Render", hint: { en: "High-quality 3D render", tr: "Yüksek kalite 3D" }, prompt: "3D Octane render style" },
          { id: "concept-art", label: "Digital Concept Art", hint: { en: "Concept illustration", tr: "Konsept illüstrasyon" }, prompt: "digital concept art" },
          { id: "anime", label: "Anime / Makoto Shinkai", hint: { en: "Detailed anime aesthetic", tr: "Detaylı anime estetiği" }, prompt: "detailed anime art style" },
          { id: "oil-painting", label: "Oil Painting", hint: { en: "Classic oil brushwork", tr: "Klasik yağlı boya" }, prompt: "textured oil painting" },
          { id: "watercolor", label: "Watercolor", hint: { en: "Watercolor pigment texture", tr: "Sulu boya dokusu" }, prompt: "expressive watercolor illustration" },
          { id: "vintage-35mm", label: "Vintage 35mm Film", hint: { en: "Analog retro film look", tr: "Analog retro film" }, prompt: "vintage 35mm analog film photography" },
          { id: "isometric", label: "Isometric 3D", hint: { en: "Isometric miniature diorama", tr: "İzometrik diorama" }, prompt: "clean isometric 3D diorama" },
          { id: "minimalist-vector", label: "Minimalist Vector", hint: { en: "Clean flat vector art", tr: "Sade vektör çizim" }, prompt: "minimalist flat vector art" },
          { id: "pixel-8bit", label: "8-Bit Pixel Art", hint: { en: "Classic retro 8-bit pixel art", tr: "Klasik retro 8-bit piksel sanatı" }, prompt: "8-bit retro pixel art" },
          { id: "pixel-16bit", label: "16-Bit Pixel Art", hint: { en: "SNES-era detailed 16-bit pixel art", tr: "SNES dönemi detaylı 16-bit piksel" }, prompt: "16-bit detailed pixel art" },
          { id: "pixel-modern", label: "Modern Pixel Art", hint: { en: "Modern high-detail indie pixel art", tr: "Modern yüksek detaylı piksel sanatı" }, prompt: "modern high-detail pixel art" },
          { id: "charcoal-sketch", label: { en: "Charcoal & Pencil Sketch", tr: "Karakalem" }, hint: { en: "Charcoal and graphite pencil drawing", tr: "Kara kalem ve grafit eskiz çizim" }, prompt: "charcoal and graphite pencil sketch" },
          { id: "low-poly-3d", label: "Low Poly 3D", hint: { en: "Simple polygons, sharp edges, flat shading", tr: "Basit poligonlar, keskin kenarlar ve pürüzsüz gölgeleme" }, prompt: "low poly 3D art with faceted polygons and flat shading" },
          { id: "ue5-render", label: "Unreal Engine 5 Render", hint: { en: "Nanite/Lumen detail and PBR materials", tr: "Nanite/Lumen detayları, PBR materyaller ve hiper-gerçekçi 3D" }, prompt: "Unreal Engine 5 Lumen photorealistic 3D render with PBR materials" },
          { id: "claymation", label: "Claymation / Stop Motion", hint: { en: "Handcrafted clay texture & stop-motion feel", tr: "Kil/plastisin dokusu ve sıcak fiziksel stop-motion hissi" }, prompt: "handcrafted claymation stop-motion animation style with clay texture" },
          { id: "voxel-art", label: "Voxel Art", hint: { en: "MagicaVoxel-style 3D cube world", tr: "MagicaVoxel tarzı 3 boyutlu küplerden bloklu dünya" }, prompt: "MagicaVoxel 3D blocky voxel art" },
          { id: "graphic-novel", label: "Graphic Novel / Comic Ink", hint: { en: "Bold black ink lines and cross-hatching", tr: "Belirgin siyah mürekkep çizgileri ve tarama gölgeler" }, prompt: "graphic novel comic ink illustration with cross-hatching shadows" },
          { id: "retro-anime-90s", label: "Retro Anime (90s Cel Shaded)", hint: { en: "90s cel animation with grainy VHS glow", tr: "90'lar el çizimi cel animasyon ve nostaljik VHS parlaması" }, prompt: "1990s retro cel-shaded anime with subtle VHS grain" },
          { id: "studio-ghibli", label: "Studio Ghibli Style", hint: { en: "Hand-painted pastoral watercolor backgrounds", tr: "El boyaması pastoral suluboya arka planlar ve sıcak nostalji" }, prompt: "hand-painted Studio Ghibli pastoral watercolor anime style" },
          { id: "risograph", label: "Risograph / Screenprint", hint: { en: "Limited ink layers, halftone dots, vintage print", tr: "Sınırlı renk katmanları, tram noktaları ve vintage afiş dokusu" }, prompt: "vintage risograph screenprint with halftone dots and misregistered ink layers" },
          { id: "dark-fantasy-woodcut", label: "Dark Fantasy / Woodcut", hint: { en: "Medieval woodcut engraving lines & gothic mood", tr: "Orta çağ gravürlerini andıran sert oyma çizgiler ve gotik hava" }, prompt: "gothic dark fantasy medieval woodcut engraving" },
          { id: "polaroid", label: "Polaroid / Instant Film", hint: { en: "Faded corners, light leak, 80s/90s instant photo", tr: "Soluk köşeler, hafif ışık sızması ve 80'ler/90'lar anlık fotoğraf" }, prompt: "vintage Polaroid instant film photograph with faded corners and light leak" },
          { id: "macro-photo", label: "Macro Photography", hint: { en: "Ultra-shallow DOF, strong bokeh, fine surface detail", tr: "Aşırı dar alan derinliği, güçlü bokeh ve milimetrik detaylar" }, prompt: "extreme macro photography with shallow depth of field and rich bokeh" },
          { id: "disposable-35mm", label: "Disposable 35mm Camera", hint: { en: "Direct harsh flash and raw street aesthetic", tr: "Doğrudan flaş patlaması ve gerçekçi ham sokak estetiği" }, prompt: "raw 35mm disposable camera snapshot with direct flash and slight color shift" },
          { id: "gouache-matte", label: "Gouache / Matte Painting", hint: { en: "Opaque matte brushwork and cinematic backdrop", tr: "Mat opak fırça darbeleri ve detaylı sinematik arka plan dokusu" }, prompt: "opaque gouache matte painting with rich brushwork" },
          { id: "cyanotype", label: { en: "Cyanotype (Blue Print)", tr: "Cyanotype (Mavi Baskı)" }, hint: { en: "Prussian blue monochrome sun print", tr: "Monokrom Prusya mavisi güneş baskısı ve botanik silüet hissi" }, prompt: "monochrome Prussian blue cyanotype sun print" }
        ]
      }
    ]
  },
  {
    id: "lighting",
    title: { en: "Lighting & Atmosphere", tr: "Işık & Atmosfer" },
    subtitle: {
      en: "Lighting setups and atmospheric weather effects",
      tr: "Işıklandırma ve atmosferik efektler"
    },
    groups: [
      {
        id: "lighting-type",
        label: { en: "Lighting", tr: "Işık" },
        mode: "multi",
        options: [
          { id: "golden-hour", label: "Golden Hour", hint: { en: "Warm sunset sunlight", tr: "Sıcak gün batımı ışığı" }, prompt: "warm golden hour sunlight" },
          { id: "blue-hour", label: "Blue Hour", hint: { en: "Moody twilight blue", tr: "Alacakaranlık mavisi" }, prompt: "moody blue hour twilight" },
          { id: "chiaroscuro", label: "Chiaroscuro", hint: { en: "Harsh light-shadow contrast", tr: "Sert ışık-gölge kontrastı" }, prompt: "dramatic chiaroscuro lighting" },
          { id: "neon-glow", label: "Neon Cyberpunk", hint: { en: "Vibrant neon wet reflections", tr: "Renkli neon yansımalar" }, prompt: "vibrant neon lighting with wet reflections" },
          { id: "volumetric", label: "Volumetric God Rays", hint: { en: "Visible volumetric light beams", tr: "Hüzmeli hacimsel ışık" }, prompt: "volumetric god rays lighting" },
          { id: "soft-studio", label: "Soft Studio", hint: { en: "Soft diffused studio light", tr: "Yumuşak stüdyo ışığı" }, prompt: "soft diffused studio lighting" },
          { id: "rim-light", label: "Rim Lighting", hint: { en: "Backlight outlining silhouette", tr: "Silüet vurgulayan arka ışık" }, prompt: "crisp rim lighting" },
          { id: "bioluminescent", label: "Bioluminescent", hint: { en: "Natural ethereal glow", tr: "Doğal parıltılı ışık" }, prompt: "ethereal bioluminescent glow" },
          { id: "dim-light", label: { en: "Dim Light", tr: "Loş Işık (Dim Light)" }, hint: { en: "Soft dark low-key lighting", tr: "Yumuşak, karanlık ve loş aydınlatma" }, prompt: "dim low-key ambient lighting" },
          { id: "film-noir-light", label: "Film Noir (High Contrast)", hint: { en: "Hard shadows, venetian blind beams, monochrome", tr: "Sert gölgeler, panjur ışık hüzmeleri ve monokrom tonlar" }, prompt: "film noir high-contrast lighting with venetian blind shadows" },
          { id: "silhouette-backlit", label: "Silhouette / Backlit", hint: { en: "Strong backlight keeping subject in silhouette", tr: "Karakteri karanlık silüette bırakan güçlü ters ışık" }, prompt: "strong backlit silhouette lighting" },
          { id: "split-lighting", label: "Split Lighting", hint: { en: "Half-lit, half-shadowed dramatic face lighting", tr: "Yüzün veya nesnenin yarısını aydınlık, yarısını gölgede bırakan ışık" }, prompt: "dramatic split lighting with half-lit and half-shadowed face" },
          { id: "dramatic-key-light", label: "Dramatic Key Light", hint: { en: "Single dominant directional theatrical light", tr: "Tek yönden vuran baskın, net ve teatral ışık" }, prompt: "single directional dramatic key light" },
          { id: "overcast-diffused", label: "Overcast & Diffused", hint: { en: "Even, shadowless cloudy daylight", tr: "Sert gölgesiz, bulutlu hava gibi homojen yumuşak gün ışığı" }, prompt: "soft diffused overcast daylight without harsh shadows" },
          { id: "dappled-sunlight", label: "Dappled Sunlight (Komorebi)", hint: { en: "Sunlight filtering through leaves onto surfaces", tr: "Yapraklar arasından süzülüp benek benek düşen güneş ışığı" }, prompt: "dappled sunlight filtering through leaves" },
          { id: "midday-harsh-sun", label: "Midday Harsh Sun", hint: { en: "Overhead summer sun with sharp dark shadows", tr: "Tepeden vuran sert yaz güneşi ve keskin dip gölgeler" }, prompt: "harsh midday overhead sunlight with sharp deep shadows" },
          { id: "moonlight-nocturne", label: "Moonlight / Nocturne", hint: { en: "Cold silvery-blue nighttime glow", tr: "Soğuk gümüşi-mavi gece ışıltısı" }, prompt: "cold silvery-blue moonlight nocturne lighting" },
          { id: "candlelight-torchlight", label: "Candlelight & Torchlight", hint: { en: "Flickering warm amber candle or torch light", tr: "Titrek, sıcak kehribar tonlarında mum/meşale ışığı" }, prompt: "flickering warm amber candlelight and torchlight" },
          { id: "campfire-firelight", label: "Campfire / Firelight", hint: { en: "Warm orange-red underlight with dancing shadows", tr: "Alttan vuran sıcak turuncu-kırmızı alev yansıması" }, prompt: "warm orange-red campfire light from below with dancing shadows" },
          { id: "eerie-green-toxic", label: "Eerie Green / Toxic Glow", hint: { en: "Radioactive green sci-fi or dark fantasy glow", tr: "Bilimkurgu ve karanlık fantezi için radyoaktif yeşil ışık" }, prompt: "eerie radioactive toxic green glow" }
        ]
      },
      {
        id: "atmosphere",
        label: { en: "Atmosphere", tr: "Atmosfer" },
        mode: "multi",
        options: [
          { id: "misty-fog", label: "Misty & Foggy", hint: { en: "Mysterious mist and fog", tr: "Sisli gizemli hava" }, prompt: "atmospheric mist and fog" },
          { id: "rainy", label: "Rain & Wet Surfaces", hint: { en: "Rain with reflective wet ground", tr: "Yağmurlu ıslak zemin" }, prompt: "light rain with wet reflective surfaces" },
          { id: "after-rain", label: { en: "After Rain (Wet Ground)", tr: "Yağmur Sonrası" }, hint: { en: "Puddles and wet reflective ground after rain", tr: "Su birikintileri ve ıslak zemin yansımaları" }, prompt: "after-rain atmosphere with wet reflective ground and puddles" },
          { id: "dungeon", label: { en: "Dungeon", tr: "Zindan (Dungeon)" }, hint: { en: "Dark damp stone dungeon with torchlit shadows", tr: "Karanlık taş duvarlı zindan atmosferi" }, prompt: "dark damp stone dungeon atmosphere with torchlit shadows" },
          { id: "dust-particles", label: "Floating Dust", hint: { en: "Dust motes floating in light beams", tr: "Işıkta uçuşan tozlar" }, prompt: "floating dust motes in the air" },
          { id: "clear-crisp", label: "Crisp & Clear", hint: { en: "Clear crisp air", tr: "Berrak ve net hava" }, prompt: "crisp clear atmosphere" },
          { id: "dense-sandstorm-ashfall", label: "Dense Sandstorm / Ashfall", hint: { en: "Airborne sand, ash, or ember particles", tr: "Havada uçuşan kum, kül veya kıvılcım partikülleri" }, prompt: "dense sandstorm with airborne ash and embers" },
          { id: "snowstorm-blizzard", label: "Snowstorm & Blizzard", hint: { en: "Swirling snowflakes, frost, and wind", tr: "Uçuşan kar taneleri, donuk beyazlama ve rüzgar hissi" }, prompt: "heavy snowstorm blizzard with swirling snowflakes and frost" },
          { id: "heat-haze", label: { en: "Heat Haze", tr: "Heat Haze (Sıcaklık Dalgası)" }, hint: { en: "Shimmering heat distortion over desert or asphalt", tr: "Sıcak asfalt veya çöl üzerinde havanın dalgalanması" }, prompt: "shimmering desert heat haze distortion" },
          { id: "smoky-hazy", label: "Smoky & Hazy", hint: { en: "Thick smoke or hazy atmospheric depth", tr: "Ağır duman veya sisle hafif flulaşmış derinlik" }, prompt: "thick smoky and hazy atmospheric depth" },
          { id: "post-apocalyptic-dust", label: "Post-Apocalyptic Dust", hint: { en: "Abandoned yellowish-brown dry dust storm", tr: "Terk edilmiş sarımsı-kahverengi kuru toz fırtınası" }, prompt: "post-apocalyptic yellowish-brown dry dust atmosphere" },
          { id: "ethereal-dreamy", label: "Ethereal & Dreamy", hint: { en: "Bright highlights, soft bloom, fairytale feel", tr: "Parlayan açık tonlar, hafif bloom ve rüya hissi" }, prompt: "ethereal dreamy atmosphere with soft bloom glow" },
          { id: "claustrophobic-grimy", label: "Claustrophobic / Grimy", hint: { en: "Damp, rusty, grimy industrial underground", tr: "Nemli, kirli, paslı endüstriyel veya yeraltı ortamı" }, prompt: "claustrophobic damp grimy industrial atmosphere" },
          { id: "ominous-thunderous", label: "Ominous & Thunderous", hint: { en: "Dark purple-gray storm sky & lightning tension", tr: "Fırtına öncesi koyu mor-gri gökyüzü ve şimşek gerilimi" }, prompt: "ominous thunderous dark purple-gray storm sky with lightning tension" },
          { id: "submerged-underwater", label: "Submerged / Underwater", hint: { en: "Underwater refractions, bubbles, and caustics", tr: "Su altı kırılmaları, kabarcıklar ve kaustik ışıklar" }, prompt: "submerged underwater atmosphere with floating bubbles and light caustics" }
        ]
      }
    ]
  },
  {
    id: "color-mood",
    title: { en: "Color Palette & Mood", tr: "Renk Paleti & Duygu" },
    subtitle: {
      en: "Color grading and emotional tone",
      tr: "Renk tonlaması ve görsel duygu"
    },
    groups: [
      {
        id: "palette",
        label: { en: "Color & Tone", tr: "Renk & Ton" },
        mode: "multi",
        options: [
          { id: "teal-orange", label: "Teal & Orange", hint: { en: "Cinematic teal and orange grading", tr: "Sinematik turkuaz-turuncu" }, prompt: "cinematic teal and orange color grading" },
          { id: "vibrant", label: "Vibrant & Saturated", hint: { en: "Rich vivid saturated colors", tr: "Canlı ve doygun renkler" }, prompt: "vibrant saturated colors" },
          { id: "pastel", label: "Pastel Dreamy", hint: { en: "Soft pastel tones", tr: "Yumuşak pastel tonlar" }, prompt: "soft pastel color palette" },
          { id: "monochrome", label: "Monochrome Noir", hint: { en: "High-contrast black & white", tr: "Siyah-beyaz dramatik" }, prompt: "high-contrast monochrome noir palette" },
          { id: "earthy", label: "Warm Earthy Tones", hint: { en: "Natural warm earth tones", tr: "Doğal toprak tonları" }, prompt: "warm earthy color palette" },
          { id: "iridescent", label: "Iridescent Holographic", hint: { en: "Iridescent spectrum accents", tr: "Yanardöner spektrum" }, prompt: "iridescent holographic accents" },
          { id: "muted", label: "Muted & Desaturated", hint: { en: "Faded melancholic tones", tr: "Solgun, melankolik tonlar" }, prompt: "muted desaturated color palette" },
          { id: "technicolor-70s", label: "Technicolor / Vintage 70s", hint: { en: "3-strip saturated reds/yellows, 70s cinema", tr: "3 şeritli doygun renkler, sıcak sarılar ve 70'ler sineması" }, prompt: "technicolor palette, vintage 1970s color grading, saturated reds and yellows" },
          { id: "bleach-bypass", label: "Bleach Bypass", hint: { en: "High contrast, low saturation, metallic grain", tr: "Yüksek kontrast, düşük doygunluk ve sert metalik tonlar" }, prompt: "bleach bypass effect, low saturation, harsh contrast, metallic grain" },
          { id: "cyberpunk-magenta-cyan", label: "Cyberpunk Neon (Magenta & Cyan)", hint: { en: "Electric cyan, neon pink, and violet shadows", tr: "Elektrik mavisi, neon pembe ve mor gölgeler" }, prompt: "neon magenta and cyan lighting, futuristic duotone palette, vibrant violet shadows" },
          { id: "kodachrome-vintage", label: "Kodachrome Vintage", hint: { en: "Warm skin tones, deep reds, analog film richness", tr: "Sıcak ten tonları, derin kırmızılar ve analog film zenginliği" }, prompt: "kodachrome color film look, rich reds, warm nostalgic film tone" },
          { id: "forest-moss-greens", label: "Forest & Moss Greens", hint: { en: "Emerald, moss, sage, and pine green depth", tr: "Zümrüt, yosun, adaçayı ve çam yeşili doğal derinlik" }, prompt: "emerald forest greens, deep mossy tones, earthy woodland palette" },
          { id: "sepia-antique", label: "Sepia Antique", hint: { en: "Aged paper, amber, and warm brown monochrome", tr: "Eskitilmiş kağıt, kehribar ve koyu kahverengi monokrom" }, prompt: "vintage sepia tone, aged monochrome, warm brownish monochrome" },
          { id: "midnight-navy-silver", label: "Midnight Navy & Cold Silver", hint: { en: "Deep navy blue and cold silver highlights", tr: "Derin lacivert ve soğuk gümüşi gri gece tonları" }, prompt: "deep midnight navy blue, cold silver highlights, nocturnal ambiance" },
          { id: "desert-ochre-terracotta", label: "Desert Ochre & Terracotta", hint: { en: "Burnt orange, desert yellow, terracotta tones", tr: "Yanık turuncu, çöl sarısı, pişmiş toprak ve kiremit tonları" }, prompt: "terracotta and desert ochre tones, burnt orange, arid sandstone palette" },
          { id: "dark-moody-somber", label: "Dark & Moody / Somber", hint: { en: "Deep shadows, low-key somber atmosphere", tr: "Gölge ağırlıklı, koyu tonlar ve gergin/melankolik atmosfer" }, prompt: "dark and moody, deep shadows, low-key lighting, somber atmosphere" },
          { id: "candy-pop-bubblegum", label: "Candy Pop & Bubblegum", hint: { en: "Bubblegum pink, baby blue, bright pastel pop", tr: "Parlak sakız pembesi, bebek mavisi ve neşeli pastel patlaması" }, prompt: "bubblegum pastel pop, candy color palette, bright vibrant whimsical tones" },
          { id: "solarized-psychedelic", label: "Solarized / Psychedelic", hint: { en: "Unusual color shifts and surreal palette", tr: "Sıra dışı renk kaymaları ve gerçeküstü halüsinatif renkler" }, prompt: "solarized colors, surreal psychedelic palette, chromatic aberration" },
          { id: "acid-toxic-wash", label: "Acid / Toxic Wash", hint: { en: "Acid green and toxic yellow-green glow", tr: "Zehir yeşili ve neon sarı tonlarında radyoaktif renk dengesi" }, prompt: "acid green wash, toxic yellow-green undertones, chemical glow palette" }
        ]
      }
    ]
  },
  {
    id: "camera-details",
    title: { en: "Camera, Lens & Quality", tr: "Kamera, Lens & Kalite" },
    subtitle: {
      en: "Lens characteristics, sensor stock, and texture details",
      tr: "Lens karakteristiği, sensör ve doku detayları"
    },
    groups: [
      {
        id: "lens",
        label: { en: "Lens & Optics", tr: "Lens & Optik" },
        mode: "multi",
        options: [
          { id: "35mm", label: "35mm Lens", hint: { en: "Natural documentary/cinema FOV", tr: "Doğal belgesel/sinema" }, prompt: "35mm lens perspective" },
          { id: "85mm", label: "85mm f/1.4 Portrait", hint: { en: "Creamy portrait bokeh", tr: "Güçlü arka plan bulanıklığı" }, prompt: "85mm f/1.4 portrait lens with creamy bokeh" },
          { id: "16mm", label: "16mm Ultra-Wide", hint: { en: "Wide-angle spatial depth", tr: "Geniş açılı derinlik" }, prompt: "16mm ultra-wide lens" },
          { id: "macro", label: "Macro Lens", hint: { en: "Micro surface texture detail", tr: "Mikro doku detayı" }, prompt: "macro lens detail" },
          { id: "shallow-dof", label: "Shallow Depth of Field", hint: { en: "Narrow focus plane", tr: "Sığ alan derinliği" }, prompt: "shallow depth of field" },
          { id: "anamorphic", label: "Anamorphic Lens Flare", hint: { en: "Horizontal cinematic flare", tr: "Sinematik yatay parlama" }, prompt: "anamorphic lens flare" },
          { id: "50mm-prime", label: "50mm Prime (Human Eye FOV)", hint: { en: "Natural distortion-free standard perspective", tr: "İnsan gözünün doğal perspektifine en yakın dengeli kadraj" }, prompt: "50mm prime lens, natural human eye perspective, f/1.8" },
          { id: "200mm-telephoto", label: "200mm Telephoto / Compression", hint: { en: "Strong background compression & separation", tr: "Arka planı öne yaklaştıran güçlü arka plan sıkışması" }, prompt: "200mm telephoto lens, lens compression, extreme background blur" },
          { id: "fisheye-8mm", label: "Fisheye 8mm", hint: { en: "180-degree circular curved ultra-wide", tr: "180 derece bükülmüş dairesel aşırı geniş açı" }, prompt: "fisheye lens, 8mm circular distortion, ultra-wide curved perspective" },
          { id: "tilt-shift", label: "Tilt-Shift Lens", hint: { en: "Miniature effect with tilted focus plane", tr: "Minyatür/maket etkisi yaratan eğik odak düzlemi" }, prompt: "tilt-shift lens, miniature faking, selective focus plane" },
          { id: "swirly-bokeh", label: "Swirly Bokeh (Petzval)", hint: { en: "Circular swirling vintage lens bokeh", tr: "Vintage lenslerin dairesel/girdap arka plan bulanıklığı" }, prompt: "petzval lens swirly bokeh, vintage optic aberration" },
          { id: "double-exposure", label: "Double Exposure", hint: { en: "Two scenes blended in one exposure", tr: "İki sahnenin üst üste bindirildiği optik efekt" }, prompt: "double exposure photography, silhouette blending" }
        ]
      },
      {
        id: "quality",
        label: { en: "Detail & Texture", tr: "Detay & Doku" },
        mode: "multi",
        options: [
          { id: "intricate-textures", label: "Intricate Textures", hint: { en: "Rich realistic surface textures", tr: "Zengin yüzey dokuları" }, prompt: "intricate realistic surface textures" },
          { id: "sharp-focus", label: "Sharp Focus", hint: { en: "Razor-sharp subject focus", tr: "Keskin odaklanma" }, prompt: "razor-sharp focus on the main subject" },
          { id: "film-grain", label: "Subtle Film Grain", hint: { en: "Natural subtle analog grain", tr: "Doğal film greni" }, prompt: "subtle natural film grain" },
          { id: "ray-tracing", label: "Natural Reflections", hint: { en: "Physically accurate reflections", tr: "Gerçekçi ışık yansıması" }, prompt: "physically accurate reflections" },
          { id: "pores-skin-texture", label: "Pores & Skin Texture", hint: { en: "Natural pores breaking plastic skin look", tr: "Plastik etkiyi kıran mikro gözenek ve doğal cilt dokusu" }, prompt: "hyper-detailed skin pores, micro-texture, fine wrinkles, unretouched skin" },
          { id: "motion-blur", label: { en: "Motion Blur", tr: "Motion Blur (Hız Bulanıklığı)" }, hint: { en: "Directional blur conveying speed and action", tr: "Hızlı harekette yönlü netsizlik ve aksiyon hissi" }, prompt: "dynamic motion blur, directional speed lines, action capture" },
          { id: "chromatic-aberration", label: "Chromatic Aberration", hint: { en: "Subtle purple/green optical edge fringing", tr: "Lens kenarlarında hafif mor/yeşil renk saçılması" }, prompt: "subtle chromatic aberration, optical fringing, lens dispersion" },
          { id: "volumetric-bloom", label: "Volumetric Bloom / Halation", hint: { en: "Soft highlight glow and reddish film halation", tr: "Parlak ışık kenarlarında yumuşak ışıltı ve film halesi" }, prompt: "halation effect, film bloom, glowing highlights" },
          { id: "deep-dof", label: "Deep Depth of Field (f/11 - f/16)", hint: { en: "Everything sharp from foreground to horizon", tr: "Ön ve arka planın aynı anda jilet gibi net olduğu diyafram" }, prompt: "deep depth of field, f/11 aperture, full scene focus from foreground to background" },
          { id: "heavy-16mm-grain", label: "Heavy 16mm Film Grain", hint: { en: "Raw analog 16mm film noise & texture", tr: "Karakteristik gren ve nostaljik analog 16mm film dokusu" }, prompt: "raw 16mm film stock grain, analog noise, filmic texture" }
        ]
      },
      {
        id: "camera-gear",
        label: { en: "Camera Gear / Stock", tr: "Ekipman & Sensör" },
        mode: "single",
        options: [
          { id: "hasselblad-mf", label: "Hasselblad Medium Format", hint: { en: "Massive dynamic range & rich tonal transitions", tr: "Orta format sensörün devasa dinamik aralığı ve zengin ton geçişleri" }, prompt: "shot on Hasselblad H6D-100c, medium format photography" },
          { id: "arri-alexa", label: "ARRI Alexa Cinematic", hint: { en: "Soft digital cinema contrast & organic shadows", tr: "Dijital sinema kamerasının yumuşak kontrastı ve organik gölgeleri" }, prompt: "shot on ARRI Alexa Mini, cinematographic look, Log color curve" },
          { id: "gopro-action", label: "GoPro Action Cam", hint: { en: "Dynamic wide-angle action POV", tr: "Dinamik aksiyon, geniş açı ve yüksek kontrastlı POV kadrajı" }, prompt: "GoPro Hero POV footage, action camera perspective" }
        ]
      }
    ]
  },
  {
    id: "composition-ratio",
    title: { en: "Composition & Aspect Ratio", tr: "Kompozisyon & En-Boy Oranı" },
    subtitle: {
      en: "Composition rules and aspect ratio presets",
      tr: "Kompozisyon kuralı ve en-boy oranı"
    },
    groups: [
      {
        id: "composition",
        label: { en: "Composition", tr: "Kompozisyon" },
        mode: "multi",
        options: [
          { id: "rule-of-thirds", label: "Rule of Thirds", hint: { en: "Balanced rule-of-thirds grid", tr: "Üçler kuralı dengesi" }, prompt: "rule of thirds composition" },
          { id: "symmetrical", label: "Symmetrical", hint: { en: "Perfect mirror symmetry", tr: "Tam simetrik denge" }, prompt: "perfectly symmetrical composition" },
          { id: "leading-lines", label: "Leading Lines", hint: { en: "Lines guiding eye to subject", tr: "Odak yönlendiren çizgiler" }, prompt: "strong leading lines" },
          { id: "centered", label: "Centered Subject", hint: { en: "Central subject placement", tr: "Merkezi odak" }, prompt: "centered subject placement" },
          { id: "golden-ratio", label: "Golden Ratio (Fibonacci)", hint: { en: "Fibonacci spiral natural balance", tr: "Altın oran sarmalıyla gözü ana özneye yönlendiren denge" }, prompt: "golden ratio composition, fibonacci spiral alignment" },
          { id: "diagonal-lines", label: "Diagonal / Dynamic Lines", hint: { en: "Diagonal lines adding tension & motion", tr: "Çapraz çizgilerle aksiyon, gerilim veya hareket hissi" }, prompt: "strong diagonal lines, dynamic angular composition" },
          { id: "triangular", label: "Triangular Composition", hint: { en: "Stable Renaissance pyramid framing", tr: "Tabanı geniş, tepede birleşen piramidal figür dengesi" }, prompt: "triangular composition, stable pyramid framing" },
          { id: "frame-within-frame", label: "Frame within a Frame", hint: { en: "Natural framing via doorway, window, or arch", tr: "Kapı, pencere veya kemer ile özneyi çerçeveleme" }, prompt: "frame within a frame, natural architectural framing" },
          { id: "negative-space", label: "Negative Space (Minimalist)", hint: { en: "Vast open space isolating the subject", tr: "Geniş boş alan bırakarak tek özneye odaklanma" }, prompt: "vast negative space, minimalist framing, spacious breathing room" },
          { id: "dutch-canted", label: "Dutch Angle / Canted", hint: { en: "Tilted horizon for unease or dynamism", tr: "Kamerayı hafif eğerek tekinsizlik veya dinamizm katma" }, prompt: "dutch angle, canted horizon, tilted perspective" },
          { id: "foreground-depth", label: "Foreground Depth", hint: { en: "Blurred foreground elements for layered depth", tr: "Ön plana flu nesne/omuz koyarak katmanlı derinlik" }, prompt: "foreground elements, layered depth of field, over-the-shoulder framing" },
          { id: "one-point-perspective", label: "One-Point Perspective", hint: { en: "Kubrick-style central vanishing point", tr: "Çizgilerin merkezde birleştiği Kubrick tarzı simetri" }, prompt: "one-point perspective, strong vanishing point, central corridor alignment" },
          { id: "sense-of-scale", label: "Sense of Scale", hint: { en: "Tiny subject against massive environment", tr: "Devasa çevre karşısında küçük özneyle epik ölçek hissi" }, prompt: "tiny human subject in massive environment, epic sense of scale, miniature scale" }
        ]
      },
      {
        id: "aspect-ratio",
        label: { en: "Aspect Ratio", tr: "En-Boy Oranı" },
        mode: "single",
        isParam: true,
        options: [
          { id: "ar-16-9", label: "16:9", hint: { en: "Cinematic widescreen", tr: "Sinematik yatay" }, prompt: "--ar 16:9" },
          { id: "ar-9-16", label: "9:16", hint: { en: "Vertical / Story / Reels", tr: "Dikey / Story / Reels" }, prompt: "--ar 9:16" },
          { id: "ar-1-1", label: "1:1", hint: { en: "Square", tr: "Kare" }, prompt: "--ar 1:1" },
          { id: "ar-4-3", label: "4:3", hint: { en: "Classic photo", tr: "Klasik fotoğraf" }, prompt: "--ar 4:3" },
          { id: "ar-3-2", label: "3:2", hint: { en: "Full-frame DSLR", tr: "DSLR tam kare" }, prompt: "--ar 3:2" },
          { id: "ar-21-9", label: "21:9", hint: { en: "Ultra-wide cinema", tr: "Ultra geniş sinema" }, prompt: "--ar 21:9" },
          { id: "ar-239-1", label: "2.39:1", hint: { en: "Anamorphic CinemaScope", tr: "Anamorphic Cinema (Geniş sinemaskop)" }, prompt: "--ar 239:100" },
          { id: "ar-185-1", label: "1.85:1", hint: { en: "Standard cinema screen", tr: "Cinema Standard (Standart sinema perdesi)" }, prompt: "--ar 37:20" },
          { id: "ar-4-5", label: "4:5", hint: { en: "Social Portrait (Instagram feed)", tr: "Social Portrait (Instagram dikey akış)" }, prompt: "--ar 4:5" },
          { id: "ar-9-18", label: "1:2 / 9:18", hint: { en: "Mobile Tall (Full-screen / Wallpaper)", tr: "Mobile Tall (Tam ekran mobil / duvar kağıdı)" }, prompt: "--ar 1:2" }
        ]
      }
    ]
  },
  {
    id: "vfx-elements",
    title: { en: "VFX, Elements & Dynamics", tr: "Efektler & Doğa Güçleri" },
    subtitle: {
      en: "Dynamic particles and magical layers to energize static scenes",
      tr: "Statik sahneleri hareketlendiren dinamik parçacık ve büyü katmanları"
    },
    groups: [
      {
        id: "elemental-powers",
        label: { en: "Elemental Powers", tr: "Element & Efektler" },
        mode: "multi",
        options: [
          { id: "vfx-lightning", label: "Crackling Lightning Arc", hint: { en: "Electric arcs and sparks around character or sky", tr: "Karakterin etrafında veya gökte kıvılcımlar, elektrik arkları" }, prompt: "crackling lightning arcs and electric sparks" },
          { id: "vfx-embers", label: "Swirling Embers & Sparks", hint: { en: "Glowing embers and fire sparks floating in air", tr: "Havada süzülen közler ve alev kıvılcımları" }, prompt: "swirling glowing embers and fire sparks floating in the air" },
          { id: "vfx-frost", label: "Frost & Ice Crystals", hint: { en: "Surface freezing, ice cracks, and cold vapor", tr: "Yüzeylerde donma, buz kristali çatlakları ve soğuk buhar" }, prompt: "frost and ice crystal formations with freezing vapor" },
          { id: "vfx-rune-aura", label: "Swirling Magic Rune Aura", hint: { en: "Mystical rotating runes and energy ring", tr: "Karakter çevresinde dönen mistik rünik semboller ve enerji halkası" }, prompt: "swirling mystical glowing magic rune aura" },
          { id: "vfx-shattered-debris", label: "Shattered Glass / Debris", hint: { en: "Frozen mid-air shattered glass, stone, or debris", tr: "Havada donmuş kırık cam, taş veya moloz parçaları" }, prompt: "suspended shattered glass shards and flying debris" }
        ]
      }
    ]
  },
  {
    id: "preservation",
    title: { en: "Preservation Rules (Qwen 2.1)", tr: "Koruma Kuralları (Qwen 2.1)" },
    subtitle: {
      en: "Elements that must remain unchanged during image editing",
      tr: "Düzenleme sırasında değiştirilmeden korunacak öğeler"
    },
    groups: [
      {
        id: "preserve",
        label: { en: "Preservation Clause", tr: "Koruma Kuralları" },
        mode: "multi",
        isPreservation: true,
        options: [
          { id: "keep-identity", label: "Keep Subject Identity", hint: { en: "Preserve person identity and facial features", tr: "Kişi/karakter kimliği ve yüz hatları" }, prompt: "the subject's identity and facial features" },
          { id: "keep-background", label: "Preserve Background", hint: { en: "Keep background and environment unchanged", tr: "Arka plan ve çevre sabit kalsın" }, prompt: "the background environment" },
          { id: "keep-lighting", label: "Preserve Original Lighting", hint: { en: "Keep existing lighting and shadows", tr: "Mevcut ışık ve gölgeler korunsun" }, prompt: "the original lighting and shadows" },
          { id: "keep-pose", label: "Preserve Pose & Layout", hint: { en: "Keep original pose and spatial layout", tr: "Duruş ve yerleşim değişmesin" }, prompt: "the original pose and spatial layout" },
          { id: "keep-rest", label: "Keep Everything Else Unchanged", hint: { en: "Keep everything else completely identical", tr: "Diğer her şey tamamen aynı kalsın" }, prompt: "everything else in the image" }
        ]
      }
    ]
  }
];
