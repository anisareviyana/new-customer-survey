import { Language } from './types';
import eiffelImg from './src/assets/images/west_europe_eiffel_1797489038301.jpg';
import amsterdamImg from './src/assets/images/west_europe_amsterdam_1797489038692.jpg';
import swissAlpsImg from './src/assets/images/west_europe_swiss_alps_1797489039167.jpg';

export type TripTabKey = 'detail' | 'itinerary' | 'notes' | 'photos';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  meals?: string[];
  landmarks?: {
    name: string;
    image: string;
    location: string;
  }[];
}

export interface TripDetailContent {
  location: string;
  promptTitle: string;
  promptBody: string;
  promptCta: string;
  promptDoneCta: string;
  submittedMessage: string;
  tabs: Record<TripTabKey, string>;
  days: ItineraryDay[];
  detailItems: { label: string; value: string }[];
  notes: { title: string; body: string }[];
  gallery: { title: string; location: string; image: string }[];
}

export const getTripDetailContent = (lang: Language): TripDetailContent => {
  const isEn = lang === 'en';

  return {
    location: 'Paris · Brussels · Amsterdam · Zurich',
    promptTitle: isEn ? 'Thank you' : 'Terima kasih',
    promptBody: isEn
      ? 'Mr. Taufik, thank you for being part of our journey. Your feedback matters — please fill in the survey within three days of your return. We look forward to welcoming you back!'
      : 'Bapak/Ibu Taufik, terima kasih telah menjadi bagian dari perjalanan bersama kami. Masukan Anda sangat berarti — mohon isi survei dalam tiga hari setelah kepulangan Anda. Kami menantikan perjalanan berikutnya!',
    promptCta: isEn ? 'Submit survey' : 'Isi survei',
    promptDoneCta: isEn ? 'Already submitted · View receipt' : 'Sudah dikirim · Lihat status',
    submittedMessage: isEn
      ? "Thank you for taking part! You've already submitted this survey. We appreciate your input and hope to see you in future surveys."
      : 'Terima kasih telah berpartisipasi! Anda sudah mengirimkan survei ini. Kami sangat menghargai masukan Anda dan berharap dapat bertemu di survei perjalanan berikutnya.',
    tabs: {
      detail: 'Detail',
      itinerary: 'Itinerary',
      notes: isEn ? 'Notes' : 'Catatan',
      photos: isEn ? 'Photos' : 'Foto'
    },
    days: isEn
      ? [
          {
            day: 1,
            title: 'Day 1: Jakarta – Paris',
            description:
              'Gather at Soekarno-Hatta International Airport for your overnight flight to Paris. Upon arrival, transfer to the hotel for check-in and rest before beginning your West Europe exploration. Hotel: Mercure Paris Centre or similar.',
            meals: ['Meals on Board'],
            landmarks: [
              { name: 'Eiffel Tower', location: 'Paris, France', image: eiffelImg },
              { name: 'Champ de Mars', location: 'Paris, France', image: swissAlpsImg }
            ]
          },
          {
            day: 2,
            title: 'Day 2: Paris City Tour',
            description:
              'Morning city tour visiting Eiffel Tower photo stop, Arc de Triomphe, Champs-Élysées, Place de la Concorde, and free shopping time at Galeries Lafayette.',
            meals: ['Breakfast', 'Lunch', 'Dinner'],
            landmarks: [
              { name: 'Eiffel Tower', location: 'Paris, France', image: eiffelImg }
            ]
          },
          {
            day: 3,
            title: 'Day 3: Paris – Brussels – Amsterdam',
            description:
              'Travel north to Brussels for a photo stop at the Atomium and Grand Place before continuing to Amsterdam. Enjoy an evening canal-side stroll through the historic district.',
            meals: ['Breakfast', 'Lunch', 'Dinner'],
            landmarks: [
              { name: 'Amsterdam Canals', location: 'Amsterdam, Netherlands', image: amsterdamImg },
              { name: 'Eiffel Departure', location: 'Paris, France', image: eiffelImg }
            ]
          },
          {
            day: 4,
            title: 'Day 4: Amsterdam – Zaanse Schans – Cologne',
            description:
              'Visit the traditional windmill village of Zaanse Schans, experience an Amsterdam glass-top canal cruise, and continue toward Cologne to admire its Gothic cathedral.',
            meals: ['Breakfast', 'Dinner'],
            landmarks: [
              { name: 'Historic Canal Bridge', location: 'Amsterdam, Netherlands', image: amsterdamImg }
            ]
          },
          {
            day: 5,
            title: 'Day 5: Lucerne – Swiss Alps – Jakarta',
            description:
              'Ascend toward the snow-capped Swiss Alps, stroll past Lake Lucerne and the Lion Monument, then transfer to Zurich Airport for your return journey to Jakarta.',
            meals: ['Breakfast', 'Lunch'],
            landmarks: [
              { name: 'Swiss Alps & Lake', location: 'Lucerne, Switzerland', image: swissAlpsImg },
              { name: 'Amsterdam Highlights', location: 'Netherlands', image: amsterdamImg }
            ]
          }
        ]
      : [
          {
            day: 1,
            title: 'Day 1: Jakarta – Paris',
            description:
              'Berkumpul di Bandara Soekarno-Hatta untuk memulai perjalanan menuju Paris. Setibanya di Paris, Anda akan diantar menuju hotel untuk beristirahat sebelum menjelajahi Eropa Barat. Hotel: Mercure Paris Centre atau setaraf.',
            meals: ['Makan di Pesawat'],
            landmarks: [
              { name: 'Menara Eiffel', location: 'Paris, Prancis', image: eiffelImg },
              { name: 'Champ de Mars', location: 'Paris, Prancis', image: swissAlpsImg }
            ]
          },
          {
            day: 2,
            title: 'Day 2: Wisata Kota Paris',
            description:
              'Setelah sarapan di hotel, nikmati tur kota Paris mengunjungi area Menara Eiffel, Arc de Triomphe, Champs-Élysées, Place de la Concorde, dan waktu berbelanja di Galeries Lafayette.',
            meals: ['Sarapan', 'Makan Siang', 'Makan Malam'],
            landmarks: [
              { name: 'Menara Eiffel', location: 'Paris, Prancis', image: eiffelImg }
            ]
          },
          {
            day: 3,
            title: 'Day 3: Paris – Brussels – Amsterdam',
            description:
              'Perjalanan dilanjutkan menuju Brussels untuk berfoto di Atomium dan Grand Place sebelum tiba di Amsterdam untuk makan malam dan beristirahat.',
            meals: ['Sarapan', 'Makan Siang', 'Makan Malam'],
            landmarks: [
              { name: 'Kanal Amsterdam', location: 'Amsterdam, Belanda', image: amsterdamImg },
              { name: 'Menara Eiffel', location: 'Paris, Prancis', image: eiffelImg }
            ]
          },
          {
            day: 4,
            title: 'Day 4: Amsterdam – Zaanse Schans – Cologne',
            description:
              'Mengunjungi desa kincir angin tradisional Zaanse Schans, mengikuti Canal Cruise menyusuri kanal klasik Amsterdam, lalu melanjutkan perjalanan menuju Cologne.',
            meals: ['Sarapan', 'Makan Malam'],
            landmarks: [
              { name: 'Jembatan Kanal Klasik', location: 'Amsterdam, Belanda', image: amsterdamImg }
            ]
          },
          {
            day: 5,
            title: 'Day 5: Lucerne – Pegunungan Alpen – Jakarta',
            description:
              'Menikmati panorama Pegunungan Alpen Swiss bersalju, berfoto di Danau Lucerne dan Lion Monument, sebelum menuju bandara Zurich untuk penerbangan kembali ke Jakarta.',
            meals: ['Sarapan', 'Makan Siang'],
            landmarks: [
              { name: 'Pegunungan Alpen Swiss', location: 'Lucerne, Swiss', image: swissAlpsImg },
              { name: 'Kanal Amsterdam', location: 'Belanda', image: amsterdamImg }
            ]
          }
        ],
    detailItems: isEn
      ? [
          { label: 'Tour Package', value: 'Experience West Europe (10 Days)' },
          { label: 'Departure & Return', value: '14 Oct 2026 – 23 Oct 2026' },
          { label: 'Countries Visited', value: 'France · Belgium · Netherlands · Germany · Switzerland' },
          { label: 'Accommodation', value: '4-Star International Hotels (Twin Sharing)' },
          { label: 'Tour Leader', value: 'Panorama JTB Certified Tour Leader' }
        ]
      : [
          { label: 'Paket Perjalanan', value: 'Experience West Europe (10 Hari)' },
          { label: 'Tanggal Perjalanan', value: '14 Oktober 2026 – 23 Oktober 2026' },
          { label: 'Negara yang Dikunjungi', value: 'Prancis · Belgia · Belanda · Jerman · Swiss' },
          { label: 'Akomodasi', value: 'Hotel Bintang 4 Internasional' },
          { label: 'Pendampingan', value: 'Tour Leader & Local Guide Panorama JTB' }
        ],
    notes: isEn
      ? [
          {
            title: 'Survey Submission Window',
            body: 'Kindly complete your trip satisfaction survey within 3 days after returning so our team can review feedback promptly.'
          },
          {
            title: 'Weather & Attire Reminder',
            body: 'Mid-October in West Europe brings crisp autumn weather (8°C–16°C). Layering with a light windproof jacket is recommended.'
          },
          {
            title: 'Travel Documents & Assistance',
            body: 'Keep your passport and Schengen visa copy accessible during cross-border coach transfers.'
          }
        ]
      : [
          {
            title: 'Batas Pengisian Survei',
            body: 'Mohon lengkapi survei kepuasan pelanggan dalam waktu 3 hari setelah kepulangan agar masukan Anda dapat segera kami tindak lanjuti.'
          },
          {
            title: 'Cuaca & Perlengkapan',
            body: 'Pertengahan Oktober di Eropa Barat memasuki musim gugur yang sejuk (8°C–16°C). Disarankan membawa jaket hangat dan sepatu berjalan yang nyaman.'
          },
          {
            title: 'Dokumen Perjalanan',
            body: 'Pastikan paspor dan salinan visa Schengen selalu tersimpan aman dan mudah diakses saat perjalanan lintas negara.'
          }
        ],
    gallery: [
      {
        title: isEn ? 'Eiffel Tower at Golden Hour' : 'Menara Eiffel Saat Senja',
        location: isEn ? 'Paris, France' : 'Paris, Prancis',
        image: eiffelImg
      },
      {
        title: isEn ? 'Amsterdam Historic Canals' : 'Kanal Klasik Amsterdam',
        location: isEn ? 'Amsterdam, Netherlands' : 'Amsterdam, Belanda',
        image: amsterdamImg
      },
      {
        title: isEn ? 'Swiss Alps & Emerald Valley' : 'Pegunungan Alpen & Lembah Swiss',
        location: isEn ? 'Lucerne, Switzerland' : 'Lucerne, Swiss',
        image: swissAlpsImg
      }
    ]
  };
};
