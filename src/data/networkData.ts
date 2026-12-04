export interface HospitalItem {
    id: number;
    name: string;
    district: string;
    address: string;
    phone: string;
    doctorsCount: number;
    operatingHours: string;
    departments: string[];
    offersVideo: boolean;
    offersHomeVisits: boolean;
}

export interface DoctorSlot {
    id: number;
    startsAtLabel: string;
    mode: 'in_person' | 'video' | 'home_visit';
    updatedLabel: string;
}

export interface DoctorItem {
    id: number;
    initial: string;
    initialVariant?: 'default' | 'coral' | 'blue';
    name: string;
    credentials: string;
    specialty: string;
    specialtySlug: string;
    hospitalId: number;
    hospitalName: string;
    hospitalPhone: string;
    district: string;
    languages: ('bn' | 'en')[];
    offersVideo: boolean;
    offersHomeVisits: boolean;
    bio: string;
    slots: DoctorSlot[];
}

export interface LabTestItem {
    id: number;
    name: string;
    laboratoryName: string;
    integrationMode: 'live_api' | 'manual';
    hospitalName: string;
    district: string;
    operatingHours: string;
    updatedLabel: string;
    price: number | null;
    turnaround: string;
}

export interface BloodInventoryItem {
    id: number;
    bloodGroup: string;
    hospitalName: string;
    district: string;
    address: string;
    phone: string;
    unitsAvailable: number;
    updatedLabel: string;
    isFresh: boolean;
}

export interface AmbulanceItem {
    id: number;
    label: string;
    hospitalName: string;
    district: string;
    phone: string;
    status: 'available' | 'reserved' | 'unavailable';
    updatedLabel: string;
    isRecent: boolean;
    capabilities: string;
}

export interface BedUnitItem {
    id: number;
    hospitalName: string;
    district: string;
    phone: string;
    ward: string;
    bedLabel: string;
    bedType: 'general' | 'cabin' | 'icu' | 'nicu' | 'isolation';
    status: 'available' | 'occupied' | 'maintenance';
    updatedLabel: string;
    isFresh: boolean;
}

export interface MedicineItem {
    id: number;
    name: string;
    genericName: string;
    strength: string;
    hospitalName: string;
    district: string;
    sellerName: string;
    stock: number;
    price: number;
    requiresPrescription: boolean;
    updatedLabel: string;
}

export interface EducationArticleItem {
    id: number;
    category: 'preventive_care' | 'patient_safety' | 'maternal_child' | 'chronic_care' | 'diagnostics';
    language: 'en' | 'bn';
    title: string;
    hospitalName: string;
    reviewerName: string;
    reviewerCredentials: string;
    reviewedDate: string;
    summary: string;
    body: string;
}

export interface PublishedReviewItem {
    id: number;
    hospitalName: string;
    rating: number;
    comment: string;
    author: string;
    createdDate: string;
}

export const HOSPITALS: HospitalItem[] = [
    {
        id: 1,
        name: 'Northfield Community Hospital',
        district: 'Rangpur',
        address: 'Station Road, Rangpur Sadar',
        phone: '+8801700000101',
        doctorsCount: 4,
        operatingHours: 'OPD 8:00 AM – 9:00 PM · 24/7 Emergency',
        departments: ['Cardiology', 'Paediatrics', 'Internal Medicine', 'Diagnostics'],
        offersVideo: true,
        offersHomeVisits: false,
    },
    {
        id: 2,
        name: 'Shapla District Hospital',
        district: 'Rajshahi',
        address: 'Shaheb Bazar Road, Rajshahi',
        phone: '+8801700000102',
        doctorsCount: 5,
        operatingHours: 'Daily 8:30 AM – 8:30 PM',
        departments: ['Paediatrics', 'Gynecology', 'General Surgery', 'Critical Care'],
        offersVideo: true,
        offersHomeVisits: false,
    },
    {
        id: 3,
        name: 'Sundarban Regional Medical Centre',
        district: 'Khulna',
        address: 'KDA Avenue, Khulna',
        phone: '+8801700000103',
        doctorsCount: 3,
        operatingHours: 'Daily 8:00 AM – 10:00 PM',
        departments: ['Medicine', 'Blood Bank', 'Geriatric Care', 'Diagnostics'],
        offersVideo: false,
        offersHomeVisits: true,
    },
    {
        id: 4,
        name: 'Meghna Community Hospital',
        district: 'Cumilla',
        address: 'Kandirpar, Cumilla',
        phone: '+8801810000204',
        doctorsCount: 3,
        operatingHours: 'Daily 8:00 AM – 9:00 PM · 24/7 Emergency',
        departments: ['Orthopedics', 'Trauma', 'Laboratory', 'Ambulance Dispatch'],
        offersVideo: false,
        offersHomeVisits: false,
    },
    {
        id: 5,
        name: 'Surma Valley Care Hospital',
        district: 'Sylhet',
        address: 'Zindabazar, Sylhet',
        phone: '+8801910000305',
        doctorsCount: 2,
        operatingHours: 'Daily 8:00 AM – 10:00 PM',
        departments: ['Neurology', 'Paediatrics', 'Diagnostics', 'Pharmacy'],
        offersVideo: true,
        offersHomeVisits: false,
    },
];

export const DOCTORS: DoctorItem[] = [
    {
        id: 1,
        initial: 'N',
        initialVariant: 'default',
        name: 'Dr. Nusrat Jahan',
        credentials: 'MBBS, FCPS',
        specialty: 'Cardiology',
        specialtySlug: 'cardiology',
        hospitalId: 1,
        hospitalName: 'Northfield Community Hospital',
        hospitalPhone: '+8801700000101',
        district: 'Rangpur',
        languages: ['bn', 'en'],
        offersVideo: true,
        offersHomeVisits: false,
        bio: 'Clinical cardiology, hypertension care, and preventive heart screenings.',
        slots: [
            { id: 101, startsAtLabel: 'Mon, 14 Dec · 10:30 AM', mode: 'in_person', updatedLabel: '45 mins ago' },
            { id: 102, startsAtLabel: 'Wed, 16 Dec · 4:00 PM', mode: 'video', updatedLabel: '45 mins ago' },
        ],
    },
    {
        id: 2,
        initial: 'A',
        initialVariant: 'coral',
        name: 'Dr. Arif Rahman',
        credentials: 'MBBS, DCH',
        specialty: 'Paediatrics',
        specialtySlug: 'paediatrics',
        hospitalId: 2,
        hospitalName: 'Shapla District Hospital',
        hospitalPhone: '+8801700000102',
        district: 'Rajshahi',
        languages: ['bn', 'en'],
        offersVideo: true,
        offersHomeVisits: false,
        bio: 'Childhood respiratory care, nutrition counseling, and developmental checkups.',
        slots: [
            { id: 201, startsAtLabel: 'Tue, 15 Dec · 11:00 AM', mode: 'in_person', updatedLabel: '1 hour ago' },
            { id: 202, startsAtLabel: 'Thu, 17 Dec · 5:00 PM', mode: 'video', updatedLabel: '1 hour ago' },
        ],
    },
    {
        id: 3,
        initial: 'S',
        initialVariant: 'blue',
        name: 'Dr. Samira Chowdhury',
        credentials: 'MBBS, MD',
        specialty: 'Internal Medicine',
        specialtySlug: 'medicine',
        hospitalId: 3,
        hospitalName: 'Sundarban Regional Medical Centre',
        hospitalPhone: '+8801700000103',
        district: 'Khulna',
        languages: ['bn', 'en'],
        offersVideo: false,
        offersHomeVisits: true,
        bio: 'Internal medicine, diabetes management, and elder-care home consultations.',
        slots: [
            { id: 301, startsAtLabel: 'Thu, 17 Dec · 3:00 PM', mode: 'home_visit', updatedLabel: '2 hours ago' },
        ],
    },
    {
        id: 4,
        initial: 'T',
        initialVariant: 'default',
        name: 'Dr. Tanvir Ahmed',
        credentials: 'MBBS, MS (Ortho)',
        specialty: 'Orthopedics',
        specialtySlug: 'orthopedics',
        hospitalId: 4,
        hospitalName: 'Meghna Community Hospital',
        hospitalPhone: '+8801810000204',
        district: 'Cumilla',
        languages: ['bn', 'en'],
        offersVideo: false,
        offersHomeVisits: false,
        bio: 'Joint care, fracture follow-up, and rehabilitation coordination.',
        slots: [
            { id: 401, startsAtLabel: 'Wed, 16 Dec · 4:00 PM', mode: 'in_person', updatedLabel: '2 hours ago' },
        ],
    },
    {
        id: 5,
        initial: 'F',
        initialVariant: 'coral',
        name: 'Dr. Farzana Yasmin',
        credentials: 'MBBS, FCPS',
        specialty: 'Gynecology',
        specialtySlug: 'gynecology',
        hospitalId: 2,
        hospitalName: 'Shapla District Hospital',
        hospitalPhone: '+8801700000102',
        district: 'Rajshahi',
        languages: ['bn'],
        offersVideo: true,
        offersHomeVisits: false,
        bio: 'Antenatal follow-up, maternal care, and reproductive health services.',
        slots: [
            { id: 501, startsAtLabel: 'Sat, 19 Dec · 10:00 AM', mode: 'in_person', updatedLabel: '3 hours ago' },
        ],
    },
    {
        id: 6,
        initial: 'M',
        initialVariant: 'blue',
        name: 'Dr. Mahmudul Hasan',
        credentials: 'MBBS, MD',
        specialty: 'Neurology',
        specialtySlug: 'neurology',
        hospitalId: 5,
        hospitalName: 'Surma Valley Care Hospital',
        hospitalPhone: '+8801910000305',
        district: 'Sylhet',
        languages: ['bn', 'en'],
        offersVideo: true,
        offersHomeVisits: false,
        bio: 'Migraine management, neuropathy review, and post-stroke outpatient care.',
        slots: [
            { id: 601, startsAtLabel: 'Sun, 20 Dec · 5:30 PM', mode: 'video', updatedLabel: '3 hours ago' },
        ],
    },
];

export const LAB_TESTS: LabTestItem[] = [
    {
        id: 1,
        name: 'Complete Blood Count (CBC)',
        laboratoryName: 'North Star Diagnostics',
        integrationMode: 'manual',
        hospitalName: 'Northfield Community Hospital',
        district: 'Rangpur',
        operatingHours: '8:00 AM – 8:00 PM',
        updatedLabel: '1 hour ago',
        price: 450,
        turnaround: 'Same day (4 hours)',
    },
    {
        id: 2,
        name: 'Fasting Blood Glucose',
        laboratoryName: 'Shapla Central Laboratory',
        integrationMode: 'live_api',
        hospitalName: 'Shapla District Hospital',
        district: 'Rajshahi',
        operatingHours: '7:30 AM – 9:00 PM',
        updatedLabel: '20 mins ago',
        price: 250,
        turnaround: '3 hours',
    },
    {
        id: 3,
        name: 'HbA1c & Lipid Profile',
        laboratoryName: 'Northfield Diagnostic Wing',
        integrationMode: 'live_api',
        hospitalName: 'Northfield Community Hospital',
        district: 'Rangpur',
        operatingHours: '8:00 AM – 8:00 PM',
        updatedLabel: '35 mins ago',
        price: 1200,
        turnaround: '24 hours',
    },
    {
        id: 4,
        name: 'Chest X-Ray (PA View)',
        laboratoryName: 'Meghna Imaging & Diagnostics',
        integrationMode: 'manual',
        hospitalName: 'Meghna Community Hospital',
        district: 'Cumilla',
        operatingHours: '8:00 AM – 9:00 PM',
        updatedLabel: '2 hours ago',
        price: 700,
        turnaround: '2 hours',
    },
    {
        id: 5,
        name: 'Thyroid Function Panel (TSH, FT4)',
        laboratoryName: 'Surma Molecular Lab',
        integrationMode: 'live_api',
        hospitalName: 'Surma Valley Care Hospital',
        district: 'Sylhet',
        operatingHours: '8:00 AM – 9:30 PM',
        updatedLabel: '50 mins ago',
        price: 1150,
        turnaround: 'Same day',
    },
];

export const BLOOD_INVENTORY: BloodInventoryItem[] = [
    {
        id: 1,
        bloodGroup: 'O+',
        hospitalName: 'Sundarban Regional Medical Centre',
        district: 'Khulna',
        address: 'KDA Avenue, Khulna',
        phone: '+8801700000103',
        unitsAvailable: 5,
        updatedLabel: '2 hours ago',
        isFresh: true,
    },
    {
        id: 2,
        bloodGroup: 'B+',
        hospitalName: 'Shapla District Hospital',
        district: 'Rajshahi',
        address: 'Shaheb Bazar Road, Rajshahi',
        phone: '+8801700000102',
        unitsAvailable: 6,
        updatedLabel: '1 hour ago',
        isFresh: true,
    },
    {
        id: 3,
        bloodGroup: 'A+',
        hospitalName: 'Northfield Community Hospital',
        district: 'Rangpur',
        address: 'Station Road, Rangpur Sadar',
        phone: '+8801700000101',
        unitsAvailable: 8,
        updatedLabel: '45 mins ago',
        isFresh: true,
    },
    {
        id: 4,
        bloodGroup: 'O-',
        hospitalName: 'Northfield Community Hospital',
        district: 'Rangpur',
        address: 'Station Road, Rangpur Sadar',
        phone: '+8801700000101',
        unitsAvailable: 3,
        updatedLabel: '3 hours ago',
        isFresh: true,
    },
    {
        id: 5,
        bloodGroup: 'AB+',
        hospitalName: 'Meghna Community Hospital',
        district: 'Cumilla',
        address: 'Kandirpar, Cumilla',
        phone: '+8801810000204',
        unitsAvailable: 2,
        updatedLabel: '9 hours ago',
        isFresh: false,
    },
];

export const AMBULANCES: AmbulanceItem[] = [
    {
        id: 1,
        label: 'Northfield ALS Ambulance 01',
        hospitalName: 'Northfield Community Hospital',
        district: 'Rangpur',
        phone: '+8801700000199',
        status: 'available',
        updatedLabel: '1 hour ago',
        isRecent: true,
        capabilities: 'ICU ventilator & defibrillator equipped',
    },
    {
        id: 2,
        label: 'Meghna Community Ambulance 02',
        hospitalName: 'Meghna Community Hospital',
        district: 'Cumilla',
        phone: '+8801810000299',
        status: 'available',
        updatedLabel: '40 mins ago',
        isRecent: true,
        capabilities: 'Basic life support & continuous oxygen',
    },
    {
        id: 3,
        label: 'Shapla Emergency Transport',
        hospitalName: 'Shapla District Hospital',
        district: 'Rajshahi',
        phone: '+8801700000399',
        status: 'available',
        updatedLabel: '2 hours ago',
        isRecent: true,
        capabilities: 'Cardiac monitor & paramedic escort',
    },
    {
        id: 4,
        label: 'Surma Valley Patient Transfer',
        hospitalName: 'Surma Valley Care Hospital',
        district: 'Sylhet',
        phone: '+8801910000305',
        status: 'reserved',
        updatedLabel: '8 hours ago',
        isRecent: false,
        capabilities: 'Non-emergency stretcher transfer',
    },
];

export const BED_UNITS: BedUnitItem[] = [
    {
        id: 1,
        hospitalName: 'Northfield Community Hospital',
        district: 'Rangpur',
        phone: '+8801700000101',
        ward: 'General Medicine',
        bedLabel: 'W1-B04',
        bedType: 'general',
        status: 'available',
        updatedLabel: '1 hour ago',
        isFresh: true,
    },
    {
        id: 2,
        hospitalName: 'Shapla District Hospital',
        district: 'Rajshahi',
        phone: '+8801700000102',
        ward: 'Critical Care',
        bedLabel: 'ICU-02',
        bedType: 'icu',
        status: 'available',
        updatedLabel: '35 mins ago',
        isFresh: true,
    },
    {
        id: 3,
        hospitalName: 'Sundarban Regional Medical Centre',
        district: 'Khulna',
        phone: '+8801700000103',
        ward: 'Private Surgical Wing',
        bedLabel: 'Cabin-204',
        bedType: 'cabin',
        status: 'available',
        updatedLabel: '2 hours ago',
        isFresh: true,
    },
    {
        id: 4,
        hospitalName: 'Surma Valley Care Hospital',
        district: 'Sylhet',
        phone: '+8801910000305',
        ward: 'Neonatal Intensive Care',
        bedLabel: 'NICU-03',
        bedType: 'nicu',
        status: 'occupied',
        updatedLabel: '8 hours ago',
        isFresh: false,
    },
];

export const MEDICINES: MedicineItem[] = [
    {
        id: 1,
        name: 'Paracetamol',
        genericName: 'Acetaminophen',
        strength: '500 mg (Strip of 10)',
        hospitalName: 'Northfield Community Hospital',
        district: 'Rangpur',
        sellerName: 'Northfield Licensed Pharmacy',
        stock: 140,
        price: 15,
        requiresPrescription: false,
        updatedLabel: '45 mins ago',
    },
    {
        id: 2,
        name: 'Metformin XR',
        genericName: 'Metformin Hydrochloride',
        strength: '500 mg (Strip of 10)',
        hospitalName: 'Shapla District Hospital',
        district: 'Rajshahi',
        sellerName: 'Shapla Dispensary',
        stock: 64,
        price: 45,
        requiresPrescription: true,
        updatedLabel: '1 hour ago',
    },
    {
        id: 3,
        name: 'Amoxicillin + Clavulanate',
        genericName: 'Co-amoxiclav',
        strength: '625 mg (Pack of 6)',
        hospitalName: 'Sundarban Regional Medical Centre',
        district: 'Khulna',
        sellerName: 'Sundarban Hospital Pharmacy',
        stock: 32,
        price: 185,
        requiresPrescription: true,
        updatedLabel: '2 hours ago',
    },
    {
        id: 4,
        name: 'Oral Rehydration Salts (ORS)',
        genericName: 'WHO Low-Osmolarity Formula',
        strength: 'Box of 10 sachets',
        hospitalName: 'Meghna Community Hospital',
        district: 'Cumilla',
        sellerName: 'Meghna Licensed Pharmacy',
        stock: 95,
        price: 60,
        requiresPrescription: false,
        updatedLabel: '30 mins ago',
    },
];

export const EDUCATION_ARTICLES: EducationArticleItem[] = [
    {
        id: 1,
        category: 'preventive_care',
        language: 'en',
        title: 'Recognizing Warning Signs of High Blood Pressure Early',
        hospitalName: 'Northfield Community Hospital',
        reviewerName: 'Dr. Nusrat Jahan',
        reviewerCredentials: 'MBBS, FCPS',
        reviewedDate: '1 Dec 2026',
        summary: 'How to monitor blood pressure accurately at home and when to schedule an outpatient consultation.',
        body: 'Check blood pressure seated quietly for five minutes with your cuff at heart level. Never change prescribed medication doses without consulting your doctor, and seek emergency hospital care immediately for chest pain, sudden weakness, or severe headache.',
    },
    {
        id: 2,
        category: 'maternal_child',
        language: 'bn',
        title: 'শিশুদের জ্বর হলে ঘরে প্রাথমিক যত্ন ও কখন হাসপাতালে যাবেন',
        hospitalName: 'Shapla District Hospital',
        reviewerName: 'Dr. Arif Rahman',
        reviewerCredentials: 'MBBS, DCH',
        reviewedDate: '29 Nov 2026',
        summary: 'শিশুর জ্বর মাপার সঠিক নিয়ম, তরল খাবার খাওয়ানো এবং জরুরি লক্ষণ চিনে নেওয়ার নির্দেশিকা।',
        body: 'শিশুকে পর্যাপ্ত তরল ও বুকের দুধ দিন এবং হালকা কাপড়ে রাখুন। শ্বাসকষ্ট, খিঁচুনি, অজ্ঞান হয়ে যাওয়া বা ৩ মাসের কম বয়সী শিশুর জ্বর হলে দেরি না করে নিকটস্থ হাসপাতালের জরুরি বিভাগে যোগাযোগ করুন।',
    },
    {
        id: 3,
        category: 'diagnostics',
        language: 'en',
        title: 'Fasting Rules Before Blood Sugar and Lipid Profile Tests',
        hospitalName: 'Surma Valley Care Hospital',
        reviewerName: 'Dr. Mahmudul Hasan',
        reviewerCredentials: 'MBBS, MD',
        reviewedDate: '25 Nov 2026',
        summary: 'Clear preparation guidance so morning laboratory results remain reliable.',
        body: 'Fast for 8 to 10 hours before a fasting blood glucose or lipid panel. Plain water is permitted and essential to stay hydrated before blood collection. Always confirm test timing with your laboratory desk.',
    },
    {
        id: 4,
        category: 'patient_safety',
        language: 'bn',
        title: 'প্রেসক্রিপশন ছাড়া অ্যান্টিবায়োটিক ব্যবহার থেকে বিরত থাকার গুরুত্ব',
        hospitalName: 'Sundarban Regional Medical Centre',
        reviewerName: 'Dr. Samira Chowdhury',
        reviewerCredentials: 'MBBS, MD',
        reviewedDate: '20 Nov 2026',
        summary: 'সঠিক পরীক্ষা ও নিবন্ধিত চিকিৎসকের পরামর্শ ছাড়া ওষুধ সেবনের ঝুঁকি সম্পর্কে সচেতনতা।',
        body: 'চিকিৎসকের পরামর্শ ছাড়া অ্যান্টিবায়োটিক গ্রহণ করলে জীবাণু প্রতিরোধ ক্ষমতা তৈরি হতে পারে। ফার্মেসি থেকে ওষুধ নেওয়ার আগে লাইসেন্সপ্রাপ্ত ফার্মাসিস্টের যাচাই সম্পন্ন করুন।',
    },
];

export const PUBLISHED_REVIEWS: PublishedReviewItem[] = [
    {
        id: 1,
        hospitalName: 'Northfield Community Hospital',
        rating: 5,
        comment: 'Booked Dr. Nusrat Jahan online, received hospital confirmation by afternoon, and waited under 15 minutes at OPD.',
        author: 'Anonymous',
        createdDate: '2 Dec 2026',
    },
    {
        id: 2,
        hospitalName: 'Shapla District Hospital',
        rating: 5,
        comment: 'Clear Bangla signs in Paediatrics and prompt callback from diagnostics.',
        author: 'Rasheda Begum',
        createdDate: '30 Nov 2026',
    },
    {
        id: 3,
        hospitalName: 'Sundarban Regional Medical Centre',
        rating: 4,
        comment: 'Blood bank team confirmed O+ cross-match units on call before our family travelled from Bagerhat.',
        author: 'Anonymous',
        createdDate: '27 Nov 2026',
    },
    {
        id: 4,
        hospitalName: 'Meghna Community Hospital',
        rating: 5,
        comment: 'Helpful ambulance coordinator and timely X-ray turnaround.',
        author: 'Kamrul Hasan',
        createdDate: '24 Nov 2026',
    },
];

export const DISTRICTS = ['Rangpur', 'Rajshahi', 'Khulna', 'Cumilla', 'Sylhet'];
