// UI text in English (default), Gujarati and Hindi.
var I18N = {
    en: {
        name: 'English',
        cats: {
            all: 'All channels', fav: 'Favourites', news: 'News', serials: 'Serials', cartoons: 'Cartoons',
            movies: 'Movies', music: 'Music', infotainment: 'Infotainment', devotional: 'Devotional',
            business: 'Business', sports: 'Sports', others: 'Others'
        },
        langs: { gu: 'Gujarati', hi: 'Hindi', en: 'English' },
        short: { gu: 'GU', hi: 'HI', en: 'EN' },
        loading: 'Loading…',
        skip: 'Not playing right now, moving on…',
        allDead: 'No channel is playing. Check the internet.',
        noChannel: 'No channel {n}',
        exitAgain: 'Press BACK again to exit',
        tapSound: '🔇 Tap the screen for sound',
        favAdded: '★ Added to Favourites',
        favRemoved: 'Removed from Favourites',
        favEmpty: 'No favourites yet. Press ★ on a channel to add it.',
        hintTv: '▲▼ choose · OK watch · ◀ ▶ group · YELLOW ★ · RED language',
        hintClick: 'Click a channel · ◀ ▶ group · ☆ favourite · ✕ close',
        hintTap: 'Tap a channel · ◀ ▶ group · ☆ favourite · ✕ close',
        list: '☰ List',
        langSet: 'Language: English'
    },
    gu: {
        name: 'ગુજરાતી',
        cats: {
            all: 'બધી ચેનલ', fav: 'મનપસંદ', news: 'સમાચાર', serials: 'સિરિયલ', cartoons: 'કાર્ટૂન',
            movies: 'ફિલ્મો', music: 'સંગીત', infotainment: 'જાણકારી', devotional: 'ભક્તિ',
            business: 'બિઝનેસ', sports: 'રમતગમત', others: 'અન્ય'
        },
        langs: { gu: 'ગુજરાતી', hi: 'હિન્દી', en: 'અંગ્રેજી' },
        short: { gu: 'ગુ', hi: 'હિ', en: 'EN' },
        loading: 'લોડ થાય છે…',
        skip: 'આ channel અત્યારે ચાલતી નથી, આગળ જાઉં છું…',
        allDead: 'કોઈ channel ચાલતી નથી. Internet તપાસો.',
        noChannel: 'ચેનલ {n} નથી',
        exitAgain: 'ફરી BACK દબાવો તો app બંધ થશે',
        tapSound: '🔇 અવાજ માટે screen પર tap કરો',
        favAdded: '★ મનપસંદમાં ઉમેરી',
        favRemoved: 'મનપસંદમાંથી કાઢી',
        favEmpty: 'હજી કોઈ મનપસંદ નથી. Channel પર ★ દબાવો.',
        hintTv: '▲▼ પસંદ · OK જુઓ · ◀ ▶ group · પીળું ★ · લાલ ભાષા',
        hintClick: 'ચેનલ પર click કરો · ◀ ▶ group · ☆ મનપસંદ · ✕ બંધ',
        hintTap: 'ચેનલ પર tap કરો · ◀ ▶ group · ☆ મનપસંદ · ✕ બંધ',
        list: '☰ યાદી',
        langSet: 'ભાષા: ગુજરાતી'
    },
    hi: {
        name: 'हिन्दी',
        cats: {
            all: 'सभी चैनल', fav: 'पसंदीदा', news: 'समाचार', serials: 'सीरियल', cartoons: 'कार्टून',
            movies: 'फ़िल्में', music: 'संगीत', infotainment: 'जानकारी', devotional: 'भक्ति',
            business: 'बिज़नेस', sports: 'खेल', others: 'अन्य'
        },
        langs: { gu: 'गुजराती', hi: 'हिन्दी', en: 'अंग्रेज़ी' },
        short: { gu: 'गु', hi: 'हि', en: 'EN' },
        loading: 'लोड हो रहा है…',
        skip: 'यह चैनल अभी नहीं चल रहा, आगे जा रहे हैं…',
        allDead: 'कोई चैनल नहीं चल रहा. इंटरनेट जाँचें.',
        noChannel: 'चैनल {n} नहीं है',
        exitAgain: 'बंद करने के लिए फिर BACK दबाएँ',
        tapSound: '🔇 आवाज़ के लिए स्क्रीन पर टैप करें',
        favAdded: '★ पसंदीदा में जोड़ा',
        favRemoved: 'पसंदीदा से हटाया',
        favEmpty: 'अभी कोई पसंदीदा नहीं. चैनल पर ★ दबाएँ.',
        hintTv: '▲▼ चुनें · OK देखें · ◀ ▶ ग्रुप · पीला ★ · लाल भाषा',
        hintClick: 'चैनल पर क्लिक करें · ◀ ▶ ग्रुप · ☆ पसंदीदा · ✕ बंद',
        hintTap: 'चैनल पर टैप करें · ◀ ▶ ग्रुप · ☆ पसंदीदा · ✕ बंद',
        list: '☰ सूची',
        langSet: 'भाषा: हिन्दी'
    }
};
var UI_LANGS = ['en', 'gu', 'hi'];
