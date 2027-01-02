// Full service catalogue (10 categories). Icons are lucide names mapped in ServiceCard.
export const serviceCategories = [
    {
        id: "general-nursing", icon: "Stethoscope", image: 6,
        en: { title: "General Nursing Services", short: "Core clinical monitoring and medication care, delivered under professional supervision.", items: ["Blood Pressure Monitoring", "Blood Sugar Testing", "Temperature Monitoring", "Pulse Rate Monitoring", "Oxygen Saturation Monitoring", "Medication Administration", "Medication Assistance", "Injections according to authorized professional scope and medical instructions", "IV Infusion where legally authorized", "Patient Monitoring", "General Nursing Care"] },
        si: { title: "සාමාන්‍ය හෙද සේවා", short: "වෘත්තීය අධීක්ෂණය යටතේ මූලික සායනික නිරීක්ෂණ සහ ඖෂධ රැකවරණය.", items: ["රුධිර පීඩනය මැනීම", "රුධිර සීනි පරීක්ෂාව", "උෂ්ණත්වය මැනීම", "නාඩි වේගය මැනීම", "ඔක්සිජන් මට්ටම නිරීක්ෂණය", "ඖෂධ ලබා දීම", "ඖෂධ සම්බන්ධයෙන් සහාය වීම", "අවසර ලත් වෘත්තීය පරාසය සහ වෛද්‍ය උපදෙස් අනුව ඉන්ජක්ෂන ලබා දීම", "නෛතිකව අවසර ලත් අවස්ථාවලදී IV ඉන්ෆියුෂන", "රෝගියාගේ තත්ත්වය නිරීක්ෂණය", "සාමාන්‍ය හෙද රැකවරණය"] },
    },
    {
        id: "wound-surgical", icon: "Bandage", image: 6,
        en: { title: "Wound & Surgical Care", short: "Careful wound management before and after surgery, to keep healing on track.", items: ["Wound Cleaning", "Wound Dressing", "Post-Operative Wound Care", "Surgical Wound Monitoring", "Pressure Sore Care", "Bandaging", "Post-Surgical Patient Support"] },
        si: { title: "තුවාල සහ ශල්‍ය සත්කාරය", short: "සුවවීම නිවැරදිව පැවතීමට ශල්‍යකර්මයට පෙර සහ පසු ප්‍රවේශමෙන් කරන තුවාල සත්කාරය.", items: ["තුවාල පිරිසිදු කිරීම", "තුවාල ඩ්‍රසිං කිරීම", "ශල්‍යකර්මයෙන් පසු තුවාල රැකවරණය", "ශල්‍ය තුවාල නිරීක්ෂණය", "පීඩන තුවාල රැකවරණය", "බන්ධන යෙදීම", "ශල්‍යකර්මයෙන් පසු රෝගී සහාය"] },
    },
    {
        id: "elderly-patient", icon: "HeartHandshake", image: 17,
        en: { title: "Elderly & Patient Care", short: "Daily dignified support for elderly and long-term patients, at home or with us.", items: ["Elderly Care", "Bedridden Patient Care", "Paralysis Patient Care", "Stroke Patient Care", "Diabetic Patient Care", "Long-Term Patient Care", "Feeding Assistance", "Personal Hygiene Care", "Daily Living Assistance", "Personalized Patient Care"] },
        si: { title: "වැඩිහිටි සහ රෝගී සත්කාරය", short: "නිවසේදී හෝ අප සමඟ — වැඩිහිටියන්ට සහ දිගුකාලීන රෝගීන්ට ගෞරවනීය දෛනික සහාය.", items: ["වැඩිහිටි රැකවරණය", "ඇඳට වී ඇති රෝගීන්ගේ රැකවරණය", "අංශක රෝගීන්ගේ රැකවරණය", "ආඝාත රෝගීන්ගේ රැකවරණය", "දියවැඩියා රෝගීන්ගේ රැකවරණය", "දිගුකාලීන රෝගී රැකවරණය", "ආහාර කිරීමට සහාය වීම", "පෞද්ගලික පිරිසිදුකම", "එදිනෙදා ජීවිතයට සහාය", "පුද්ගලාරෝපිත රෝගී රැකවරණය"] },
    },
    {
        id: "specialized", icon: "ClipboardPlus", image: 18,
        en: { title: "Specialized Patient Care", short: "Advanced clinical care — subject to qualifications, scope and medical instructions.", items: ["Catheter Care", "Urine Bag Management", "Oxygen Therapy Monitoring", "NG Tube Care", "Tracheostomy Care", "Colostomy Bag Care", "Respiratory Care", "Alzheimer's Care", "Dementia Care", "Cancer Supportive Care"] },
        si: { title: "විශේෂිත රෝගී සත්කාරය", short: "උසස් සායනික රැකවරණය — සුදුසුකම්, වෘත්තීය පරාසය සහ වෛද්‍ය උපදෙස් යටතේ.", items: ["කැතීටර් රැකවරණය", "මුත්‍ර මළමය කළමනාකරණය", "ඔක්සිජන් ප්‍රතිකාර නිරීක්ෂණය", "NG ටියුබ් රැකවරණය", "ට්‍රේකියෝස්ටමි රැකවරණය", "කොලොස්ටමි මළමය රැකවරණය", "ශ්වසන රැකවරණය", "ඇල්සයිමර් රැකවරණය", "ඩිමෙන්ෂියා රැකවරණය", "පිළිකා රෝගීන්ට සහායක සත්කාරය"] },
    },
    {
        id: "home-nursing", icon: "HousePlus", image: 17,
        en: { title: "Home Nursing Services", short: "Professional nursing at home — available within Badulla District.", items: ["Home Nursing Services", "Patient Care", "Elderly Care", "Bedridden Patient Care", "Wound Dressing", "Medication Assistance", "Post-Operative Care", "General Nursing Assistance", "Male and Female Nursing Personnel", "Personalized Home Care"] },
        si: { title: "නිවසේ හෙද සේවා", short: "නිවසේ වෘත්තීය හෙද සේවය — බදුලු දිස්ත්‍රික්කය තුළ ලබා ගත හැකිය.", items: ["නිවසේ හෙද සේවා", "රෝගී සත්කාරය", "වැඩිහිටි රැකවරණය", "ඇඳට වී ඇති රෝගීන්ගේ රැකවරණය", "තුවාල ඩ්‍රසිං කිරීම", "ඖෂධ සම්බන්ධයෙන් සහාය", "ශල්‍යකර්මයෙන් පසු සත්කාරය", "සාමාන්‍ය හෙද සහාය", "පිරිමි හා ගැහැණු හෙද කාර්ය මණ්ඩලය", "පුද්ගලාරෝපිත නිවසේ රැකවරණය"] },
    },
    {
        id: "hospital-attendant", icon: "Hospital", image: 18,
        en: { title: "Hospital Nursing & Attendant Services", short: "Bedside presence in hospital — day, night or 24-hour attendants.", items: ["Hospital Patient Care", "Bedside Nursing Care", "Day Attendant Services", "Night Attendant Services", "24-Hour Attendant Services", "Male Nursing Assistants", "Female Nursing Assistants", "Patient Companionship", "Feeding Assistance", "Personal Hygiene Assistance", "Mobility Assistance"] },
        si: { title: "රෝහල් හෙද සහ උපස්ථායක සේවා", short: "රෝහලේ ඇඳ අසල සිටීම — දිවා, රාත්‍රී හෝ පැය 24 උපස්ථායක සේවය.", items: ["රෝහල් රෝගී සත්කාරය", "ඇඳ අසල හෙද රැකවරණය", "දිවා උපස්ථායක සේවය", "රාත්‍රී උපස්ථායක සේවය", "පැය 24 උපස්ථායක සේවය", "පිරිමි හෙද සහායකවරු", "ගැහැණු හෙද සහායකියෝ", "රෝගියාට සමීපව සිටීම", "ආහාර කිරීමට සහාය", "පෞද්ගලික සනීපාරක්ෂාවට සහාය", "චලනයට සහාය"] },
    },
    {
        id: "rehabilitation", icon: "Activity", image: 20,
        en: { title: "Rehabilitation & Mobility Assistance", short: "Gentle, steady support to regain movement and independence.", items: ["Walking Assistance", "Exercise Assistance", "Physiotherapy Services, subject to professional availability", "Mobility Assistance", "Bed-to-Chair Transfer Assistance", "Post-Operative Rehabilitation Support"] },
        si: { title: "පුනරුත්ථාපනය සහ චලන සහාය", short: "චලනය සහ නිදහස නැවත ලබා ගැනීමට මෘදු, ස්ථාවර සහාය.", items: ["ඇවිදීමට සහාය", "ව්‍යායාම සඳහා සහාය", "භෞතචිකිත්සක සේවා (වෘත්තීය තත්‍යතාවය අනුව)", "චලනයට සහාය", "ඇඳෙන් පුටුවට මාරුවීමට සහාය", "ශල්‍යකර්මයෙන් පසු පුනරුත්ථාපන සහාය"] },
    },
    {
        id: "mother-baby", icon: "Baby", image: 16,
        en: { title: "Mother & Baby Care", short: "Gentle postnatal care for mothers and careful support for newborns.", items: ["Postnatal Mother Care", "Newborn Baby Care", "Infant Feeding Assistance", "Breastfeeding Support", "Baby Hygiene", "Mother and Baby Support"] },
        si: { title: "මව් සහ දරු සත්කාරය", short: "මව්වරුන්ට මෘදු ප්‍රසූත සත්කාරය සහ නවජ දරුවන්ට ප්‍රවේශම් සහාය.", items: ["ප්‍රසූත මව් රැකවරණය", "නවජ ළදරු රැකවරණය", "ළදරුවන්ට කිරි දීමට සහාය", "මව්කිරි දීම සඳහා සහාය", "ළදරු පිරිසිදුකම", "මව සහ දරුවාට සහාය"] },
    },
    {
        id: "additional-support", icon: "LifeBuoy", image: 19,
        en: { title: "Additional Support Services", short: "Practical everyday help that makes care easier for the whole family.", items: ["Hospital and Clinic Assistance", "Patient Transportation Assistance", "Meal Preparation", "Feeding Assistance", "Bed and Environment Hygiene", "Companionship", "Emotional Support", "Daily Living Assistance", "Family Communication Support"] },
        si: { title: "අමතර සහාය සේවා", short: "සමස්ත පවුලටම රැකවරණය පහසු කරන ප්‍රායෝගික එදිනෙදා සහාය.", items: ["රෝහල් සහ සායන සහාය", "රෝගී ප්‍රවාහන සහාය", "ආහාර සකස් කිරීම", "ආහාර කිරීමට සහාය", "ඇඳ හා පරිසර පිරිසිදුකම", "සමාගම", "චිත්තික සහාය", "එදිනෙදා ජීවිතයට සහාය", "පවුලේ සන්නිවේදන සහාය"] },
    },
    {
        id: "nursing-assistants", icon: "HandHeart", image: 16,
        en: { title: "Nursing Assistant Services", short: "Reliable male and female assistants for home, hospital and daily support.", items: ["Male Nursing Assistants", "Female Nursing Assistants", "Hospital Bedside Assistance", "Home Patient Assistance", "Elderly Assistance", "Bedridden Patient Assistance", "Feeding Assistance", "Personal Hygiene Assistance", "Walking and Mobility Assistance", "Daytime Assistance", "Nighttime Assistance", "24-Hour Assistance, subject to staffing arrangements"] },
        si: { title: "හෙද සහායක සේවා", short: "නිවසේ, රෝහලේ සහ එදිනෙදා සහාය සඳහා විශ්වාසදායක පිරිමි සහ ගැහැණු සහායකවරු.", items: ["පිරිමි හෙද සහායකවරු", "ගැහැණු හෙද සහායකියෝ", "රෝහල් ඇඳ අසල සහාය", "නිවසේ රෝගී සහාය", "වැඩිහිටි සහාය", "ඇඳට වූ රෝගීන්ට සහාය", "ආහාර කිරීමට සහාය", "පෞද්ගලික සනීපාරක්ෂාවට සහාය", "ඇවිදීම සහ චලනයට සහාය", "දිවා සහාය", "රාත්‍රී සහාය", "පැය 24 සහාය (කාර්ය මණ්ඩල සැලැස්ම අනුව)"] },
    },
];

// The 8 cards highlighted on the homepage.
export const homepageServices = serviceCategories.slice(0, 8);
