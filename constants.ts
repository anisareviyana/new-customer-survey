import { SurveyStep, QuestionType, Language } from './types';

export const TRIP_INFO: Record<
  Language,
  {
    title: string;
    dateRange: string;
    duration: string;
    kicker: string;
    welcomeMessage: string;
    startButton: string;
    continueButton: string;
    screenTitle: string;
    metaSummary: string;
  }
> = {
  id: {
    title: 'Experience West Europe',
    dateRange: '14 Oktober 2026 - 23 Oktober 2026',
    duration: 'Perjalanan 10 hari',
    kicker: 'Panorama JTB · Survei Perjalanan',
    welcomeMessage:
      'Terima kasih telah memilih Panorama JTB untuk pengalaman perjalanan Anda! Masukan Anda sangat berharga—luangkan waktu sejenak untuk berbagi pendapat mengenai layanan kami.',
    startButton: 'Mulai Survei',
    continueButton: 'Lanjutkan Survei',
    screenTitle: 'Mulai Survei',
    metaSummary: '9 bagian · Estimasi 2 menit'
  },
  en: {
    title: 'Experience West Europe',
    dateRange: '14 October 2026 - 23 October 2026',
    duration: '10-day trip',
    kicker: 'Panorama JTB · Trip Feedback',
    welcomeMessage:
      'Thank you for choosing Panorama JTB for your travel experience! We value your feedback—please take a moment to share your thoughts on our services.',
    startButton: 'Start Survey',
    continueButton: 'Continue Survey',
    screenTitle: 'Start Survey',
    metaSummary: '9 sections · Approx. 2 mins'
  }
};

export const getSurveySteps = (lang: Language): SurveyStep[] => {
  const isEn = lang === 'en';

  const starOptions = isEn
    ? [
        { label: 'Very Poor', value: '1' },
        { label: 'Poor', value: '2' },
        { label: 'Fair', value: '3' },
        { label: 'Good', value: '4' },
        { label: 'Excellent', value: '5' }
      ]
    : [
        { label: 'Sangat Kurang', value: '1' },
        { label: 'Kurang', value: '2' },
        { label: 'Cukup', value: '3' },
        { label: 'Baik', value: '4' },
        { label: 'Sangat Baik', value: '5' }
      ];

  return [
    {
      id: 1,
      code: 'GRP001',
      title: isEn ? 'Basic Information' : 'Informasi Dasar',
      shortTitle: isEn ? 'Basic Info' : 'Info Dasar',
      iconKey: 'info',
      subtitle: isEn
        ? 'Please complete your trip details'
        : 'Mohon lengkapi data perjalanan Anda',
      badge: isEn ? 'Step 1 of 9' : 'Langkah 1 dari 9',
      questions: [
        {
          id: 'q1_companion',
          number: '1',
          text: isEn
            ? 'Who did you join this tour with?'
            : 'Dengan siapa anda mengikuti tour ini?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Alone (Solo Traveler)', value: 'solo' },
                { label: 'Partner (Couple)', value: 'couple' },
                { label: 'Family', value: 'family' },
                { label: 'Friends', value: 'friends' },
                { label: 'Corporate / Company Group', value: 'corporate' },
                { label: 'Others', value: 'other' }
              ]
            : [
                { label: 'Sendiri (Solo Traveler)', value: 'solo' },
                { label: 'Pasangan (Couple)', value: 'couple' },
                { label: 'Keluarga (Family)', value: 'family' },
                { label: 'Teman / Sahabat (Friends)', value: 'friends' },
                { label: 'Rombongan Kantor / Perusahaan', value: 'corporate' },
                { label: 'Lainnya', value: 'other' }
              ]
        },
        {
          id: 'q2_frequency',
          number: '2',
          text: isEn
            ? 'How many times have you joined a tour with Panorama JTB?'
            : 'Berapa kali Anda mengikuti tour di Panorama JTB?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'First time', value: '1' },
                { label: '2 - 3 times', value: '2-3' },
                { label: '4 - 5 times', value: '4-5' },
                { label: 'More than 5 times', value: '5+' }
              ]
            : [
                { label: 'Pertama kali (First Time)', value: '1' },
                { label: '2 - 3 kali', value: '2-3' },
                { label: '4 - 5 kali', value: '4-5' },
                { label: 'Lebih dari 5 kali', value: '5+' }
              ]
        }
      ]
    },
    {
      id: 2,
      code: 'GRP002',
      title: isEn ? 'Your Trip' : 'Perjalanan Anda',
      shortTitle: isEn ? 'Your Trip' : 'Perjalanan',
      iconKey: 'trip',
      subtitle: isEn
        ? 'Facilities and overall experience during the tour'
        : 'Fasilitas dan pengalaman selama tour',
      badge: isEn ? 'Step 2 of 9' : 'Langkah 2 dari 9',
      questions: [
        {
          id: 'q3_trip_experience',
          number: '3',
          text: isEn ? 'Trip Facilities & Execution' : 'Penilaian Fasilitas & Rangkaian Tour',
          subtitle: isEn
            ? 'Rate each aspect below from 1 to 5 stars'
            : 'Berikan penilaian bintang (1–5) untuk setiap aspek berikut',
          type: QuestionType.GRID,
          displayStyle: 'stars',
          required: true,
          rows: isEn
            ? [
                { id: 'transport', label: 'Transportation / Tour Coach' },
                { id: 'hotel', label: 'Accommodation / Hotels' },
                { id: 'meals', label: 'Meals & Restaurants' },
                { id: 'itinerary', label: 'Schedule & Route (Itinerary)' },
                { id: 'airline', label: 'Flights / Airlines' }
              ]
            : [
                { id: 'transport', label: 'Transportasi / Bus selama tour' },
                { id: 'hotel', label: 'Akomodasi / Hotel' },
                { id: 'meals', label: 'Makanan & Restoran' },
                { id: 'itinerary', label: 'Jadwal & Rute Perjalanan (Itinerary)' },
                { id: 'airline', label: 'Penerbangan / Maskapai' }
              ],
          options: starOptions
        }
      ]
    },
    {
      id: 3,
      code: 'GRP003',
      title: isEn ? 'Tour Leader Service' : 'Layanan Tour Leader',
      shortTitle: 'Tour Leader',
      iconKey: 'tour_leader',
      subtitle: isEn
        ? 'How did your tour leader perform?'
        : 'Bagaimana kinerja tour leader Anda?',
      badge: isEn ? 'Step 3 of 9' : 'Langkah 3 dari 9',
      questions: [
        {
          id: 'q4_tl_service',
          number: '4',
          text: isEn
            ? 'Tour Leader Performance'
            : 'Penilaian Kinerja Tour Leader',
          subtitle: isEn
            ? 'Rate professionalism and assistance throughout your trip (1–5 stars)'
            : 'Berikan penilaian bintang (1–5) untuk sikap dan pendampingan selama tour',
          type: QuestionType.GRID,
          displayStyle: 'stars',
          required: true,
          rows: isEn
            ? [
                { id: 'appearance', label: 'Appearance & Grooming' },
                { id: 'hospitality', label: 'Hospitality & Service Attitude' },
                { id: 'knowledge', label: 'Destination Knowledge & Information' },
                { id: 'communication', label: 'Communication & Coordination Clarity' },
                { id: 'problem_solving', label: 'Problem Handling Ability' }
              ]
            : [
                { id: 'appearance', label: 'Penampilan & Kerapian' },
                { id: 'hospitality', label: 'Keramahan & Sikap Pelayanan' },
                { id: 'knowledge', label: 'Pengetahuan Destinasi & Informasi' },
                { id: 'communication', label: 'Kejelasan Komunikasi & Koordinasi' },
                { id: 'problem_solving', label: 'Kemampuan Menangani Masalah' }
              ],
          options: starOptions
        }
      ]
    },
    {
      id: 4,
      code: 'GRP004',
      title: isEn ? 'Local Guide Service' : 'Layanan Local Guide',
      shortTitle: 'Local Guide',
      iconKey: 'local_guide',
      subtitle: isEn
        ? 'About the local guide at your destination'
        : 'Tentang pemandu lokal di destinasi',
      badge: isEn ? 'Step 4 of 9' : 'Langkah 4 dari 9',
      questions: [
        {
          id: 'q5_has_local_guide',
          number: '5',
          text: isEn
            ? 'Was your group accompanied by a Local Guide?'
            : 'Apakah grup Anda didampingi pemandu lokal (Local Guide)?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Yes, accompanied by a Local Guide', value: 'yes' },
                { label: 'No Local Guide', value: 'no' }
              ]
            : [
                { label: 'Ya, didampingi Local Guide', value: 'yes' },
                { label: 'Tidak didampingi Local Guide', value: 'no' }
              ]
        },
        {
          id: 'q6_local_guide_service',
          number: '6',
          text: isEn ? 'Local Guide Performance' : 'Penilaian Kinerja Local Guide',
          subtitle: isEn
            ? 'Rate your destination guide from 1 to 5 stars'
            : 'Berikan penilaian bintang (1–5) selama pendampingan di destinasi',
          type: QuestionType.GRID,
          displayStyle: 'stars',
          required: true,
          conditionalOn: {
            questionId: 'q5_has_local_guide',
            value: 'yes'
          },
          rows: isEn
            ? [
                { id: 'lg_knowledge', label: 'Destination & Historical Knowledge' },
                { id: 'lg_hospitality', label: 'Friendliness & Hospitality' },
                { id: 'lg_language', label: 'Communication & Language Skills' },
                { id: 'lg_punctuality', label: 'Punctuality & Coordination' }
              ]
            : [
                { id: 'lg_knowledge', label: 'Pengetahuan Destinasi & Sejarah' },
                { id: 'lg_hospitality', label: 'Keramahan & Pelayanan' },
                { id: 'lg_language', label: 'Kemampuan Komunikasi & Bahasa' },
                { id: 'lg_punctuality', label: 'Ketepatan Waktu & Koordinasi' }
              ],
          options: starOptions
        }
      ]
    },
    {
      id: 5,
      code: 'GRP005',
      title: isEn ? 'Information Source' : 'Sumber Informasi',
      shortTitle: isEn ? 'Info Source' : 'Sumber Info',
      iconKey: 'source',
      subtitle: isEn
        ? 'Help us get to know you better'
        : 'Bantu kami mengenal Anda lebih baik',
      badge: isEn ? 'Step 5 of 9' : 'Langkah 5 dari 9',
      questions: [
        {
          id: 'q7_info_source',
          number: '7',
          text: isEn
            ? 'Where did you hear about this tour product?'
            : 'Dari mana Anda mengetahui produk tour ini?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Social Media (Instagram / TikTok / Facebook)', value: 'social_media' },
                { label: 'Official Panorama JTB Website', value: 'website' },
                { label: 'Friend / Family Recommendation', value: 'word_of_mouth' },
                { label: 'Travel Fair / Exhibition', value: 'travel_fair' },
                { label: 'WhatsApp / Email Broadcast / Promo', value: 'promo_blast' },
                { label: 'Previous Trip (Repeat Customer)', value: 'repeat_customer' }
              ]
            : [
                { label: 'Media Sosial (Instagram / TikTok / Facebook)', value: 'social_media' },
                { label: 'Website Resmi Panorama JTB', value: 'website' },
                { label: 'Rekomendasi Teman / Keluarga', value: 'word_of_mouth' },
                { label: 'Travel Fair / Pameran Wisata', value: 'travel_fair' },
                { label: 'WhatsApp / Email Broadcast / Promo', value: 'promo_blast' },
                { label: 'Pelanggan Lama (Repeat Customer)', value: 'repeat_customer' }
              ]
        },
        {
          id: 'q8_first_contact',
          number: '8',
          text: isEn
            ? 'Which communication channel did you use when you first contacted us?'
            : 'Media komunikasi apa yang Anda gunakan ketika pertama kali menghubungi kami?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Official Panorama JTB WhatsApp', value: 'whatsapp' },
                { label: 'Phone / Call Center', value: 'phone' },
                { label: 'Direct Branch Visit', value: 'walk_in' },
                { label: 'Social Media Direct Message (IG / FB)', value: 'social_dm' },
                { label: 'Email / Website Inquiry', value: 'email_web' },
                { label: 'Personal Sales / Travel Agent Contact', value: 'sales_personal' }
              ]
            : [
                { label: 'WhatsApp Official Panorama JTB', value: 'whatsapp' },
                { label: 'Telepon / Call Center', value: 'phone' },
                { label: 'Kunjungan Langsung ke Kantor Cabang', value: 'walk_in' },
                { label: 'Direct Message Media Sosial (IG / FB)', value: 'social_dm' },
                { label: 'Email / Website Inquiry', value: 'email_web' },
                { label: 'Melalui Kontak Sales / Agent Pribadi', value: 'sales_personal' }
              ]
        }
      ]
    },
    {
      id: 6,
      code: 'GRP006',
      title: isEn ? 'Interests & Recommendation' : 'Minat & Rekomendasi',
      shortTitle: isEn ? 'Interests' : 'Minat & NPS',
      iconKey: 'interest',
      subtitle: isEn ? 'Your future journeys' : 'Masa depan perjalanan Anda',
      badge: isEn ? 'Step 6 of 9' : 'Langkah 6 dari 9',
      questions: [
        {
          id: 'q9_attraction',
          number: '9',
          text: isEn
            ? 'What made you interested in joining this tour?'
            : 'Apa yang membuat Anda tertarik mengikuti tour ini?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Attractive Route & Destinations', value: 'itinerary' },
                { label: 'Competitive Price & Promo Offer', value: 'price' },
                { label: 'Panorama JTB Brand Trust & Reputation', value: 'brand' },
                { label: 'Convenient Departure Dates', value: 'schedule' },
                { label: 'Complete Facilities (Quality Airlines & Hotels)', value: 'facilities' },
                { label: 'Recommendation from Friends / Family / Tour Leader', value: 'recommendation' }
              ]
            : [
                { label: 'Rute & Destinasi yang Menarik', value: 'itinerary' },
                { label: 'Harga & Penawaran Promo Kompetitif', value: 'price' },
                { label: 'Reputasi & Kepercayaan Brand Panorama JTB', value: 'brand' },
                { label: 'Tanggal Keberangkatan Sesuai Jadwal', value: 'schedule' },
                { label: 'Fasilitas Lengkap (Maskapai & Hotel Berkualitas)', value: 'facilities' },
                { label: 'Rekomendasi Teman / Keluarga / Tour Leader', value: 'recommendation' }
              ]
        },
        {
          id: 'q10_dream_destinations',
          number: '10',
          text: isEn
            ? 'What is your next dream destination?'
            : 'Apa destinasi impian Anda selanjutnya?',
          type: QuestionType.MULTIPLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Japan / South Korea', value: 'japan_korea' },
                { label: 'West Europe / East Europe / Scandinavia', value: 'europe' },
                { label: 'China / Taiwan / Hong Kong', value: 'greater_china' },
                { label: 'Australia / New Zealand', value: 'anz' },
                { label: 'United States / Canada', value: 'americas' },
                { label: 'Turkey / Middle East / Egypt', value: 'middle_east' },
                { label: 'Southeast Asia (Thailand, Vietnam, Singapore, etc.)', value: 'asean' },
                { label: 'Domestic Indonesia (Bali, Labuan Bajo, etc.)', value: 'domestic' }
              ]
            : [
                { label: 'Jepang / Korea Selatan', value: 'japan_korea' },
                { label: 'Eropa Barat / Eropa Timur / Skandinavia', value: 'europe' },
                { label: 'China / Taiwan / Hong Kong', value: 'greater_china' },
                { label: 'Australia / New Zealand', value: 'anz' },
                { label: 'Amerika Serikat / Kanada', value: 'americas' },
                { label: 'Turki / Timur Tengah / Mesir', value: 'middle_east' },
                { label: 'Asia Tenggara (Thailand, Vietnam, Singapura, dll)', value: 'asean' },
                { label: 'Domestik Indonesia (Bali, Labuan Bajo, dll)', value: 'domestic' }
              ]
        },
        {
          id: 'q11_nps',
          number: '11',
          text: isEn
            ? 'How likely are you to recommend Panorama JTB to your friends or colleagues?'
            : 'Seberapa besar kemungkinan Anda merekomendasikan Panorama JTB kepada teman atau kolega Anda?',
          type: QuestionType.SCALE,
          required: true,
          minLabel: isEn ? 'Very Unlikely' : 'Sangat Tidak Mungkin',
          maxLabel: isEn ? 'Very Likely' : 'Sangat Mungkin',
          options: Array.from({ length: 11 }, (_, i) => ({
            label: `${i}`,
            value: `${i}`
          }))
        },
        {
          id: 'q12_instagram',
          number: '12',
          text: isEn ? 'Your Instagram' : 'Instagram Anda',
          subtitle: isEn
            ? 'Optional — stay connected with your travel moments'
            : 'Opsional — bantu kami tetap terhubung dengan momen perjalanan Anda',
          type: QuestionType.TEXT,
          required: false,
          placeholder: isEn ? 'Example: @username' : 'Contoh: @namapengguna'
        }
      ]
    },
    {
      id: 7,
      code: 'GRP007',
      title: isEn ? 'Document Team Service' : 'Layanan tim dokumen',
      shortTitle: isEn ? 'Documents' : 'Tim Dokumen',
      iconKey: 'documents',
      subtitle: isEn
        ? 'How did our document team perform?'
        : 'Bagaimana kinerja tim dokumen kami',
      badge: isEn ? 'Step 7 of 9' : 'Langkah 7 dari 9',
      questions: [
        {
          id: 'q13_has_doc_team',
          number: '13',
          text: isEn
            ? 'Did you interact with our document team?'
            : 'Apakah Anda berinteraksi dengan tim pengurusan dokumen?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Yes, I interacted with the document team', value: 'yes' },
                { label: 'No, I did not', value: 'no' }
              ]
            : [
                { label: 'Ya, saya berhubungan dengan tim dokumen', value: 'yes' },
                { label: 'Tidak berhubungan dengan tim dokumen', value: 'no' }
              ]
        },
        {
          id: 'q14_doc_team_service',
          number: '14',
          text: isEn
            ? 'Visa & Document Assistance'
            : 'Penilaian Pengurusan Visa & Dokumen',
          subtitle: isEn
            ? 'Rate accuracy and speed of document handling (1–5 stars)'
            : 'Berikan penilaian bintang (1–5) untuk ketepatan dan keramahan proses berkas',
          type: QuestionType.GRID,
          displayStyle: 'stars',
          required: true,
          conditionalOn: {
            questionId: 'q13_has_doc_team',
            value: 'yes'
          },
          rows: isEn
            ? [
                { id: 'doc_clarity', label: 'Clarity of Document Requirements' },
                { id: 'doc_speed', label: 'Processing Speed & Accuracy' },
                { id: 'doc_attitude', label: 'Team Friendliness & Responsiveness' },
                { id: 'doc_coordination', label: 'Ease of Document Handover' }
              ]
            : [
                { id: 'doc_clarity', label: 'Kejelasan Informasi Persyaratan' },
                { id: 'doc_speed', label: 'Kecepatan & Ketepatan Proses' },
                { id: 'doc_attitude', label: 'Keramahan & Responsivitas Tim' },
                { id: 'doc_coordination', label: 'Kemudahan Koordinasi Penyerahan Berkas' }
              ],
          options: starOptions
        }
      ]
    },
    {
      id: 8,
      code: 'GRP008',
      title: isEn ? 'Sales & Marketing Staff Service' : 'Layanan staff sales/marketing',
      shortTitle: isEn ? 'Sales Team' : 'Tim Sales',
      iconKey: 'sales',
      subtitle: isEn
        ? 'How was the service of our sales staff?'
        : 'Bagaimana pelayanan staff sales kami',
      badge: isEn ? 'Step 8 of 9' : 'Langkah 8 dari 9',
      questions: [
        {
          id: 'q15_has_sales_team',
          number: '15',
          text: isEn
            ? 'Did you interact with our sales/marketing staff?'
            : 'Apakah Anda berinteraksi dengan staff sales/marketing?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Yes, I interacted with sales/marketing staff', value: 'yes' },
                { label: 'No, I did not', value: 'no' }
              ]
            : [
                { label: 'Ya, saya berhubungan dengan staff sales/marketing', value: 'yes' },
                { label: 'Tidak berhubungan dengan staff sales/marketing', value: 'no' }
              ]
        },
        {
          id: 'q16_sales_team_service',
          number: '16',
          text: isEn
            ? 'Consultation & Booking Service'
            : 'Penilaian Konsultasi & Pendaftaran',
          subtitle: isEn
            ? 'Rate our sales team during consultation and booking (1–5 stars)'
            : 'Berikan penilaian bintang (1–5) untuk pelayanan tim sales saat konsultasi & pendaftaran',
          type: QuestionType.GRID,
          displayStyle: 'stars',
          required: true,
          conditionalOn: {
            questionId: 'q15_has_sales_team',
            value: 'yes'
          },
          rows: isEn
            ? [
                { id: 'sales_hospitality', label: 'Friendliness & Readiness to Serve' },
                { id: 'sales_product', label: 'Tour Product Understanding & Explanation' },
                { id: 'sales_accuracy', label: 'Accuracy of Pricing & Schedule Info' },
                { id: 'sales_followup', label: 'Follow-Up Responsiveness' }
              ]
            : [
                { id: 'sales_hospitality', label: 'Keramahan & Kesigapan Melayani' },
                { id: 'sales_product', label: 'Pemahaman & Penjelasan Produk Tour' },
                { id: 'sales_accuracy', label: 'Ketepatan Informasi Harga & Jadwal' },
                { id: 'sales_followup', label: 'Responsivitas Follow-Up' }
              ],
          options: starOptions
        },
        {
          id: 'q17_repeat_with_tl',
          number: '17',
          text: isEn
            ? 'Would you be interested in joining another tour with the same Tour Leader from this trip?'
            : 'Apakah Anda tertarik untuk kembali mengikuti tour bersama Tour Leader yang mendampingi perjalanan Anda kali ini?',
          type: QuestionType.SINGLE_CHOICE,
          required: true,
          options: isEn
            ? [
                { label: 'Yes', value: 'yes' },
                { label: 'No', value: 'no' }
              ]
            : [
                { label: 'Ya', value: 'yes' },
                { label: 'Tidak', value: 'no' }
              ]
        }
      ]
    },
    {
      id: 9,
      code: 'GRP009',
      title: isEn ? 'Share Experience' : 'Ceritakan pengalaman anda',
      shortTitle: isEn ? 'Experience' : 'Pengalaman',
      iconKey: 'story',
      subtitle: isEn
        ? 'Share the highlights, impressions, and journey experience with Panorama JTB.'
        : 'Ceritakan keseruan, kesan dan pengalaman perjalanan Anda bersama Panorama JTB.',
      badge: isEn ? 'Step 9 of 9' : 'Langkah 9 dari 9',
      questions: [
        {
          id: 'q18_experience_story',
          number: '18',
          text: isEn ? 'Share Experience' : 'Ceritakan pengalaman anda',
          subtitle: isEn
            ? 'Share the highlights, impressions, and journey experience with Panorama JTB.'
            : 'Ceritakan keseruan, kesan dan pengalaman perjalanan Anda bersama Panorama JTB.',
          type: QuestionType.TEXT_AREA,
          required: true,
          isLarge: true,
          placeholder: isEn ? 'Share your experience here' : 'Bagikan pengalaman Anda di sini'
        }
      ]
    }
  ];
};

export const SURVEY_STEPS: SurveyStep[] = getSurveySteps('id');
