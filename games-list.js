const GAMES_DATA = [
    {
        title: "タッチゲーム（ついし・タッチ パズル）",
        description: "うごくキャラクターを「ながおし」したり「タッチ」してパワーをためよう！4つのレベルであそべるよ。",
        file: "touch-game.html",
        icon: "🐰",
        categories: ["タッチ", "追視"],
        bgColor: "bg-sky-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: false
    },
    {
        title: "せんなぞりゲーム",
        description: "あかい くるまを ゆびで うごかして、スタートから ゴールまで せんの うえを はしろう！",
        file: "line-trace.html",
        icon: "🚗",
        categories: ["ゆびさき", "なぞり"],
        bgColor: "bg-amber-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: false
    },
    {
        title: "かたはめ パズル",
        description: "したに ある カラフルな かたちを ゆびで はこんで、うえの おなじ かたちの わくに ぴったり はめよう！",
        file: "shape-fit.html",
        icon: "🧩",
        categories: ["かたち", "パズル"],
        bgColor: "bg-emerald-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: false
    },
    {
        title: "いろあわせゲーム",
        description: "あお・あか・きいろ・みどりの ボールを、おなじ いろの おおきな はこに どんどん いれよう！",
        file: "color-match.html",
        icon: "🎨",
        categories: ["いろ", "分類"],
        bgColor: "bg-rose-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: false
    },
    {
        title: "サイコロ計算バトル",
        description: "サイコロを ふって けいさん こうげき！たしざん・ひきざん・かけざんで モンスターを たおそう！",
        file: "dice-battle.html",
        icon: "🎲",
        categories: ["かず", "けいさん"],
        bgColor: "bg-purple-100",
        targetAge: "小学生・算数トレーニング",
        isNew: true
    },
    {
        title: "四則計算トレーニング",
        description: "たしざん・ひきざん・かけざん・わりざんを じゆうな はんいで れんしゅう！ぶんしょうだいや タイムアタックもあるよ。",
        file: "math-training.html",
        icon: "🧮",
        categories: ["かず", "けいさん"],
        bgColor: "bg-blue-100",
        targetAge: "小学生・算数トレーニング",
        isNew: true
    },
    {
        title: "なかまあつめ Deluxe",
        description: "おなじ なかまや かずだけ はこに いれて かぞえよう！10のまとまりも わかりやすく まなべるよ。",
        file: "group-collect.html",
        icon: "🐶",
        categories: ["かず", "分類"],
        bgColor: "bg-teal-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: true
    },
    {
        title: "おかねの けいさんゲーム",
        description: "1えんから 10000えんまで、おかねを かぞえたり おかいものしたり しよう！",
        file: "money-game/money-game.html",
        icon: "🪙",
        categories: ["かず", "けいさん"],
        bgColor: "bg-yellow-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: true
    },
    {
        title: "ひらがな なぞりがき れんしゅう",
        description: "1もじずつや すきな たんごを ゆびで なぞって、ひらがなの かきじゅんを れんしゅうしよう！",
        file: "hiragana-trace.html",
        icon: "✏️",
        categories: ["ことば", "もじ", "なぞり"],
        bgColor: "bg-orange-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: true
    },
    {
        title: "かず・ことば・すうじ",
        description: "「りんごのかず」「よみかた」「すうじ」の 3つの つながりを、ペアあわせや はこいれゲームで マスターしよう！",
        file: "number-elements.html",
        icon: "🍎",
        categories: ["かず", "ことば"],
        bgColor: "bg-rose-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: true
    },
    {
        title: "くらべてあわせよう ちいくゲーム",
        description: "いろ・おおきさ・かたち・ふとさ・ながさを くらべて ぴったり あわせよう！3×3の マトリックスにも ちょうせんできるよ。",
        file: "compare-match.html",
        icon: "⊞",
        categories: ["いろ", "かたち", "分類"],
        bgColor: "bg-pink-100",
        targetAge: "幼児〜小学生・療育向け",
        isNew: true
    }
];
