import { useSyncExternalStore } from "react";
import type { Announcement, AppNotification, Course, PlanItem } from "./store";

/**
 * Three languages for Biiftu Music Center.
 * Afaan Oromoo ("om") is the default for every new visitor.
 * Amharic ("am") and English ("en") are one tap away in the top bar,
 * and the choice is remembered in localStorage.
 */
export type Lang = "om" | "am" | "en";
export const LANG_KEY = "biiftu-lang";
export const DEFAULT_LANG: Lang = "om";

export const LANGUAGES: { code: Lang; label: string; short: string }[] = [
  { code: "om", label: "Afaan Oromoo", short: "OM" },
  { code: "am", label: "አማርኛ", short: "አማ" },
  { code: "en", label: "English", short: "EN" },
];

const dict = {
  // Header / nav / footer
  "nav.home": { om: "Fuula Jalqabaa", am: "መነሻ", en: "Home" },
  "nav.about": { om: "Waa'ee Keenya", am: "ስለ እኛ", en: "About" },
  "nav.courses": { om: "Koorsiiwwan", am: "ትምህርቶች", en: "Courses" },
  "nav.announcements": { om: "Beeksisawwan", am: "ማስታወቂያዎች", en: "Announcements" },
  "nav.contact": { om: "Nu Quunnamaa", am: "ያግኙን", en: "Contact" },
  "nav.dashboard": { om: "Daashboordii", am: "ዳሽቦርድ", en: "Dashboard" },
  "nav.register": { om: "Galmaa'i", am: "ይመዝገቡ", en: "Register" },
  "nav.signIn": { om: "Seeni", am: "ይግቡ", en: "Sign in" },
  "nav.signOut": { om: "Ba'i", am: "ውጣ", en: "Sign out" },
  "nav.menu": { om: "Menyuu", am: "ምናሌ", en: "Menu" },
  "lang.label": { om: "Afaan filadhu", am: "ቋንቋ ይምረጡ", en: "Choose language" },
  "theme.toDark": {
    om: "Gara haala dukkanaatti jijjiiri",
    am: "ወደ ጨለማ ሁኔታ ቀይር",
    en: "Switch to dark mode",
  },
  "theme.toBright": {
    om: "Gara haala ifaatti jijjiiri",
    am: "ወደ ብርሃን ሁኔታ ቀይር",
    en: "Switch to bright mode",
  },
  "theme.dark": { om: "Haala dukkanaa", am: "ጨለማ ሁኔታ", en: "Dark mode" },
  "theme.bright": { om: "Haala ifaa", am: "ብርሃን ሁኔታ", en: "Bright mode" },
  "palette.title": { om: "Halluu filadhu", am: "ቀለም ይምረጡ", en: "Choose colour theme" },
  "palette.gold": { om: "Warqee Biiftu", am: "የቢፍቱ ወርቅ", en: "Biiftu Gold" },
  "palette.emerald": { om: "Magariisa", am: "አረንጓዴ", en: "Emerald" },
  "palette.midnight": { om: "Cuquliisa Halkanii", am: "የሌሊት ሰማያዊ", en: "Midnight Blue" },
  "palette.earth": { om: "Lafa fi Samii", am: "ምድር እና ሰማይ", en: "Earth & Sky" },
  "palette.steel": { om: "Cuquliisa Sibiilaa", am: "የብረት ሰማያዊ", en: "Steel Blue" },
  "logo.alt": {
    om: "Alaabaa Giddugala Muuziqaa Biiftu",
    am: "የቢፍቱ ሙዚቃ ማዕከል አርማ",
    en: "Biiftu Music Center logo",
  },
  "footer.centre": {
    om: "Giddugala Muuziqaa fi Leenjii",
    am: "የሙዚቃ እና የሥልጠና ማዕከል",
    en: "Music and training centre",
  },
  "footer.tagline": {
    om: "Baradhu, shaakali, sagalee qulqulluu uumi.",
    am: "ይማሩ፣ ይለማመዱ፣ ጥራት ያለው ድምፅ ይፍጠሩ።",
    en: "Learn, practise and make quality sound.",
  },
  "footer.visitUs": { om: "Nu Daawwadhu", am: "ይጎብኙን", en: "Visit us" },
  location: {
    om: "Dambi Doolloo, Oromiyaa, Itoophiyaa",
    am: "ደምቢ ዶሎ፣ ኦሮሚያ፣ ኢትዮጵያ",
    en: "Dembi Dollo, Oromia, Ethiopia",
  },
  "footer.openHours": {
    om: "Wiixata – Sanbata banaa",
    am: "ከሰኞ እስከ ቅዳሜ ክፍት ነው",
    en: "Open Monday – Saturday",
  },
  "footer.pages": { om: "Fuulawwan", am: "ገጾች", en: "Pages" },
  "footer.rights": {
    om: "© 2026 Giddugala Muuziqaa Biiftu. Mirgi hundi eegamaadha.",
    am: "© 2026 የቢፍቱ ሙዚቃ ማዕከል። መብቱ በሕግ የተጠበቀ ነው።",
    en: "© 2026 Biiftu Music Center. All rights reserved.",
  },

  // Home / hero / about
  "hero.subtitle": {
    om: "Giddugala muuziqaa fi leenjii Dambi Doolloo, Oromiyaa, Itoophiyaa keessatti. Baradhu, shaakali, sagalee qulqulluu uumi.",
    am: "በደምቢ ዶሎ፣ ኦሮሚያ፣ ኢትዮጵያ የሚገኝ የሙዚቃ እና የሥልጠና ማዕከል። ይማሩ፣ ይለማመዱ፣ ጥራት ያለው ድምፅ ይፍጠሩ።",
    en: "Music and training centre in Dembi Dollo, Oromia, Ethiopia. Learn, practise and make quality sound.",
  },
  "hero.fact": {
    om: "Kiyiboordii, gitaaraa fi sagalee ji'aan Birrii 1,000 irraa eegala. Wiixata–Sanbata banaa.",
    am: "ኪቦርድ፣ ጊታር እና ድምፅ በወር ከ1,000 ብር ይጀምራል። ሰኞ–ቅዳሜ ክፍት ነው።",
    en: "Keyboard, guitar and voice from 1,000 ETB a month. Open Monday to Saturday.",
  },
  "hero.seeCourses": { om: "Koorsiiwwan ilaali", am: "ትምህርቶችን ይመልከቱ", en: "See courses" },
  "hero.registerNow": { om: "Amma galmaa'i", am: "አሁን ይመዝገቡ", en: "Register now" },
  "about.eyebrow": { om: "Waa'ee keenya", am: "ስለ እኛ", en: "About us" },
  "about.title": {
    om: "Dambi Doolloo keessatti mana muuziqaa",
    am: "በደምቢ ዶሎ የሙዚቃ ቤት",
    en: "A home for music in Dembi Dollo",
  },
  "about.p1": {
    om: "Biiftuun jechuun “aduu” jechuudha. Muuziqaan magaalaa keenya keessatti akka ifu barbaanna. Kiyiboordii, gitaaraa, sagalee fi qindeessuu muuziqaa barsiisna; meeshaalee sagalee ayyaana keessaniifis ni kireessina.",
    am: "ቢፍቱ ማለት “ፀሐይ” ማለት ነው። ሙዚቃ በከተማችን እንዲበራ እንፈልጋለን። ኪቦርድ፣ ጊታር፣ ድምፅ እና የሙዚቃ ዝግጅት እናስተምራለን፤ ለዝግጅቶችዎ የድምፅ መሣሪያዎችንም እናከራያለን።",
    en: "Biiftu means “sun”. We want music to shine in our town. We teach keyboard, guitar, voice and music arrangement, and we rent sound equipment for your events.",
  },
  "about.p2": {
    om: "Kun marsaa barattootaa keenya kan jalqabaati. Barsiisonni keenya barataa tokko tokko tarkaanfii tarkaanfiin ni gargaaru.",
    am: "ይህ የመጀመሪያ የትምህርት ዙራችን ነው። አስተማሪዎቻችን እያንዳንዱን ተማሪ ደረጃ በደረጃ ይረዳሉ።",
    en: "This is our first round of students. Our teachers help every student step by step.",
  },
  "about.p3": {
    om: "Kiyiboordii, gitaaraa, leenjii sagalee fi miiksarii / qindeessuu muuziqaa barsiisna. Meeshaalee muuziqaa fi meeshaalee sagalees ni kireessina. Barnoonni saaksofoonii fi afaan Ingilizii dhiyootti ni dhufu.",
    am: "ኪቦርድ፣ ጊታር፣ የድምፅ ሥልጠና እና ሚክሰር / የሙዚቃ ዝግጅት እናስተምራለን። መሣሪያዎችን እና የድምፅ መሣሪያዎችንም እናከራያለን። የሳክሶፎን እና የእንግሊዝኛ ትምህርቶች በቅርቡ ይመጣሉ።",
    en: "We teach keyboard, guitar, vocal training and mixer / music arrangement. We also rent instruments and sound equipment. Saxophone and English language classes are coming soon.",
  },
  "about.imageAlt": {
    om: "Barsiisaa fi barataan Giddugala Muuziqaa Biiftuutti waliin muuziqaa hojjetan",
    am: "በቢፍቱ ሙዚቃ ማዕከል አስተማሪ እና ተማሪ አብረው ሙዚቃ ሲሰሩ",
    en: "A teacher and student making music together at Biiftu Music Center",
  },
  "quote.text": {
    om: "Bakka jechi dadhabetti, muuziqaan ni dubbata.",
    am: "ቃላት በሚያቅታቸው ቦታ፣ ሙዚቃ ትናገራለች።",
    en: "Where words fail, music speaks.",
  },

  // Courses
  "courses.eyebrow": { om: "Waan kenninu", am: "የምንሰጠው", en: "What we offer" },
  "courses.title": { om: "Tajaajilawwan Keenya", am: "አገልግሎቶቻችን", en: "Our Services" },
  "courses.comingSoon": { om: "Dhiyootti ni dhufa", am: "በቅርቡ ይመጣል", en: "Coming soon" },
  "courses.enquire": { om: "Gaafadhu", am: "ይጠይቁ", en: "Enquire" },
  "courses.register": { om: "Galmaa'i", am: "ይመዝገቡ", en: "Register" },
  "course.keyboard.name": { om: "Kiyiboordii", am: "ኪቦርድ", en: "Keyboard" },
  "course.guitar.name": { om: "Gitaaraa", am: "ጊታር", en: "Guitar" },
  "course.vocal.name": { om: "Leenjii Sagalee", am: "የድምፅ ሥልጠና", en: "Vocal training" },
  "course.mixer.name": {
    om: "Miiksarii / Qindeessuu Muuziqaa",
    am: "ሚክሰር / የሙዚቃ ዝግጅት",
    en: "Mixer / music arrangement",
  },
  "course.rental.name": {
    om: "Kireeffannaa Meeshaa Muuziqaa",
    am: "የመሣሪያ ኪራይ",
    en: "Instrument rental",
  },
  "course.sax.name": { om: "Saaksofoonii", am: "ሳክሶፎን", en: "Saxophone" },
  "course.english.name": { om: "Afaan Ingilizii", am: "የእንግሊዝኛ ቋንቋ", en: "English language" },
  "course.keyboard.price": {
    om: "Ji'aan Birrii 1,000 ji'a 6f, yookiin ji'aan Birrii 2,000 ji'a 3f (saffisaan xumuruu)",
    am: "በወር 1,000 ብር ለ6 ወራት፣ ወይም በወር 2,000 ብር ለ3 ወራት (በፍጥነት መጨረስ)",
    en: "1,000 ETB/month for 6 months, or 2,000 ETB/month for 3 months (fast-track)",
  },
  "course.guitar.price": { om: "Ji'aan Birrii 1,000", am: "በወር 1,000 ብር", en: "1,000 ETB/month" },
  "course.vocal.price": { om: "Ji'aan Birrii 1,000", am: "በወር 1,000 ብር", en: "1,000 ETB/month" },
  "course.mixer.price": {
    om: "Birrii 1,000, ji'a 1",
    am: "1,000 ብር፣ 1 ወር",
    en: "1,000 ETB, 1 month",
  },
  "course.rental.price": {
    om: "Paakeejii guutuu guyyaa tokkoof Birrii 6,000, waaree booda qofa Birrii 3,500",
    am: "ሙሉ ፓኬጅ ለአንድ ቀን 6,000 ብር፣ ከሰዓት በኋላ ብቻ 3,500 ብር",
    en: "Full package 6,000 ETB for one day, afternoon only 3,500 ETB",
  },
  "course.sax.price": { om: "Dhiyootti ni dhufa", am: "በቅርቡ ይመጣል", en: "Coming soon" },
  "course.english.price": { om: "Dhiyootti ni dhufa", am: "በቅርቡ ይመጣል", en: "Coming soon" },
  "course.keyboard.duration": {
    om: "Ji'a 6 (yookiin ji'a 3 saffisaan)",
    am: "6 ወራት (ወይም 3 ወራት በፍጥነት)",
    en: "6 months (or 3 months fast-track)",
  },
  "course.guitar.duration": { om: "Ji'a ji'aan", am: "በየወሩ", en: "Monthly" },
  "course.vocal.duration": { om: "Ji'a ji'aan", am: "በየወሩ", en: "Monthly" },
  "course.mixer.duration": { om: "Ji'a 1", am: "1 ወር", en: "1 month" },
  "course.rental.duration": {
    om: "Guyyaa tokko / waaree booda",
    am: "አንድ ቀን / ከሰዓት በኋላ",
    en: "One day / afternoon",
  },
  "course.sax.duration": { om: "—", am: "—", en: "—" },
  "course.english.duration": { om: "—", am: "—", en: "—" },

  // Announcements
  "ann.eyebrow": { om: "Kan Haaraa", am: "የቅርብ ጊዜ", en: "Latest" },
  "ann.title": { om: "Beeksisawwan", am: "ማስታወቂያዎች", en: "Announcements" },
  "ann.graduations": { om: "Eebba Barattootaa", am: "ምረቃዎች", en: "Graduations" },
  "ann.news": { om: "Oduu", am: "ዜና", en: "News" },
  "ann.noGraduates": {
    om: "Ammaaf barattoonni eebbifaman hin jiran — beeksisni eebbaa keenya kan jalqabaa asitti mul'ata.",
    am: "እስካሁን የተመረቁ የሉም — የመጀመሪያ የምረቃ ማስታወቂያዎቻችን እዚህ ይታያሉ።",
    en: "No graduates yet — our first graduation announcements will appear here.",
  },
  "ann.noNews": { om: "Ammaaf oduun hin jiru.", am: "እስካሁን ዜና የለም።", en: "No news yet." },
  "ann.seedTitle": {
    om: "Marsaa jalqabaatti baga nagaan dhuftan",
    am: "ወደ መጀመሪያ ዙራችን እንኳን በደህና መጡ",
    en: "Welcome to our first round",
  },
  "ann.seedBody": {
    om: "Barnoonni marsaa jalqabaa keenyaa eegaleera. Barattoota haaraa hundatti baga nagaan dhuftan!",
    am: "የመጀመሪያ ዙር ትምህርታችን ጀምሯል። ለአዳዲስ ተማሪዎች ሁሉ እንኳን በደህና መጣችሁ!",
    en: "Classes for our first round have started. Welcome to all new students!",
  },
  "role.admin": { om: "Bulchaa", am: "አስተዳዳሪ", en: "Admin" },
  "role.teacher": { om: "Barsiisaa", am: "አስተማሪ", en: "Teacher" },
  "role.student": { om: "Barataa", am: "ተማሪ", en: "Student" },

  // Need quality sound + contact
  "sound.title": {
    om: "Sagalee Qulqulluu Barbaaddaa?",
    am: "ጥራት ያለው ድምፅ ይፈልጋሉ?",
    en: "Need Quality Sound?",
  },
  "sound.body": {
    om: "Paakeejii sagalee guutuu keenya cidha, waldaa yookiin ayyaana keessaniif kireeffadhaa. Guyyaa guutuu Birrii 6,000, waaree booda qofa Birrii 3,500.",
    am: "ሙሉ የድምፅ ፓኬጃችንን ለሠርግ፣ ለቤተ ክርስቲያን ወይም ለዝግጅትዎ ይከራዩ። ሙሉ ቀን 6,000 ብር፣ ከሰዓት በኋላ ብቻ 3,500 ብር።",
    en: "Rent our full sound package for your wedding, church or event. Full day 6,000 ETB, afternoon only 3,500 ETB.",
  },
  "sound.contactUs": { om: "Nu quunnamaa", am: "ያግኙን", en: "Contact us" },
  "contact.eyebrow": { om: "Quunnamtii", am: "ያግኙን", en: "Contact" },
  "contact.title": { om: "Nu Quunnamaa", am: "ያግኙን", en: "Get in Touch" },
  "contact.address": { om: "Teessoo", am: "አድራሻ", en: "Address" },
  "contact.open": { om: "Banaa", am: "ክፍት", en: "Open" },
  "contact.hours": { om: "Wiixata – Sanbata", am: "ሰኞ – ቅዳሜ", en: "Monday – Saturday" },
  "contact.thanks": { om: "Galatoomaa!", am: "አመሰግናለሁ!", en: "Thank you!" },
  "contact.demoNote": {
    om: "Kun unka yaaliiti. Maaloo giddugala keenyaas daawwadhaa.",
    am: "ይህ የሙከራ ቅጽ ነው። እባክዎ ማዕከላችንንም ይጎብኙ።",
    en: "This is a demo form. Please also visit us at the centre.",
  },
  "contact.yourName": { om: "Maqaa kee", am: "ስምዎ", en: "Your name" },
  "contact.phoneOrEmail": {
    om: "Bilbila yookiin imeelii",
    am: "ስልክ ወይም ኢሜይል",
    en: "Phone or email",
  },
  "contact.yourMessage": { om: "Ergaa kee", am: "መልእክትዎ", en: "Your message" },
  "contact.send": { om: "Ergi", am: "ላክ", en: "Send" },

  // Sign in / register
  "signin.eyebrow": { om: "Baga nagaan deebite", am: "እንኳን በደህና ተመለሱ", en: "Welcome back" },
  "signin.title": { om: "Seeni", am: "ይግቡ", en: "Sign in" },
  "form.email": { om: "Imeelii", am: "ኢሜይል", en: "Email" },
  "form.password": { om: "Jecha Icciitii", am: "የይለፍ ቃል", en: "Password" },
  "signin.wrong": {
    om: "Imeeliin yookiin jechi icciitii dogoggora.",
    am: "ኢሜይሉ ወይም የይለፍ ቃሉ የተሳሳተ ነው።",
    en: "Wrong email or password.",
  },
  "signin.newStudent": { om: "Barataa haaraa dha?", am: "አዲስ ተማሪ ነዎት?", en: "New student?" },
  "signin.registerHere": { om: "Asitti galmaa'i", am: "እዚህ ይመዝገቡ", en: "Register here" },
  "register.eyebrow": { om: "Nu waliin ta'i", am: "ይቀላቀሉን", en: "Join us" },
  "register.title": { om: "Galmee Barattootaa", am: "የተማሪ ምዝገባ", en: "Student Registration" },
  "form.fullName": { om: "Maqaa Guutuu", am: "ሙሉ ስም", en: "Full name" },
  "form.phone": { om: "Bilbila", am: "ስልክ", en: "Phone" },
  "form.course": { om: "Koorsii", am: "ትምህርት", en: "Course" },
  "register.chooseCourse": { om: "Koorsii filadhu", am: "ትምህርት ይምረጡ", en: "Choose a course" },
  "register.button": { om: "Galmaa'i", am: "ይመዝገቡ", en: "Register" },
  "error.name": {
    om: "Maaloo maqaa kee guutuu galchi.",
    am: "እባክዎ ሙሉ ስምዎን ያስገቡ።",
    en: "Please enter your full name.",
  },
  "error.email": {
    om: "Maaloo teessoo imeelii sirrii galchi.",
    am: "እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ።",
    en: "Please enter a valid email address.",
  },
  "error.password": {
    om: "Jechi icciitii yoo xiqqaate qubee 6 qabaachuu qaba.",
    am: "የይለፍ ቃሉ ቢያንስ 6 ቁምፊዎች መሆን አለበት።",
    en: "Password must be at least 6 characters.",
  },
  "error.duplicateEmail": {
    om: "Imeeliin kun duraan galmaa'eera. Maaloo seeni.",
    am: "ይህ ኢሜይል አስቀድሞ ተመዝግቧል። እባክዎ ይግቡ።",
    en: "This email is already registered. Please sign in.",
  },
  "error.course": {
    om: "Maaloo koorsii jiru filadhu.",
    am: "እባክዎ የሚገኝ ትምህርት ይምረጡ።",
    en: "Please choose an available course.",
  },

  // Notification bell + notification texts
  "bell.title": { om: "Beeksisawwan", am: "ማሳወቂያዎች", en: "Notifications" },
  "bell.markAllRead": {
    om: "Hundaa akka dubbifameetti mallatteessi",
    am: "ሁሉንም እንደተነበበ ምልክት አድርግ",
    en: "Mark all as read",
  },
  "bell.clearAll": { om: "Hundaa haqi", am: "ሁሉንም አጽዳ", en: "Clear all" },
  "bell.empty": {
    om: "Ammaaf beeksisni hin jiru.",
    am: "እስካሁን ማሳወቂያ የለም።",
    en: "No notifications yet.",
  },
  "bell.delete": { om: "Haqi", am: "ሰርዝ", en: "Delete" },
  "bell.deleteOne": {
    om: "Beeksisa haqi: {title}",
    am: "ማሳወቂያ ሰርዝ፦ {title}",
    en: "Delete notification: {title}",
  },
  "bell.unread": { om: "Hin dubbifamne", am: "ያልተነበበ", en: "Unread" },
  "notif.welcomeTitle": {
    om: "Gara Biiftuutti baga nagaan dhufte",
    am: "ወደ ቢፍቱ እንኳን በደህና መጡ",
    en: "Welcome to Biiftu",
  },
  "notif.welcomeStudent": {
    om: "Marsaa jalqabaa keenyaatti baga nagaan dhufte. Barnoonni eegaleera — sagantaa kee ilaali.",
    am: "ወደ መጀመሪያ ዙራችን እንኳን በደህና መጡ። ትምህርት ጀምሯል — መርሃ ግብርዎን ይመልከቱ።",
    en: "Welcome to our first round. Classes have started — check your schedule.",
  },
  "notif.welcomeTeacher": {
    om: "Marsaa jalqabaa keenyaatti baga nagaan dhufte. Kutaawwan barnootaa kee daashboordii kee keessatti qophaa'aniiru.",
    am: "ወደ መጀመሪያ ዙራችን እንኳን በደህና መጡ። ክፍሎችዎ በዳሽቦርድዎ ውስጥ ዝግጁ ናቸው።",
    en: "Welcome to our first round. Your classes are ready in your dashboard.",
  },
  "notif.welcomeAdmin": {
    om: "Marsaa jalqabaa keenyaatti baga nagaan dhufte. Barnoonni eegaleera.",
    am: "ወደ መጀመሪያ ዙራችን እንኳን በደህና መጡ። ትምህርት ጀምሯል።",
    en: "Welcome to our first round. Classes have started.",
  },
  "notif.welcomeRegistered": {
    om: "Baga nagaan dhufte, {name}! {course}f galmaa'iteetta.",
    am: "እንኳን በደህና መጡ፣ {name}! ለ{course} ተመዝግበዋል።",
    en: "Welcome, {name}! You are registered for {course}.",
  },
  "notif.newRegistrationTitle": { om: "Galmee Haaraa", am: "አዲስ ምዝገባ", en: "New registration" },
  "notif.newRegistrationBody": {
    om: "{name} {course}f galmaa'eera.",
    am: "{name} ለ{course} ተመዝግቧል።",
    en: "{name} registered for {course}.",
  },
  "notif.announcementTitle": {
    om: "Beeksisa haaraa: {title}",
    am: "አዲስ ማስታወቂያ፦ {title}",
    en: "New announcement: {title}",
  },
  "notif.graduationTitle": { om: "Eebba: {title}", am: "ምረቃ፦ {title}", en: "Graduation: {title}" },

  // Dashboard shared
  "dash.eyebrow": { om: "Daashboordii {role}", am: "የ{role} ዳሽቦርድ", en: "{role} dashboard" },
  "dash.welcome": {
    om: "Baga nagaan dhufte, {name}",
    am: "እንኳን በደህና መጡ፣ {name}",
    en: "Welcome, {name}",
  },
  "dash.nothingYet": {
    om: "Ammaaf asitti homtuu hin jiru.",
    am: "እስካሁን እዚህ ምንም የለም።",
    en: "Nothing here yet.",
  },
  "dash.remove": { om: "Haqi", am: "አስወግድ", en: "Remove" },
  "dash.add": { om: "Dabali", am: "ጨምር", en: "Add" },
  "dash.cancel": { om: "Dhiisi", am: "ሰርዝ", en: "Cancel" },
  "dash.edit": { om: "Gulaali", am: "አርትዕ", en: "Edit" },
  "day.Monday": { om: "Wiixata", am: "ሰኞ", en: "Monday" },
  "day.Tuesday": { om: "Kibxata", am: "ማክሰኞ", en: "Tuesday" },
  "day.Wednesday": { om: "Roobii", am: "ረቡዕ", en: "Wednesday" },
  "day.Thursday": { om: "Kamisa", am: "ሐሙስ", en: "Thursday" },
  "day.Friday": { om: "Jimaata", am: "አርብ", en: "Friday" },
  "day.Saturday": { om: "Sanbata", am: "ቅዳሜ", en: "Saturday" },
  "day.Sunday": { om: "Dilbata", am: "እሁድ", en: "Sunday" },
  "plan.note.p1": {
    om: "Iskeelii fi shaakala qubaa",
    am: "ስኬል እና የጣት ልምምድ",
    en: "Scales and finger practice",
  },
  "plan.note.p2": { om: "Sirboota salphaa", am: "ቀላል ዘፈኖች", en: "Simple songs" },
  "plan.note.p3": { om: "Koordiiwwan bu'uuraa", am: "መሰረታዊ ኮርዶች", en: "Basic chords" },
  "plan.note.p4": { om: "Hargansuu fi ho'isuu", am: "መተንፈስ እና ማሞቅ", en: "Breathing and warm-up" },
  "plan.note.p5": { om: "Miiksariitti seensa", am: "ወደ ሚክሰሩ መግቢያ", en: "Intro to the mixer" },

  // Student
  "student.myCourse": { om: "Koorsii koo", am: "ትምህርቴ", en: "My course" },
  "student.sessionsPlanned": {
    om: "Sagantaawwan qophaa'an",
    am: "የታቀዱ ክፍለ ጊዜያት",
    en: "Sessions planned",
  },
  "student.classesAttended": {
    om: "Barnoota irratti argame",
    am: "የተገኘባቸው ትምህርቶች",
    en: "Classes attended",
  },
  "student.classesRecorded": {
    om: "Barnoota galmaa'e",
    am: "የተመዘገቡ ትምህርቶች",
    en: "Classes recorded",
  },
  "student.myCourses": { om: "Koorsiiwwan koo", am: "ትምህርቶቼ", en: "My Courses" },
  "dash.schedule": { om: "Sagantaa", am: "መርሃ ግብር", en: "Schedule" },
  "dash.attendance": { om: "Argama", am: "መገኘት", en: "Attendance" },
  "student.duration": {
    om: "Yeroo: {duration}",
    am: "ቆይታ፦ {duration}",
    en: "Duration: {duration}",
  },
  "student.registered": {
    om: "Galmaa'e: {date}",
    am: "የተመዘገበበት፦ {date}",
    en: "Registered: {date}",
  },
  "student.noCourse": {
    om: "Ammaaf koorsiin hin jiru.",
    am: "እስካሁን ትምህርት የለም።",
    en: "No course yet.",
  },
  "dash.schedulePlanning": {
    om: "Sagantaa / Karoora",
    am: "መርሃ ግብር / እቅድ",
    en: "Schedule / Planning",
  },
  "dash.day": { om: "Guyyaa", am: "ቀን", en: "Day" },
  "dash.time": { om: "Yeroo", am: "ሰዓት", en: "Time" },
  "dash.plan": { om: "Karoora", am: "እቅድ", en: "Plan" },
  "dash.date": { om: "Guyyaa", am: "ቀን", en: "Date" },
  "dash.status": { om: "Haala", am: "ሁኔታ", en: "Status" },
  "student.presentOf": {
    om: "Barnoota {total} keessaa {present} irratti argame",
    am: "ከ{total} ትምህርቶች {present} ላይ ተገኝቷል",
    en: "Present {present} of {total} classes",
  },
  "attendance.present": { om: "Argame", am: "ተገኝቷል", en: "Present" },
  "attendance.absent": { om: "Hin argamne", am: "አልተገኘም", en: "Absent" },

  // Teacher
  "teacher.myClasses": { om: "Kutaawwan koo", am: "ክፍሎቼ", en: "My Classes" },
  "teacher.myStudents": { om: "Barattoota koo", am: "ተማሪዎቼ", en: "My students" },
  "dash.planning": { om: "Karoora", am: "እቅድ", en: "Planning" },
  "dash.demoScheduleNote": {
    om: "Yeroon kun fakkeenya qofa; yeroo dhugaa giddugalichi ni mirkaneessa.",
    am: "እነዚህ ሰዓታት ለምሳሌ ብቻ ናቸው፤ እውነተኛውን ሰዓት ማዕከሉ ያረጋግጣል።",
    en: "These times are examples only; the centre will confirm the real times.",
  },
  "teacher.noClasses": {
    om: "Ammaaf kutaan siif hin ramadamne. Bulchaa gaafadhu.",
    am: "እስካሁን ክፍል አልተመደበልዎትም። አስተዳዳሪውን ይጠይቁ።",
    en: "No classes assigned yet. Ask the admin.",
  },
  "teacher.studentCount": {
    om: "Barattoota {count}",
    am: "{count} ተማሪ(ዎች)",
    en: "{count} student(s)",
  },
  "teacher.markAttendance": {
    om: "Argama mallatteessi",
    am: "መገኘት ምልክት አድርግ",
    en: "Mark attendance",
  },
  "dash.class": { om: "Kutaa", am: "ክፍል", en: "Class" },
  "dash.student": { om: "Barataa", am: "ተማሪ", en: "Student" },
  "teacher.saveAttendance": { om: "Argama olkaa'i", am: "መገኘትን አስቀምጥ", en: "Save attendance" },
  "teacher.attendanceSaved": {
    om: "Argamni olkaa'ameera.",
    am: "መገኘቱ ተቀምጧል።",
    en: "Attendance saved.",
  },
  "dash.planningSchedule": {
    om: "Karoora / Sagantaa",
    am: "እቅድ / መርሃ ግብር",
    en: "Planning / Schedule",
  },
  "dash.whatWeWillDo": { om: "Waan hojjennu", am: "የምንሰራው", en: "What we will do" },

  // Announcement editor
  "annEditor.title": { om: "Beeksisa maxxansi", am: "ማስታወቂያ ለጥፍ", en: "Post announcement" },
  "annEditor.type": { om: "Gosa", am: "ዓይነት", en: "Type" },
  "annEditor.graduation": {
    om: "Beeksisa eebbaa",
    am: "የምረቃ ማስታወቂያ",
    en: "Graduation announcement",
  },
  "annEditor.general": { om: "Oduu waliigalaa", am: "አጠቃላይ ዜና", en: "General news" },
  "annEditor.titleField": { om: "Mata duree", am: "ርዕስ", en: "Title" },
  "annEditor.message": { om: "Ergaa", am: "መልእክት", en: "Message" },
  "annEditor.post": { om: "Maxxansi", am: "ለጥፍ", en: "Post" },
  "annKind.graduation": { om: "Eebba", am: "ምረቃ", en: "graduation" },
  "annKind.general": { om: "Waliigalaa", am: "አጠቃላይ", en: "general" },

  // Admin
  "admin.students": { om: "Barattoota", am: "ተማሪዎች", en: "Students" },
  "admin.teachers": { om: "Barsiisota", am: "አስተማሪዎች", en: "Teachers" },
  "admin.coursesOpen": { om: "Koorsiiwwan banaa", am: "ክፍት ትምህርቶች", en: "Courses open" },
  "admin.registrations": { om: "Galmeewwan", am: "ምዝገባዎች", en: "Registrations" },
  "admin.resetDemo": {
    om: "Deetaa yaalii haaromsi",
    am: "የሙከራ ውሂብን ዳግም አስጀምር",
    en: "Reset demo data",
  },
  "admin.resetConfirm": {
    om: "Deetaa yaalii hunda haaromsuu barbaaddaa?",
    am: "ሁሉንም የሙከራ ውሂብ ዳግም ማስጀመር ይፈልጋሉ?",
    en: "Reset all demo data?",
  },
  "dash.name": { om: "Maqaa", am: "ስም", en: "Name" },
  "admin.courseFor": { om: "Koorsii {name}f", am: "ለ{name} ትምህርት", en: "Course for {name}" },
  "teachers.edit": { om: "Barsiisaa gulaali", am: "አስተማሪ አርትዕ", en: "Edit Teacher" },
  "teachers.addNew": { om: "Barsiisaa haaraa dabali", am: "አዲስ አስተማሪ ጨምር", en: "Add New Teacher" },
  "teachers.name": { om: "Maqaa barsiisaa", am: "የአስተማሪ ስም", en: "Teacher name" },
  "teachers.subject": { om: "Mata duree barnootaa", am: "ትምህርት", en: "Subject" },
  "teachers.subjectPlaceholder": {
    om: "Mata duree barnootaa (fakkeenyaaf Gitaaraa)",
    am: "ትምህርት (ለምሳሌ ጊታር)",
    en: "Subject (e.g. Guitar)",
  },
  "teachers.email": { om: "Imeelii barsiisaa", am: "የአስተማሪ ኢሜይል", en: "Teacher email" },
  "teachers.emailPlaceholder": {
    om: "Imeelii (dirqama miti)",
    am: "ኢሜይል (አማራጭ)",
    en: "Email (optional)",
  },
  "teachers.classes": { om: "Kutaawwan", am: "ክፍሎች", en: "Classes" },
  "teachers.saveChanges": { om: "Jijjiirama olkaa'i", am: "ለውጦቹን አስቀምጥ", en: "Save changes" },
  "teachers.add": { om: "Barsiisaa dabali", am: "አስተማሪ ጨምር", en: "Add teacher" },
  "teachers.note": {
    om: "Barsiisaan akka seenuuf, imeelii walfakkaataa akka herrega barsiisaatti fayyadami.",
    am: "አስተማሪው እንዲገባ፣ ተመሳሳይ ኢሜይልን እንደ አስተማሪ መለያ ይጠቀሙ።",
    en: "To let a teacher sign in, use the same email as a teacher account.",
  },
  "teachers.placeholderName": {
    om: "Barsiisaa — kan dabalamu",
    am: "አስተማሪ — የሚጨመር",
    en: "Teacher — to be added",
  },
  "coursesAdmin.price": { om: "Gatii", am: "ዋጋ", en: "Price" },
  "coursesAdmin.duration": { om: "Yeroo", am: "ቆይታ", en: "Duration" },
  "coursesAdmin.priceFor": { om: "Gatii {name}f", am: "ለ{name} ዋጋ", en: "Price for {name}" },
  "coursesAdmin.durationFor": { om: "Yeroo {name}f", am: "ለ{name} ቆይታ", en: "Duration for {name}" },
  "coursesAdmin.statusFor": { om: "Haala {name}f", am: "ለ{name} ሁኔታ", en: "Status for {name}" },
  "coursesAdmin.available": { om: "Jira", am: "ይገኛል", en: "Available" },

  // Root error / not found
  "error.notFoundTitle": { om: "Fuulli hin argamne", am: "ገጹ አልተገኘም", en: "Page not found" },
  "error.notFoundBody": {
    om: "Fuulli ati barbaaddu hin jiru yookiin bakka biraatti ce'eera.",
    am: "የሚፈልጉት ገጽ የለም ወይም ተዛውሯል።",
    en: "The page you're looking for doesn't exist or has been moved.",
  },
  "error.goHome": { om: "Gara manaatti deebi'i", am: "ወደ መነሻ ተመለስ", en: "Go home" },
  "error.loadTitle": {
    om: "Fuulli kun hin banamne",
    am: "ይህ ገጽ አልተጫነም",
    en: "This page didn't load",
  },
  "error.loadBody": {
    om: "Gama keenyaan rakkoon uumameera. Haaromsuu yookiin gara manaatti deebi'uu yaali.",
    am: "በእኛ በኩል ችግር ተፈጥሯል። እባክዎ እንደገና ይጫኑ ወይም ወደ መነሻ ይመለሱ።",
    en: "Something went wrong on our end. You can try refreshing or head back home.",
  },
  "error.tryAgain": { om: "Ammas yaali", am: "እንደገና ሞክር", en: "Try again" },
} as const;

export type TKey = keyof typeof dict;

export function translate(lang: Lang, key: TKey, params?: Record<string, string | number>): string {
  let text: string = dict[key][lang] ?? dict[key].en;
  if (params) {
    for (const [k, v] of Object.entries(params)) text = text.replaceAll(`{${k}}`, String(v));
  }
  return text;
}

/* ---------------- language store (same pattern as store.ts) ---------------- */

let current: Lang = DEFAULT_LANG;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "om" || saved === "am" || saved === "en") current = saved;
  } catch {
    /* keep the Afaan Oromoo default */
  }
}

export function setLang(lang: Lang) {
  load();
  current = lang;
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* ignore */
  }
  try {
    document.documentElement.lang = lang;
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function useLang() {
  const lang = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => {
      load();
      return current;
    },
    () => DEFAULT_LANG,
  );
  const t = (key: TKey, params?: Record<string, string | number>) => translate(lang, key, params);
  return { lang, setLang, t };
}

/* ---------------- translated display of stored data ---------------- */

/** Course name/price/duration in the current language. If the admin has
 *  edited the stored English text, their text is shown as written. */
export function courseName(course: Course, lang: Lang): string {
  const key = `course.${course.id}.name` as TKey;
  return key in dict && course.name === dict[key].en ? translate(lang, key) : course.name;
}
export function coursePrice(course: Course, lang: Lang): string {
  const key = `course.${course.id}.price` as TKey;
  return key in dict && course.price === dict[key].en ? translate(lang, key) : course.price;
}
export function courseDuration(course: Course, lang: Lang): string {
  const key = `course.${course.id}.duration` as TKey;
  return key in dict && course.duration === dict[key].en ? translate(lang, key) : course.duration;
}
export function courseNameById(courses: Course[], id: string | undefined, lang: Lang): string {
  const c = courses.find((x) => x.id === id);
  return c ? courseName(c, lang) : (id ?? "—");
}

export function dayName(day: string, lang: Lang): string {
  const key = `day.${day}` as TKey;
  return key in dict ? translate(lang, key) : day;
}

export function planNote(plan: PlanItem, lang: Lang): string {
  const key = `plan.note.${plan.id}` as TKey;
  return key in dict && plan.note === dict[key].en ? translate(lang, key) : plan.note;
}

/** The seeded welcome announcement shows translated; announcements people
 *  post themselves show exactly as they wrote them. */
export function announcementTitle(a: Announcement, lang: Lang): string {
  return a.id === "a1" && a.title === dict["ann.seedTitle"].en
    ? translate(lang, "ann.seedTitle")
    : a.title;
}
export function announcementBody(a: Announcement, lang: Lang): string {
  return a.id === "a1" && a.body === dict["ann.seedBody"].en
    ? translate(lang, "ann.seedBody")
    : a.body;
}
export function authorName(author: string, lang: Lang): string {
  if (author === "Admin") return translate(lang, "role.admin");
  return author;
}

/** Notification title/body in the current language. New notifications carry
 *  a kind + params; older saved ones (English text only) are matched against
 *  the known patterns so they still translate. */
export function notificationText(
  n: AppNotification,
  courses: Course[],
  lang: Lang,
): { title: string; body: string } {
  const course = (idOrName: string) => {
    const byId = courses.find((c) => c.id === idOrName);
    if (byId) return courseName(byId, lang);
    const byName = courses.find((c) => c.name === idOrName);
    return byName ? courseName(byName, lang) : idOrName;
  };
  switch (n.kind) {
    case "welcome-student":
      return {
        title: translate(lang, "notif.welcomeTitle"),
        body: translate(lang, "notif.welcomeStudent"),
      };
    case "welcome-teacher":
      return {
        title: translate(lang, "notif.welcomeTitle"),
        body: translate(lang, "notif.welcomeTeacher"),
      };
    case "welcome-admin":
      return {
        title: translate(lang, "notif.welcomeTitle"),
        body: translate(lang, "notif.welcomeAdmin"),
      };
    case "welcome-registered":
      return {
        title: translate(lang, "notif.welcomeTitle"),
        body: translate(lang, "notif.welcomeRegistered", {
          name: n.params?.["name"] ?? "",
          course: course(n.params?.["courseId"] ?? ""),
        }),
      };
    case "new-registration":
      return {
        title: translate(lang, "notif.newRegistrationTitle"),
        body: translate(lang, "notif.newRegistrationBody", {
          name: n.params?.["name"] ?? "",
          course: course(n.params?.["courseId"] ?? ""),
        }),
      };
    case "announcement":
      return {
        title: translate(lang, "notif.announcementTitle", { title: n.params?.["title"] ?? "" }),
        body: n.body,
      };
    case "graduation":
      return {
        title: translate(lang, "notif.graduationTitle", { title: n.params?.["title"] ?? "" }),
        body: n.body,
      };
  }
  // Older saved notifications: known seed ids first.
  if (n.id === "n-welcome-student")
    return {
      title: translate(lang, "notif.welcomeTitle"),
      body: translate(lang, "notif.welcomeStudent"),
    };
  if (n.id === "n-welcome-teacher")
    return {
      title: translate(lang, "notif.welcomeTitle"),
      body: translate(lang, "notif.welcomeTeacher"),
    };
  if (n.id === "n-welcome-admin")
    return {
      title: translate(lang, "notif.welcomeTitle"),
      body: translate(lang, "notif.welcomeAdmin"),
    };
  if (n.id === "n-reg-demo") {
    return {
      title: translate(lang, "notif.newRegistrationTitle"),
      body: translate(lang, "notif.newRegistrationBody", {
        name: "Demo Student",
        course: course("keyboard"),
      }),
    };
  }
  // Then the English patterns the app used to write.
  const reg = /^(.+) registered for (.+)\.$/.exec(n.body);
  if (n.title === "New registration" && reg) {
    return {
      title: translate(lang, "notif.newRegistrationTitle"),
      body: translate(lang, "notif.newRegistrationBody", {
        name: reg[1] ?? "",
        course: course(reg[2] ?? ""),
      }),
    };
  }
  const wel = /^Welcome, (.+)! You are registered for (.+)\.$/.exec(n.body);
  if (n.title === "Welcome to Biiftu" && wel) {
    return {
      title: translate(lang, "notif.welcomeTitle"),
      body: translate(lang, "notif.welcomeRegistered", {
        name: wel[1] ?? "",
        course: course(wel[2] ?? ""),
      }),
    };
  }
  if (n.title.startsWith("New announcement: ")) {
    return {
      title: translate(lang, "notif.announcementTitle", {
        title: n.title.slice("New announcement: ".length),
      }),
      body: n.body,
    };
  }
  if (n.title.startsWith("Graduation: ")) {
    return {
      title: translate(lang, "notif.graduationTitle", {
        title: n.title.slice("Graduation: ".length),
      }),
      body: n.body,
    };
  }
  return { title: n.title, body: n.body };
}
