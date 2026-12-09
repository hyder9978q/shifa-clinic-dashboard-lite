/*!
 * Shifa – demo data (bilingual). Replace with your API / backend data.
 */
window.SHIFA_DATA = (function () {
  var N = function (en, ar) { return { en: en, ar: ar }; };
  var depts = {
    cardio: N("Cardiology", "أمراض القلب"), dental: N("Dentistry", "طب الأسنان"), pedia: N("Pediatrics", "طب الأطفال"),
    derma: N("Dermatology", "الأمراض الجلدية"), ortho: N("Orthopedics", "العظام"), neuro: N("Neurology", "الأعصاب"),
    gyn: N("Gynecology", "النسائية والتوليد"), gp: N("General Medicine", "الطب العام"),
  };
  var doctors = [
    { id: 1, name: N("Dr. Omar Khalil", "د. عمر خليل"), dept: "cardio", exp: 14, rating: 4.9, patients: 1240, status: "available", color: "emerald" },
    { id: 2, name: N("Dr. Layla Nasser", "د. ليلى ناصر"), dept: "pedia", exp: 9, rating: 4.8, patients: 980, status: "available", color: "sky" },
    { id: 3, name: N("Dr. Yusuf Haddad", "د. يوسف حداد"), dept: "dental", exp: 11, rating: 4.7, patients: 1530, status: "busy", color: "violet" },
    { id: 4, name: N("Dr. Mariam Saleh", "د. مريم صالح"), dept: "derma", exp: 7, rating: 4.9, patients: 760, status: "available", color: "rose" },
    { id: 5, name: N("Dr. Karim Aziz", "د. كريم عزيز"), dept: "ortho", exp: 16, rating: 4.6, patients: 1120, status: "off", color: "amber" },
    { id: 6, name: N("Dr. Huda Jaber", "د. هدى جابر"), dept: "gyn", exp: 12, rating: 4.9, patients: 1340, status: "available", color: "pink" },
    { id: 7, name: N("Dr. Sami Farouk", "د. سامي فاروق"), dept: "neuro", exp: 18, rating: 4.8, patients: 870, status: "busy", color: "indigo" },
    { id: 8, name: N("Dr. Noor Ibrahim", "د. نور إبراهيم"), dept: "gp", exp: 5, rating: 4.7, patients: 640, status: "available", color: "teal" },
  ];
  var patients = [
    { id: "P-1042", name: N("Sara Ali", "سارة علي"), age: 32, gender: "f", phone: "+1 555 0142", blood: "A+", last: "2026-12-07", doctor: 1, status: "active", cond: N("Hypertension", "ارتفاع ضغط الدم") },
    { id: "P-1043", name: N("Ahmed Mansour", "أحمد منصور"), age: 45, gender: "m", phone: "+1 555 0178", blood: "O+", last: "2026-12-06", doctor: 3, status: "active", cond: N("Dental implant", "زراعة سن") },
    { id: "P-1044", name: N("Lina Barakat", "لينا بركات"), age: 6, gender: "f", phone: "+1 555 0191", blood: "B+", last: "2026-12-06", doctor: 2, status: "followup", cond: N("Asthma", "الربو") },
    { id: "P-1045", name: N("John Carter", "جون كارتر"), age: 58, gender: "m", phone: "+1 555 0110", blood: "AB-", last: "2026-12-05", doctor: 7, status: "admitted", cond: N("Migraine", "الصداع النصفي") },
    { id: "P-1046", name: N("Fatima Zahra", "فاطمة الزهراء"), age: 29, gender: "f", phone: "+1 555 0133", blood: "O-", last: "2026-12-05", doctor: 6, status: "active", cond: N("Pregnancy check", "متابعة حمل") },
    { id: "P-1047", name: N("Emily Brooks", "إيميلي بروكس"), age: 37, gender: "f", phone: "+1 555 0156", blood: "A-", last: "2026-12-04", doctor: 4, status: "active", cond: N("Eczema", "الإكزيما") },
    { id: "P-1048", name: N("Hassan Qasim", "حسن قاسم"), age: 63, gender: "m", phone: "+1 555 0187", blood: "B-", last: "2026-12-03", doctor: 5, status: "followup", cond: N("Knee osteoarthritis", "خشونة الركبة") },
    { id: "P-1049", name: N("Daniel Kim", "دانيال كيم"), age: 41, gender: "m", phone: "+1 555 0120", blood: "O+", last: "2026-12-02", doctor: 8, status: "discharged", cond: N("Seasonal flu", "إنفلونزا موسمية") },
    { id: "P-1050", name: N("Rania Saeed", "رانيا سعيد"), age: 52, gender: "f", phone: "+1 555 0164", blood: "A+", last: "2026-12-01", doctor: 1, status: "active", cond: N("Arrhythmia", "اضطراب نظم القلب") },
    { id: "P-1051", name: N("Ali Hussein", "علي حسين"), age: 12, gender: "m", phone: "+1 555 0105", blood: "AB+", last: "2026-11-30", doctor: 2, status: "discharged", cond: N("Tonsillitis", "التهاب اللوزتين") },
    { id: "P-1052", name: N("Maya Thompson", "مايا تومسون"), age: 26, gender: "f", phone: "+1 555 0149", blood: "O+", last: "2026-11-29", doctor: 4, status: "active", cond: N("Acne treatment", "علاج حب الشباب") },
    { id: "P-1053", name: N("Khaled Younis", "خالد يونس"), age: 70, gender: "m", phone: "+1 555 0199", blood: "A+", last: "2026-11-28", doctor: 7, status: "admitted", cond: N("Stroke recovery", "التعافي من جلطة") },
  ];
  var appointments = [
    { id: "A-3101", patient: "P-1042", doctor: 1, date: "2026-12-08", time: "09:00", type: "checkup", status: "completed" },
    { id: "A-3102", patient: "P-1044", doctor: 2, date: "2026-12-08", time: "09:30", type: "followup", status: "completed" },
    { id: "A-3103", patient: "P-1043", doctor: 3, date: "2026-12-08", time: "10:15", type: "procedure", status: "inprogress" },
    { id: "A-3104", patient: "P-1046", doctor: 6, date: "2026-12-08", time: "11:00", type: "checkup", status: "confirmed" },
    { id: "A-3105", patient: "P-1047", doctor: 4, date: "2026-12-08", time: "11:45", type: "online", status: "confirmed" },
    { id: "A-3106", patient: "P-1048", doctor: 5, date: "2026-12-08", time: "13:00", type: "followup", status: "pending" },
    { id: "A-3107", patient: "P-1050", doctor: 1, date: "2026-12-08", time: "14:30", type: "checkup", status: "confirmed" },
    { id: "A-3108", patient: "P-1052", doctor: 4, date: "2026-12-09", time: "09:00", type: "online", status: "pending" },
    { id: "A-3109", patient: "P-1045", doctor: 7, date: "2026-12-09", time: "10:00", type: "followup", status: "confirmed" },
    { id: "A-3110", patient: "P-1053", doctor: 7, date: "2026-12-09", time: "12:00", type: "procedure", status: "confirmed" },
    { id: "A-3111", patient: "P-1049", doctor: 8, date: "2026-12-07", time: "15:00", type: "checkup", status: "cancelled" },
    { id: "A-3112", patient: "P-1051", doctor: 2, date: "2026-12-10", time: "16:00", type: "followup", status: "pending" },
  ];
  var invoices = [
    { id: "INV-2026-0418", patient: "P-1042", date: "2026-12-07", amount: 240, method: "card", status: "paid" },
    { id: "INV-2026-0417", patient: "P-1043", date: "2026-12-06", amount: 1850, method: "insurance", status: "pending" },
    { id: "INV-2026-0416", patient: "P-1044", date: "2026-12-06", amount: 90, method: "cash", status: "paid" },
    { id: "INV-2026-0415", patient: "P-1045", date: "2026-12-05", amount: 3200, method: "insurance", status: "pending" },
    { id: "INV-2026-0414", patient: "P-1046", date: "2026-12-05", amount: 150, method: "card", status: "paid" },
    { id: "INV-2026-0413", patient: "P-1047", date: "2026-12-04", amount: 210, method: "card", status: "overdue" },
    { id: "INV-2026-0412", patient: "P-1048", date: "2026-12-03", amount: 480, method: "cash", status: "paid" },
    { id: "INV-2026-0411", patient: "P-1049", date: "2026-12-02", amount: 75, method: "card", status: "paid" },
    { id: "INV-2026-0410", patient: "P-1050", date: "2026-12-01", amount: 620, method: "insurance", status: "overdue" },
    { id: "INV-2026-0409", patient: "P-1053", date: "2026-11-28", amount: 5400, method: "insurance", status: "paid" },
  ];
  var medicines = [
    { sku: "MED-001", name: N("Amoxicillin 500mg", "أموكسيسيلين 500 ملغ"), cat: "antibiotic", stock: 18, min: 50, price: 12.5, expiry: "2027-08" },
    { sku: "MED-002", name: N("Paracetamol 1g", "باراسيتامول 1 غ"), cat: "analgesic", stock: 640, min: 200, price: 3.2, expiry: "2028-01" },
    { sku: "MED-003", name: N("Ibuprofen 400mg", "إيبوبروفين 400 ملغ"), cat: "analgesic", stock: 320, min: 150, price: 4.8, expiry: "2027-11" },
    { sku: "MED-004", name: N("Omeprazole 20mg", "أوميبرازول 20 ملغ"), cat: "gastro", stock: 95, min: 100, price: 7.9, expiry: "2027-05" },
    { sku: "MED-005", name: N("Amlodipine 5mg", "أملوديبين 5 ملغ"), cat: "cardio", stock: 210, min: 80, price: 9.4, expiry: "2028-03" },
    { sku: "MED-006", name: N("Metformin 850mg", "ميتفورمين 850 ملغ"), cat: "diabetes", stock: 0, min: 120, price: 6.1, expiry: "2027-09" },
    { sku: "MED-007", name: N("Salbutamol Inhaler", "بخاخ سالبوتامول"), cat: "respiratory", stock: 44, min: 40, price: 15.0, expiry: "2027-02" },
    { sku: "MED-008", name: N("Cetirizine 10mg", "سيتريزين 10 ملغ"), cat: "allergy", stock: 410, min: 100, price: 2.9, expiry: "2028-06" },
    { sku: "MED-009", name: N("Atorvastatin 20mg", "أتورفاستاتين 20 ملغ"), cat: "cardio", stock: 160, min: 80, price: 11.2, expiry: "2027-12" },
    { sku: "MED-010", name: N("Vitamin D3 1000IU", "فيتامين د3 1000 وحدة"), cat: "supplement", stock: 530, min: 150, price: 5.5, expiry: "2028-09" },
  ];
  return { N: N, depts: depts, doctors: doctors, patients: patients, appointments: appointments, invoices: invoices, medicines: medicines };
})();
