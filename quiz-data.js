window.togetherPlayCharacterImages = {
    naruto: "https://cdn.myanimelist.net/images/characters/2/284121.jpg",
    luffy: "https://cdn.myanimelist.net/images/characters/9/310307.jpg",
    levi: "https://cdn.myanimelist.net/images/characters/2/241413.jpg",
    tanjiro: "https://cdn.myanimelist.net/images/characters/6/386735.jpg",
    eren: "https://cdn.myanimelist.net/images/characters/10/216895.jpg",
    deku: "https://cdn.myanimelist.net/images/characters/7/299404.jpg",
    light: "https://cdn.myanimelist.net/images/characters/6/63870.jpg",
    saitama: "https://cdn.myanimelist.net/images/characters/11/294388.jpg",
    edward: "https://cdn.myanimelist.net/images/characters/9/72533.jpg",
    gon: "https://cdn.myanimelist.net/images/characters/11/174517.jpg",
    killua: "https://cdn.myanimelist.net/images/characters/2/327920.jpg",
    ichigo: "https://cdn.myanimelist.net/images/characters/3/512788.jpg",
    usagi: "https://cdn.myanimelist.net/images/characters/4/312776.jpg",
    gojo: "https://cdn.myanimelist.net/images/characters/15/422168.jpg",
    nezuko: "https://cdn.myanimelist.net/images/characters/2/378254.jpg",
    sakura: "https://cdn.myanimelist.net/images/characters/9/69275.jpg",
    natsu: "https://cdn.myanimelist.net/images/characters/15/594274.jpg",
    goku: "https://cdn.myanimelist.net/images/characters/15/72546.jpg",
    "zero-two": "https://cdn.myanimelist.net/images/characters/14/559013.jpg",
    kurapika: "https://cdn.myanimelist.net/images/characters/3/549312.jpg",
    asta: "https://cdn.myanimelist.net/images/characters/8/312836.jpg"
};

const q = (question, answers, correct, character, difficulty, category) =>
    ({ question, answers, correct, character, difficulty, category });

window.togetherPlayQuizQuestions = [
    q("What is Naruto Uzumaki's dream?", ["Become Hokage", "Become a pirate", "Become a Hero", "Become a Titan"], 0, "naruto", "easy", "Naruto"),
    q("Who leads Team 7 when Naruto begins his journey?", ["Jiraiya", "Kakashi Hatake", "Itachi Uchiha", "Minato Namikaze"], 1, "naruto", "easy", "Naruto"),
    q("What is the name of the Nine-Tailed Fox inside Naruto?", ["Shukaku", "Kurama", "Gyuki", "Matatabi"], 1, "naruto", "medium", "Naruto"),
    q("Which clan does Sasuke belong to?", ["Hyuga", "Uchiha", "Senju", "Inuzuka"], 1, "naruto", "easy", "Naruto"),
    q("Who is Naruto's father?", ["Minato Namikaze", "Jiraiya", "Kakashi Hatake", "Hashirama Senju"], 0, "naruto", "medium", "Naruto"),

    q("Who is the captain of the Straw Hat Pirates?", ["Zoro", "Sanji", "Monkey D. Luffy", "Shanks"], 2, "luffy", "easy", "One Piece"),
    q("Which Straw Hat Pirate is a swordsman?", ["Nami", "Usopp", "Zoro", "Chopper"], 2, "luffy", "easy", "One Piece"),
    q("Who serves as the Straw Hats' navigator?", ["Robin", "Nami", "Nico Robin", "Vivi"], 1, "luffy", "easy", "One Piece"),
    q("What sea is famous for its dangerous islands and powerful pirates?", ["The Grand Line", "East Blue", "New World", "Calm Belt"], 0, "luffy", "medium", "One Piece"),
    q("What kind of power does Luffy gain from his Devil Fruit?", ["Fire control", "Rubber body", "Lightning", "Invisibility"], 1, "luffy", "easy", "One Piece"),

    q("Who is the main protagonist of Attack on Titan?", ["Levi", "Armin", "Eren Yeager", "Reiner"], 2, "eren", "easy", "Attack on Titan"),
    q("Which Titan does Eren initially transform into?", ["Colossal Titan", "Armored Titan", "Attack Titan", "Beast Titan"], 2, "eren", "medium", "Attack on Titan"),
    q("Who is known as humanity's strongest soldier?", ["Erwin", "Levi Ackerman", "Jean", "Armin"], 1, "levi", "easy", "Attack on Titan"),
    q("Which wall was breached at the start of the story?", ["Wall Sina", "Wall Rose", "Wall Maria", "Wall Sheena"], 2, "eren", "medium", "Attack on Titan"),
    q("Which military branch fights Titans outside the walls?", ["Military Police", "Garrison", "Survey Corps", "Royal Guard"], 2, "levi", "easy", "Attack on Titan"),

    q("Who is Tanjiro Kamado's younger sister?", ["Kanao", "Nezuko", "Shinobu", "Mitsuri"], 1, "tanjiro", "easy", "Demon Slayer"),
    q("Which breathing style does Tanjiro initially use?", ["Flame", "Water", "Thunder", "Wind"], 1, "tanjiro", "easy", "Demon Slayer"),
    q("Who is the Flame Hashira?", ["Rengoku", "Tengen", "Giyu", "Sanemi"], 0, "tanjiro", "medium", "Demon Slayer"),
    q("What color is Tanjiro's sword?", ["Red", "Blue", "Black", "Yellow"], 2, "tanjiro", "medium", "Demon Slayer"),
    q("Who is the Demon King?", ["Akaza", "Muzan Kibutsuji", "Doma", "Enmu"], 1, "nezuko", "medium", "Demon Slayer"),

    q("What is Izuku Midoriya's hero name?", ["Deku", "Red Riot", "Dynamight", "Ingenium"], 0, "deku", "easy", "My Hero Academia"),
    q("What is Deku's Quirk?", ["Explosion", "Half-Cold Half-Hot", "One For All", "Engine"], 2, "deku", "easy", "My Hero Academia"),
    q("Who is the Symbol of Peace?", ["Endeavor", "Hawks", "All Might", "Best Jeanist"], 2, "deku", "easy", "My Hero Academia"),
    q("What is Bakugo's Quirk?", ["Explosion", "Dark Shadow", "Creation", "Zero Gravity"], 0, "deku", "medium", "My Hero Academia"),
    q("Which school does Deku attend?", ["UA High", "Shiketsu", "Ketsubutsu", "Seiai"], 0, "deku", "easy", "My Hero Academia"),

    q("What object does Light Yagami find?", ["A cursed blade", "A Death Note", "A Dragon Ball", "A Grimoire"], 1, "light", "easy", "Death Note"),
    q("Who is the brilliant detective pursuing Kira?", ["Near", "Mello", "L", "Aiber"], 2, "light", "easy", "Death Note"),
    q("What is the name of the Shinigami who drops the notebook?", ["Rem", "Ryuk", "Sidoh", "Gelus"], 1, "light", "easy", "Death Note"),
    q("What happens when a person's name is written in the notebook?", ["They lose their memory", "They become a Shinigami", "They die", "They gain a power"], 2, "light", "medium", "Death Note"),
    q("What alias does Light use?", ["Kira", "Zero", "Mello", "N"], 0, "light", "easy", "Death Note"),

    q("What is Saitama's most noticeable physical feature?", ["Long hair", "A scar", "He is bald", "Red eyes"], 2, "saitama", "easy", "One-Punch Man"),
    q("Who is Saitama's cyborg disciple?", ["King", "Genos", "Mumen Rider", "Bang"], 1, "saitama", "easy", "One-Punch Man"),
    q("Which organization ranks heroes?", ["Hero Association", "Monster Association", "Justice League", "Hero Guild"], 0, "saitama", "medium", "One-Punch Man"),
    q("Who is the powerful alien villain in the sequel movie?", ["Garou", "Boros", "Speed-o'-Sound Sonic", "Deep Sea King"], 1, "saitama", "medium", "One-Punch Man"),
    q("What is Saitama's famous training routine?", ["100 push-ups, sit-ups, squats and 10 km", "1000 laps", "One hour of meditation", "Lift a mountain"], 0, "saitama", "medium", "One-Punch Man"),

    q("Who is the youngest Elric brother?", ["Alphonse", "Edward", "Roy", "Maes"], 1, "edward", "easy", "Fullmetal Alchemist"),
    q("Where is Alphonse's soul bound?", ["A sword", "A suit of armor", "A book", "A ring"], 1, "edward", "easy", "Fullmetal Alchemist"),
    q("What principle governs alchemy?", ["Equivalent Exchange", "The Golden Rule", "Soul Bond", "Power of Friendship"], 0, "edward", "medium", "Fullmetal Alchemist"),
    q("Which homunculus represents Pride?", ["Envy", "Selim Bradley", "Gluttony", "Lust"], 1, "edward", "hard", "Fullmetal Alchemist"),
    q("What country do the Elric brothers live in?", ["Xing", "Amestris", "Drachma", "Creta"], 1, "edward", "medium", "Fullmetal Alchemist"),

    q("What power system is used in Hunter x Hunter?", ["Chakra", "Nen", "Quirk", "Ki"], 1, "gon", "easy", "Hunter x Hunter"),
    q("Which clan does Kurapika belong to?", ["Zoldyck", "Kurta", "Nostrade", "Ryodan"], 1, "kurapika", "medium", "Hunter x Hunter"),
    q("Who is a magician and dangerous Nen user?", ["Hisoka", "Leorio", "Biscuit", "Wing"], 0, "gon", "medium", "Hunter x Hunter"),
    q("What test do aspiring Hunters take?", ["The Hunter Exam", "The Provisional Exam", "The Chimera Trial", "The Phantom Test"], 0, "gon", "easy", "Hunter x Hunter"),
    q("Which family does Killua come from?", ["Freecss", "Zoldyck", "Kurta", "Nostrade"], 1, "killua", "easy", "Hunter x Hunter"),

    q("What type of warrior is Ichigo Kurosaki?", ["A Titan", "A Soul Reaper", "A Ninja", "A Hero"], 1, "ichigo", "easy", "Bleach"),
    q("What is the name of Ichigo's inner Zanpakuto spirit?", ["Zangetsu", "Senbonzakura", "Ryujin Jakka", "Sode no Shirayuki"], 0, "ichigo", "medium", "Bleach"),
    q("What is a Soul Reaper's final release called?", ["Bankai", "Shikai", "Resurreccion", "Kamehameha"], 0, "ichigo", "medium", "Bleach"),
    q("Which city is where Soul Reapers reside?", ["Soul Society", "Seireitei", "Hueco Mundo", "Karakura"], 0, "ichigo", "medium", "Bleach"),
    q("Who is Renji's Zanpakuto?", ["Zabimaru", "Zangetsu", "Benihime", "Hyorinmaru"], 0, "ichigo", "hard", "Bleach"),

    q("Who is the main heroine of Sailor Moon?", ["Usagi Tsukino", "Rei Hino", "Ami Mizuno", "Makoto Kino"], 0, "usagi", "easy", "Sailor Moon"),
    q("What is Tuxedo Mask's civilian name?", ["Mamoru Chiba", "Seiya Kou", "Haruka Tenoh", "Motoki Furuhata"], 0, "usagi", "medium", "Sailor Moon"),
    q("Which Sailor Guardian represents Mercury?", ["Ami Mizuno", "Rei Hino", "Makoto Kino", "Minako Aino"], 0, "usagi", "medium", "Sailor Moon"),
    q("What phrase activates Sailor Moon's transformation?", ["Moon Prism Power", "Moon Crystal Power", "Silver Crystal", "Starlight Power"], 0, "usagi", "easy", "Sailor Moon"),
    q("What is the name of Usagi's talking cat?", ["Artemis", "Luna", "Diana", "Kyuubey"], 1, "usagi", "easy", "Sailor Moon"),

    q("Who is the main protagonist of Jujutsu Kaisen?", ["Megumi Fushiguro", "Yuji Itadori", "Toge Inumaki", "Kento Nanami"], 1, "gojo", "easy", "Jujutsu Kaisen"),
    q("Who is the King of Curses?", ["Mahito", "Sukuna", "Jogo", "Choso"], 1, "gojo", "easy", "Jujutsu Kaisen"),
    q("Who is the strongest Jujutsu sorcerer?", ["Nanami", "Gojo", "Geto", "Todo"], 1, "gojo", "easy", "Jujutsu Kaisen"),
    q("What is cursed energy used for?", ["Cooking", "Jujutsu techniques", "Flying", "Time travel"], 1, "gojo", "medium", "Jujutsu Kaisen"),
    q("Which shikigami does Megumi commonly summon?", ["Nue", "Kitsune", "Dragon", "Phoenix"], 0, "gojo", "hard", "Jujutsu Kaisen"),

    q("Who is the fire Dragon Slayer in Fairy Tail?", ["Gray", "Natsu Dragneel", "Gajeel", "Laxus"], 1, "natsu", "easy", "Fairy Tail"),
    q("Which Fairy Tail mage can summon celestial spirits?", ["Erza", "Lucy", "Mirajane", "Juvia"], 1, "natsu", "easy", "Fairy Tail"),
    q("What is the name of Fairy Tail's guild?", ["Fairy Tail", "Sabertooth", "Lamia Scale", "Blue Pegasus"], 0, "natsu", "easy", "Fairy Tail"),
    q("What kind of creature is Happy?", ["A dragon", "An Exceed", "A demon", "A spirit"], 1, "natsu", "medium", "Fairy Tail"),
    q("Which mage is famous for requipping armor?", ["Erza Scarlet", "Cana Alberona", "Juvia Lockser", "Wendy Marvel"], 0, "natsu", "medium", "Fairy Tail"),

    q("What race is Goku?", ["Human", "Saiyan", "Namekian", "Android"], 1, "goku", "easy", "Dragon Ball"),
    q("Who is the prince of all Saiyans?", ["Piccolo", "Vegeta", "Broly", "Trunks"], 1, "goku", "easy", "Dragon Ball"),
    q("What objects grant wishes when gathered?", ["Dragon Balls", "Chaos Emeralds", "Holy Grails", "Death Notes"], 0, "goku", "easy", "Dragon Ball"),
    q("What technique combines two fighters?", ["Fusion", "Hakuda", "Nen", "Quirk"], 0, "goku", "medium", "Dragon Ball"),
    q("Who is the tyrant Goku first defeats on Namek?", ["Cell", "Frieza", "Majin Buu", "Beerus"], 1, "goku", "medium", "Dragon Ball"),

    q("Who is the female protagonist of Darling in the Franxx?", ["Ichigo", "Zero Two", "Ikuno", "Miku"], 1, "zero-two", "easy", "Darling in the Franxx"),
    q("What is Hiro's role beside Zero Two?", ["Pilot", "Doctor", "Commander", "Engineer"], 0, "zero-two", "easy", "Darling in the Franxx"),
    q("What do the pilots operate?", ["Franxx", "Titans", "Mechas", "Gundams"], 0, "zero-two", "medium", "Darling in the Franxx"),
    q("What creatures threaten the Plantation?", ["Klaxosaurs", "Titans", "Hollows", "Kaiju"], 0, "zero-two", "medium", "Darling in the Franxx"),
    q("What are the two pilot roles called?", ["Stamen and Pistil", "Shinobi and Samurai", "Soul and Reaper", "Hero and Sidekick"], 0, "zero-two", "medium", "Darling in the Franxx"),

    q("What power does Asta lack at first?", ["Magic", "Strength", "Sword skill", "Speed"], 0, "asta", "easy", "Black Clover"),
    q("Who is Asta's rival and best friend?", ["Yuno", "Luck", "Finral", "Noelle"], 0, "asta", "easy", "Black Clover"),
    q("What object grants a mage their powers?", ["A Grimoire", "A Scroll", "A Crystal", "A Blade"], 0, "asta", "easy", "Black Clover"),
    q("Where does the story take place?", ["Clover Kingdom", "Fire Nation", "Amestris", "Konoha"], 0, "asta", "medium", "Black Clover"),
    q("Which squad does Asta join?", ["Golden Dawn", "Black Bulls", "Silver Eagles", "Crimson Lions"], 1, "asta", "easy", "Black Clover"),

    q("Who becomes a ghoul after an accident?", ["Ken Kaneki", "Touka Kirishima", "Kisho Arima", "Hide"], 0, "light", "easy", "Tokyo Ghoul"),
    q("What drink is commonly served at Anteiku?", ["Tea", "Coffee", "Hot chocolate", "Soda"], 1, "light", "medium", "Tokyo Ghoul"),
    q("Which organization hunts ghouls?", ["CCG", "Survey Corps", "Hero Association", "Soul Society"], 0, "light", "medium", "Tokyo Ghoul"),
    q("Who is a waitress at Anteiku?", ["Touka Kirishima", "Rize Kamishiro", "Juuzou Suzuya", "Akira Mado"], 0, "light", "medium", "Tokyo Ghoul"),
    q("What is the name of Kaneki's ghoul café?", ["Anteiku", "Re:", "Helter Skelter", "HySy ArtMask"], 0, "light", "medium", "Tokyo Ghoul"),

    q("Who is the short volleyball player in Haikyuu?", ["Kageyama", "Hinata", "Tanaka", "Tsukishima"], 1, "gon", "easy", "Haikyuu"),
    q("Who is Hinata's setter?", ["Sugawara", "Daichi", "Kageyama", "Nishinoya"], 2, "gon", "easy", "Haikyuu"),
    q("Which school does the main team represent?", ["Karasuno", "Nekoma", "Aoba Johsai", "Fukurodani"], 0, "gon", "easy", "Haikyuu"),
    q("Who is Karasuno's libero?", ["Nishinoya", "Tanaka", "Tsukishima", "Asahi"], 0, "gon", "medium", "Haikyuu"),
    q("Who is Karasuno's captain?", ["Daichi Sawamura", "Kageyama", "Hinata", "Sugawara"], 0, "gon", "medium", "Haikyuu"),

    q("Who is the main heroine of Spirited Away?", ["Chihiro", "San", "Kiki", "Satsuki"], 0, "naruto", "easy", "Spirited Away"),
    q("Who is the mysterious masked spirit?", ["Haku", "No-Face", "Kamaji", "Boh"], 1, "naruto", "easy", "Spirited Away"),
    q("Where does Chihiro work?", ["A bathhouse", "A bakery", "A school", "A castle"], 0, "naruto", "easy", "Spirited Away"),
    q("What is Haku's true form?", ["A dragon", "A wolf", "A cat", "A fox"], 0, "naruto", "medium", "Spirited Away"),
    q("Who runs the bathhouse?", ["Yubaba", "Zeniba", "Lin", "Chihiro"], 0, "naruto", "medium", "Spirited Away"),

    q("Who is the male lead in Your Name?", ["Taki Tachibana", "Mitsuha Miyamizu", "Okudera", "Tsukasa"], 0, "naruto", "easy", "Your Name"),
    q("Who is the female lead in Your Name?", ["Mitsuha Miyamizu", "Sayaka", "Yotsuha", "Hitoha"], 0, "naruto", "easy", "Your Name"),
    q("What celestial object appears in the story?", ["A comet", "A moon", "A meteor", "A black hole"], 0, "naruto", "medium", "Your Name"),
    q("What supernatural event happens to Taki and Mitsuha?", ["They swap bodies", "They time travel", "They become spirits", "They lose their memories"], 0, "naruto", "easy", "Your Name"),
    q("What color is the ritual cord Mitsuha wears?", ["Red", "Blue", "Green", "Yellow"], 0, "naruto", "hard", "Your Name")
];
