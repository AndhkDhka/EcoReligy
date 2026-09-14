/**
 * data.js
 * Single source of truth for all destination, culinary, and product content.
 * Keeping content in one module means every page (home, map, detail, tracker)
 * reads from the same records instead of duplicating copy.
 */

const DESTINATIONS = [
  {
    id: "sunan-giri",
    order: 1,

    name: {
      id: "Makam Sunan Giri",
      en: "Tomb of Sunan Giri"
    },

    category: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    categoryIcon: "moon-star",

    coords: [-7.1225, 112.6528],

    duration: {
      id: "1,5 – 2 jam",
      en: "1.5 – 2 hours"
    },

    rating: 4.9,
    radiusMeters: 150,

    cover: "assets/Document/Makam Sunan Giri.png",

    gallery: [
      "assets/Document/Gapura.jpg",
      "assets/Document/Ornamen masjid.jpg",
      "assets/Document/Sunan Prapen.jpg"
    ],

    excerpt: {
      id: "Kompleks makam Sunan Giri, salah satu Wali Songo, yang terletak di atas bukit dengan akses melalui deretan anak tangga batu yang menjadi tujuan utama wisata religi di Gresik.",
      en: "The resting place of Sunan Giri, one of the Wali Songo, set on a quiet hill reached by a long stone stairway."
    },

    story: [
      {
        id: "Sunan Giri yang memiliki nama asli Raden Paku merupakan salah satu dari sembilan Wali Songo yang berperan besar dalam penyebaran Islam di Pulau Jawa pada abad ke-15 hingga ke-16. Beliau mendirikan pusat pendidikan Islam di Bukit Giri yang kemudian berkembang menjadi salah satu pusat keilmuan paling berpengaruh di Nusantara.",
        en: "Sunan Giri, born Raden Paku, was one of the nine Wali Songo credited with spreading Islam across Java in the 15th and 16th centuries. He founded a religious school on Giri Hill that grew into one of the archipelago's most influential centres of Islamic learning."
      },
      {
        id: "Kompleks makam berada di kawasan perbukitan dan dapat dicapai melalui ratusan anak tangga batu yang diapit pepohonan kamboja tua. Banyak peziarah berhenti sejenak di gapura paduraksa sebelum memasuki area utama makam yang dinaungi bangunan kayu berukir khas Jawa.",
        en: "The complex sits above the city, reached by a stairway of hand-cut stone flanked by old frangipani trees. Pilgrims often pause at the historic split gateway before entering the inner courtyard where the tomb rests beneath a beautifully carved wooden pavilion."
      },
      {
        id: "Menurut tradisi masyarakat, Sunan Giri juga dikenal sebagai pencipta berbagai permainan dan tembang Jawa klasik yang masih diajarkan kepada anak-anak hingga sekarang. Hal tersebut mencerminkan pendekatan dakwah beliau yang memadukan ajaran agama dengan budaya lokal.",
        en: "Local tradition holds that Sunan Giri also composed several classical Javanese songs and children's games still taught today, reflecting his unique approach of blending Islamic teachings with local culture."
      }
    ],

    facts: [
      {
        id: "Merupakan salah satu dari sembilan Wali Songo yang dihormati di Pulau Jawa.",
        en: "One of the Wali Songo, the nine revered saints of Java."
      },
      {
        id: "Kompleks makam memiliki Gapura Paduraksa berusia ratusan tahun yang menjadi ikon kawasan.",
        en: "The complex includes a centuries-old carved Paduraksa gateway."
      },
      {
        id: "Waktu terbaik untuk berkunjung adalah pagi hari sebelum cuaca menjadi panas dan kawasan mulai ramai.",
        en: "Best visited early in the morning before the stairway warms in the sun."
      }
    ],

    nearbyCulinary: [
      "pudak",
      "nasi-krawu"
    ],

    nearbyProducts: [
      "songkok",
      "pudak-product"
    ]
  },
  {
    id: "malik-ibrahim",
    order: 2,

    name: {
      id: "Makam Maulana Malik Ibrahim",
      en: "Tomb of Maulana Malik Ibrahim"
    },

    category: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    categoryIcon: "moon-star",

    coords: [-7.1543, 112.6541],

    duration: {
      id: "1 – 1,5 jam",
      en: "1 – 1.5 hours"
    },

    rating: 4.8,
    radiusMeters: 130,

    cover: "assets/Document/sunan maulana malik ibrahim.png",

    gallery: [
      "assets/Document/Batu nisan.jpg",
      "assets/Document/makam-maulana-ishaq.jpg",
      "assets/Document/makam siti fatima.png"
    ],

    excerpt: {
      id: "Makam Maulana Malik Ibrahim diyakini sebagai makam penyebar Islam pertama di Pulau Jawa dan menjadi salah satu destinasi ziarah paling penting di Indonesia.",
      en: "Believed to be the earliest known Islamic missionary in Java, his tomb remains one of the most visited pilgrimage sites on the island."
    },

    story: [
      {
        id: "Maulana Malik Ibrahim dikenal sebagai pelopor penyebaran Islam di Pulau Jawa dan sering disebut sebagai Wali pertama sebelum era Wali Songo berkembang. Beliau diperkirakan tiba di wilayah Gresik pada akhir abad ke-14 melalui jalur perdagangan internasional yang ramai di pesisir utara Jawa.",
        en: "Maulana Malik Ibrahim is widely regarded as the earliest Islamic missionary in Java and is often considered the predecessor of the Wali Songo. He arrived near Gresik's old harbour in the late 14th century through the thriving maritime trade routes."
      },
      {
        id: "Kompleks makam memiliki arsitektur sederhana namun sarat nilai sejarah. Batu nisan yang terbuat dari batu impor diyakini dibawa oleh kapal dagang dari Gujarat atau Persia, menjadi bukti eratnya hubungan perdagangan internasional Gresik pada masa lampau.",
        en: "The tomb complex is modest yet historically significant. Its gravestone, carved from imported stone believed to have arrived aboard merchant ships from Gujarat or Persia, reflects Gresik's important role as an international trading port centuries ago."
      },
      {
        id: "Suasana di kawasan makam terasa tenang dan khusyuk. Banyak peziarah memilih datang pada waktu subuh atau setelah salat Maghrib ketika jumlah pengunjung mulai berkurang sehingga suasana ibadah dan refleksi menjadi lebih mendalam.",
        en: "Visitors often appreciate the peaceful atmosphere compared with the busier Sunan Giri complex. Many pilgrims arrive at dawn or shortly after Maghrib prayer, when the courtyard becomes quieter and the historic stone monument is beautifully illuminated."
      }
    ],

    facts: [
      {
        id: "Diyakini sebagai tokoh penyebar Islam pertama yang datang ke Pulau Jawa melalui Pelabuhan Gresik.",
        en: "Believed to be the first Islamic missionary to reach Java through the Port of Gresik."
      },
      {
        id: "Batu nisannya merupakan salah satu prasasti Islam tertua yang masih terpelihara di Nusantara.",
        en: "His gravestone is among the oldest surviving Islamic inscriptions in the Indonesian archipelago."
      },
      {
        id: "Terletak tidak jauh dari kawasan Kota Lama Gresik yang memiliki bangunan bersejarah peninggalan kolonial.",
        en: "Located within walking distance of Gresik's historic old town and its colonial-era heritage buildings."
      }
    ],

    nearbyCulinary: [
      "nasi-krawu",
      "bandeng"
    ],

    nearbyProducts: [
      "batik",
      "songkok"
    ]
  },
  {
    id: "bandar-grissee",
    order: 3,

    name: {
      id: "Bandar Grissee",
      en: "Bandar Grissee"
    },

    category: {
      id: "Wisata Heritage",
      en: "Heritage Journey"
    },

    categoryIcon: "landmark",

    coords: [-7.1602, 112.6497],

    duration: {
      id: "45 menit – 1 jam",
      en: "45 minutes – 1 hour"
    },

    rating: 4.6,
    radiusMeters: 110,

    cover: "assets/Document/bandar grise.png",

    gallery: [
      "assets/Document/Picture1.jpg",
      "assets/Document/kligrafi.jpg",
      "assets/Document/sunan sunan.png"
    ],

    excerpt: {
      id: "Kawasan pelabuhan bersejarah Gresik yang telah direvitalisasi, tempat kapal dagang dari berbagai penjuru dunia dahulu melakukan aktivitas perdagangan rempah, garam, dan komoditas penting Nusantara.",
      en: "A restored stretch of Gresik's old trading harbour, where warehouses and jetties once handled spice and salt bound for the wider archipelago."
    },

    story: [
      {
        id: "Jauh sebelum Malaka dan Batavia berkembang menjadi pusat perdagangan, Gresik telah dikenal sebagai salah satu pelabuhan terpenting di Nusantara. Pedagang dari Tiongkok, Arab, Gujarat, hingga berbagai wilayah Asia Tenggara singgah di pelabuhan ini untuk memperdagangkan rempah-rempah, garam, kain, dan berbagai komoditas lainnya.",
        en: "Long before Malacca and Batavia rose to prominence, Gresik was already known as 'Java's gate of trade,' welcoming Chinese, Arab, Gujarati, and other merchants who traded spices, salt, cotton, and many valuable goods."
      },
      {
        id: "Bandar Grissee saat ini dikembangkan sebagai kawasan wisata heritage yang menghadirkan kembali suasana pelabuhan bersejarah. Bangunan gudang tua direstorasi, jalur pejalan kaki dibangun di sepanjang kanal lama, serta berbagai papan informasi menceritakan sejarah kapal-kapal dan aktivitas perdagangan yang pernah berlangsung di kawasan ini.",
        en: "Today, Bandar Grissee has been revitalised as a heritage waterfront destination. Restored warehouse façades, a promenade along the historic canal, and interpretive panels allow visitors to experience the atmosphere of Gresik's historic trading port."
      },
      {
        id: "Menjelang sore hingga malam hari, kawasan ini berubah menjadi ruang publik yang hidup. Aneka kuliner kaki lima, pertunjukan seni, serta suasana tepi pelabuhan menjadikan Bandar Grissee tidak hanya sebagai destinasi sejarah, tetapi juga tempat berkumpul yang populer bagi masyarakat dan wisatawan.",
        en: "In the evening, the waterfront comes alive with local food stalls, cultural performances, and community activities, making Bandar Grissee not only a heritage destination but also one of Gresik's favourite gathering places."
      }
    ],

    facts: [
      {
        id: "Pada masa lalu Gresik merupakan salah satu pelabuhan perdagangan tersibuk di Pulau Jawa.",
        en: "Historically, Gresik was one of the busiest trading ports on the island of Java."
      },
      {
        id: "Kawasan ini mempertahankan dan merestorasi arsitektur gudang pelabuhan dari era perdagangan maritim.",
        en: "The precinct preserves and restores warehouse architecture from Gresik's historic maritime trading era."
      },
      {
        id: "Menjadi destinasi favorit pada malam hari karena promenade, wisata kuliner, dan suasana tepi pelabuhannya.",
        en: "Especially popular in the evening for its waterfront promenade, street food, and lively atmosphere."
      }
    ],

    nearbyCulinary: [
      "rujak-cingur",
      "bandeng"
    ],

    nearbyProducts: [
      "batik"
    ]
  },
  {
    id: "kampung-kemasan",
    order: 4,

    name: {
      id: "Kampung Kemasan",
      en: "Kampung Kemasan"
    },

    category: {
      id: "Wisata Heritage",
      en: "Heritage Journey"
    },

    categoryIcon: "landmark",

    coords: [-7.1611, 112.6558],

    duration: {
      id: "1 jam",
      en: "1 hour"
    },

    rating: 4.7,
    radiusMeters: 130,

    cover: "assets/Document/kampung kemasan.png",

    gallery: [
      "assets/Document/Masjid Jami.jpg",
      "assets/Document/ikan sembilang.png",
      "assets/Document/kampung kemasan.png"
    ],

    excerpt: {
      id: "Kawasan bersejarah yang dipenuhi rumah-rumah saudagar dari awal abad ke-20 dengan perpaduan arsitektur Tionghoa, Belanda, dan Jawa, yang dahulu menjadi pusat para pedagang emas serta logam di Gresik.",
      en: "A row of early-1900s merchant houses blending Chinese, Dutch, and Javanese architecture, once home to Gresik's gold and copper traders."
    },

    story: [
      {
        id: "Nama Kampung Kemasan berasal dari kata 'kemasan' yang merujuk pada para pengrajin emas dan logam yang dahulu menetap di kawasan ini. Rumah-rumah megah yang berdiri di sepanjang jalan dibangun oleh keluarga saudagar Tionghoa-Jawa pada awal abad ke-20 dengan memadukan atap bergaya Tionghoa, fasad kolonial Belanda, serta ukiran kayu khas Jawa.",
        en: "Kampung Kemasan takes its name from the word 'kemasan,' referring to the goldsmiths and metalworkers who once lived along this street. The elegant houses were built by wealthy Chinese-Javanese merchant families in the early 20th century, blending Chinese rooflines, Dutch colonial façades, and traditional Javanese wood carvings."
      },
      {
        id: "Sebagian besar bangunan di kawasan ini masih dimiliki dan dihuni oleh keluarga keturunan pemilik aslinya. Kehidupan sehari-hari masyarakat tetap berlangsung di antara bangunan bersejarah, menciptakan suasana yang autentik dan berbeda dari kawasan museum pada umumnya.",
        en: "Many of the historic houses remain privately owned and occupied today, giving the neighbourhood a warm and authentic atmosphere rather than the quiet feel of an open-air museum. Daily life continues among buildings that have stood for more than a century."
      },
      {
        id: "Wisatawan dapat mengikuti jalur berjalan kaki yang melewati deretan bangunan terbaik di Kampung Kemasan. Setiap rumah memiliki kisah tersendiri mengenai keluarga yang membangunnya serta aktivitas perdagangan yang pernah menjadikan Gresik sebagai salah satu kota pelabuhan terpenting di Nusantara.",
        en: "A pleasant walking route leads visitors past several of Kampung Kemasan's best-preserved heritage houses. Informational plaques explain the history of each family, their businesses, and the important role they played in Gresik's flourishing maritime trade."
      }
    ],

    facts: [
      {
        id: "Nama Kampung Kemasan berasal dari komunitas pengrajin emas dan pedagang logam yang dahulu menetap di kawasan ini.",
        en: "Named after the goldsmiths and metal traders who once lived and worked here."
      },
      {
        id: "Bangunan-bangunannya memadukan arsitektur Tionghoa, kolonial Belanda, dan tradisional Jawa dalam satu fasad yang unik.",
        en: "Its buildings combine Chinese, Dutch colonial, and Javanese architectural styles in a single façade."
      },
      {
        id: "Sebagian besar rumah masih dihuni oleh pemiliknya sehingga kawasan ini tetap menjadi permukiman hidup, bukan sekadar museum.",
        en: "Most buildings remain privately inhabited, preserving Kampung Kemasan as a living heritage neighbourhood rather than a museum."
      }
    ],

    nearbyCulinary: [
      "nasi-krawu",
      "rujak-cingur"
    ],

    nearbyProducts: [
      "batik",
      "pudak-product"
    ]
  },
  {
    id: "sunan-prapen",
    order: 5,

    name: {
      id: "Makam Sunan Prapen",
      en: "Tomb of Sunan Prapen"
    },

    category: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    categoryIcon: "moon-star",

    coords: [-7.1245, 112.6485],

    duration: {
      id: "1 – 1,5 jam",
      en: "1 – 1.5 hours"
    },

    rating: 4.7,
    radiusMeters: 130,

    cover: "assets/Document/Sunan Prapen.jpg",

    gallery: [
      "assets/images/destinations/sunan-prapen/gallery-1.webp",
      "assets/images/destinations/sunan-prapen/gallery-2.webp"
    ],

    excerpt: {
      id: "Makam penguasa keempat Giri Kedaton yang membawa kejayaan Giri pada abad ke-16, terletak di puncak bukit Klangonan sekitar 400 meter dari Makam Sunan Giri, dengan gapura berukir dan sepasang arca naga penjaga tangga.",
      en: "The tomb of Giri Kedaton's fourth ruler, who brought the sultanate to its golden age in the 16th century, set on a hilltop in Klangonan about 400 metres from the Sunan Giri complex, guarded by a carved gateway and a pair of dragon statues."
    },

    story: [
      {
        id: "Sunan Prapen, atau Syekh Maulana Fatichal, adalah cucu Sunan Giri dan putra Sunan Dalem (Syekh Maulana Zainal Abidin). Ia memimpin Kerajaan Giri Kedaton sebagai penguasa keempat dari sekitar tahun 1548 hingga 1605, periode yang oleh banyak sejarawan dianggap sebagai masa kejayaan Giri sebagai pusat keagamaan dan politik di pesisir utara Jawa.",
        en: "Sunan Prapen, born Syekh Maulana Fatichal, was Sunan Giri's grandson and the son of Sunan Dalem. He ruled the Giri Kedaton sultanate as its fourth leader from roughly 1548 to 1605, a period many historians regard as Giri's golden age as a religious and political centre on Java's north coast."
      },
      {
        id: "Selain dikenal sebagai pemimpin, Sunan Prapen juga dicatat sebagai pujangga dan empu keris, salah satu karyanya yang terkenal bernama keris Suro Angun-angun. VOC bahkan menyebutnya sebagai 'Paus Islam' karena perannya memberikan pengesahan spiritual kepada raja-raja Demak dan Pajang yang baru dinobatkan.",
        en: "Beyond his rule, Sunan Prapen was also known as a scholar and a skilled keris-maker, credited with the renowned Suro Angun-angun blade. The VOC even referred to him as the 'Islamic Pope' of Java for the spiritual legitimacy he conferred on newly crowned rulers of Demak and Pajang."
      },
      {
        id: "Kompleks makam berada di puncak bukit terpisah, dicapai melalui undakan batu yang cukup tinggi. Salah satu daya tarik unik di sepanjang tangga adalah batu watu dodok atau yoni, yang menurut kepercayaan setempat dapat membantu pasangan yang mendambakan keturunan. Di area yang sama juga dimakamkan dua penguasa Giri berikutnya, yaitu Panembahan Kawis Guwo dan Panembahan Agung.",
        en: "The tomb complex sits on its own hilltop, reached by a steep stone stairway. One curious feature along the climb is a flat stone known locally as watu dodok, or yoni, believed by locals to help couples hoping to conceive. Two later rulers of Giri, Panembahan Kawis Guwo and Panembahan Agung, are also buried within the same complex."
      }
    ],

    facts: [
      {
        id: "Merupakan makam penguasa keempat Dinasti Giri Kedaton yang memerintah sekitar tahun 1548–1605.",
        en: "The tomb of Giri Kedaton's fourth ruler, who reigned from roughly 1548 to 1605."
      },
      {
        id: "Dijuluki VOC sebagai 'Paus Islam' karena perannya melantik raja-raja Demak dan Pajang.",
        en: "Nicknamed the 'Islamic Pope' by the VOC for his role in installing the rulers of Demak and Pajang."
      },
      {
        id: "Terletak sekitar 400 meter dari Makam Sunan Giri, dilengkapi tangga batu dan gapura berukir.",
        en: "Located roughly 400 metres from the Tomb of Sunan Giri, reached by a stone stairway and a carved gateway."
      }
    ],

    nearbyCulinary: [
      "nasi-krawu",
      "legen"
    ],

    nearbyProducts: [
      "songkok",
      "kerajinan-lokal"
    ]
  },
  {
    id: "nyai-ageng-pinatih",
    order: 6,

    name: {
      id: "Makam Nyai Ageng Pinatih",
      en: "Tomb of Nyai Ageng Pinatih"
    },

    category: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    categoryIcon: "moon-star",

    coords: [-7.1525, 112.6535],

    duration: {
      id: "45 menit – 1 jam",
      en: "45 minutes – 1 hour"
    },

    rating: 4.6,
    radiusMeters: 110,

    cover: "assets/Document/Makam Nyai.png",

    gallery: [
      "assets/images/destinations/nyai-ageng-pinatih/gallery-1.webp",
      "assets/images/destinations/nyai-ageng-pinatih/gallery-2.webp"
    ],

    excerpt: {
      id: "Makam ibu angkat Sunan Giri dan Syahbandar perempuan pertama di Pelabuhan Gresik, terletak di Kelurahan Kebungson tak jauh dari alun-alun kota, menjadi pelengkap ziarah bagi peziarah Sunan Giri.",
      en: "The resting place of Sunan Giri's adoptive mother and Gresik's first female harbourmaster, located in Kebungson near the town square—often visited as a companion stop for pilgrims of Sunan Giri."
    },

    story: [
      {
        id: "Nyai Ageng Pinatih, juga dikenal sebagai Nyai Gede Pinatih, adalah seorang saudagar kaya dan berpengaruh pada masa Kerajaan Majapahit. Ia diangkat sebagai Syahbandar Gresik, menjadikannya salah satu perempuan pertama di Nusantara yang memegang jabatan pengawas pelabuhan dan bea cukai perdagangan asing.",
        en: "Nyai Ageng Pinatih, also known as Nyai Gede Pinatih, was a wealthy and influential merchant during the Majapahit era. She was appointed harbourmaster of Gresik, making her one of the first women in the archipelago to hold authority over foreign trade and port customs."
      },
      {
        id: "Menurut kisah tutur yang diwariskan turun-temurun, Nyai Ageng Pinatih menemukan seorang bayi terapung di laut dalam sebuah peti, yang kemudian ia asuh dan besarkan hingga dewasa. Bayi tersebut tumbuh menjadi Raden Paku, yang kelak dikenal sebagai Sunan Giri, salah satu Wali Songo paling berpengaruh di Jawa.",
        en: "According to tradition passed down through generations, Nyai Ageng Pinatih found an infant floating at sea inside a chest, and raised him as her own. That child grew up to become Raden Paku, later known as Sunan Giri, one of the most influential of the Wali Songo."
      },
      {
        id: "Bagi banyak peziarah, ziarah ke Sunan Giri dianggap belum lengkap tanpa mengunjungi makam ibu angkatnya ini. Masyarakat Gresik memperingati haul beliau setiap tanggal 12 bulan Syawal, sebuah tradisi yang terus dijaga hingga sekarang sebagai bentuk penghormatan kepada perempuan yang membesarkan salah satu Wali Songo.",
        en: "For many pilgrims, a visit to Sunan Giri feels incomplete without also paying respects at his adoptive mother's tomb. The people of Gresik commemorate her haul every 12th of Syawal, a tradition still upheld today in honour of the woman who raised one of the Wali Songo."
      }
    ],

    facts: [
      {
        id: "Dipercaya sebagai ibu angkat yang menemukan dan membesarkan Raden Paku, kelak dikenal sebagai Sunan Giri.",
        en: "Believed to be the adoptive mother who found and raised Raden Paku, later known as Sunan Giri."
      },
      {
        id: "Menjabat sebagai Syahbandar Gresik, salah satu perempuan pertama pemegang jabatan tersebut di Nusantara.",
        en: "Served as harbourmaster of Gresik, one of the first women in the archipelago to hold such a post."
      },
      {
        id: "Haul beliau diperingati setiap 12 Syawal oleh masyarakat Gresik.",
        en: "Her haul is commemorated every 12th of Syawal by the people of Gresik."
      }
    ],

    nearbyCulinary: [
      "nasi-krawu",
      "pudak"
    ],

    nearbyProducts: [
      "batik",
      "pusat-oleh-oleh"
    ]
  },
  {
    id: "syekh-khujjah",
    order: 7,

    name: {
      id: "Makam Syekh Khujjah",
      en: "Tomb of Syekh Khujjah"
    },

    category: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    categoryIcon: "moon-star",

    coords: [-7.1195, 112.6575],

    duration: {
      id: "1 jam",
      en: "1 hour"
    },

    rating: 4.5,
    radiusMeters: 110,

    cover: "assets/Document/Syekh khujja.png",

    gallery: [
      "assets/images/destinations/syekh-khujjah/gallery-1.webp",
      "assets/images/destinations/syekh-khujjah/gallery-2.webp"
    ],

    excerpt: {
      id: "Makam penasihat dan sahabat dekat Sunan Giri yang berperan penting dalam mendirikan Kerajaan Giri Kedaton, tersembunyi di kawasan hutan dekat area pertambangan, memberikan suasana ziarah yang tenang dan jauh dari keramaian.",
      en: "The tomb of Sunan Giri's close advisor and companion, instrumental in founding the Giri Kedaton sultanate, tucked away in a wooded area near an old quarry for a quiet, secluded pilgrimage experience."
    },

    story: [
      {
        id: "Syekh Khujjah, dikenal juga sebagai Syekh Kujo atau bernama asli Jalaluddin Abdurrahman, adalah penasihat, ahli strategi, dan sahabat dekat Sunan Giri. Ia dikisahkan membantu Sunan Giri berpindah dari satu bukit ke bukit lain untuk menemukan lokasi yang tepat sebelum akhirnya mendirikan Kerajaan Giri Kedaton di kawasan yang kini menjadi kompleks Makam Sunan Giri.",
        en: "Syekh Khujjah, also known as Syekh Kujo, born Jalaluddin Abdurrahman, was Sunan Giri's advisor, strategist, and close companion. He is said to have helped Sunan Giri search from hill to hill for the right site before the Giri Kedaton sultanate was finally founded on the ground that is now the Sunan Giri complex."
      },
      {
        id: "Nama Kajen, dusun tempat Syekh Khujjah tinggal, dipercaya berasal dari frasa 'Khujjah Ijen' yang berarti Syekh Khujjah adalah orang pertama yang menetap di kawasan tersebut. Ia menikah dua kali, salah satunya dengan Dewi Utami, saudari dari istri Sunan Giri, menjadikannya juga bagian dari lingkaran keluarga besar Wali Songo di Giri.",
        en: "The name Kajen, the hamlet where Syekh Khujjah lived, is believed to derive from 'Khujjah Ijen,' meaning he was the first to settle there. He married twice, one of his wives being the sister of Sunan Giri's own wife, placing him within the extended family circle of the Wali Songo at Giri."
      },
      {
        id: "Makam Syekh Khujjah kini terpisah dari kompleks utama akibat jalur penambangan yang berkembang di sekitarnya, sehingga peziarah perlu melewati jalur galian untuk mencapainya. Suasana yang tenang dan diselimuti pepohonan menjadikannya tujuan ziarah yang lebih sunyi dibandingkan makam-makam utama di Gresik, cocok bagi peziarah yang mencari suasana kontemplatif.",
        en: "The tomb of Syekh Khujjah is now physically separated from the main Giri complex by the quarry that has grown up around it, so pilgrims pass through the quarry road to reach it. Its quiet, tree-shaded setting makes it a more secluded pilgrimage stop than Gresik's main tombs, well suited to visitors seeking a contemplative atmosphere."
      }
    ],

    facts: [
      {
        id: "Dipercaya sebagai penasihat dan sahabat dekat Sunan Giri dalam mendirikan Kerajaan Giri Kedaton.",
        en: "Believed to have been Sunan Giri's advisor and close companion in founding the Giri Kedaton sultanate."
      },
      {
        id: "Nama Dusun Kajen di sekitarnya berasal dari sebutan 'Khujjah Ijen'.",
        en: "The nearby hamlet of Kajen takes its name from the phrase 'Khujjah Ijen.'"
      },
      {
        id: "Makam kini terpisah dari kompleks Sunan Giri akibat jalur pertambangan di sekitarnya.",
        en: "The tomb is now separated from the Sunan Giri complex by a surrounding quarry road."
      }
    ],

    nearbyCulinary: [
      "nasi-krawu"
    ],

    nearbyProducts: [
      "songkok"
    ]
  },
  {
    id: "siti-fatimah-binti-maimun",
    order: 8,

    name: {
      id: "Makam Siti Fatimah Binti Maimun",
      en: "Tomb of Siti Fatimah binti Maimun"
    },

    category: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    categoryIcon: "moon-star",

    coords: [-7.0855, 112.6715],

    duration: {
      id: "1 – 1,5 jam",
      en: "1 – 1.5 hours"
    },

    rating: 4.8,
    radiusMeters: 130,

    cover: "assets/Document/makam siti fatima.png",

    gallery: [
      "assets/images/destinations/siti-fatimah-binti-maimun/gallery-1.webp",
      "assets/images/destinations/siti-fatimah-binti-maimun/gallery-2.webp"
    ],

    excerpt: {
      id: "Makam bernisan Islam tertua di Asia Tenggara, bertarikh tahun 1082 Masehi, terletak di Desa Leran dan menjadi bukti arkeologis awal masuknya Islam ke pesisir utara Jawa jauh sebelum era Wali Songo.",
      en: "Home to the oldest dated Islamic gravestone in Southeast Asia, inscribed 1082 CE, this tomb in Leran village stands as early archaeological proof that Islam reached Java's north coast long before the Wali Songo era."
    },

    story: [
      {
        id: "Siti Fatimah binti Maimun, lahir sekitar tahun 1064 Masehi dari ayah bernama Syekh Maimun asal Iran dan ibu bernama Aminah asal Aceh, menetap di Desa Leran dan menyebarkan ajaran Islam di kawasan pesisir Gresik. Nisannya, yang berangka tahun 475 Hijriah atau 1082 Masehi, tercatat sebagai nisan Islam tertua yang ditemukan di Asia Tenggara.",
        en: "Siti Fatimah binti Maimun, born around 1064 CE to Syekh Maimun of Iran and Aminah of Aceh, settled in Leran village and spread Islamic teachings along Gresik's coast. Her gravestone, dated 475 AH or 1082 CE, is recorded as the oldest known Islamic gravestone in Southeast Asia."
      },
      {
        id: "Bangunan cungkup yang menaungi makamnya memiliki arsitektur unik menyerupai candi bercorak Hindu-Buddha, sebuah akulturasi yang menurut cerita rakyat dibangun oleh seorang raja Majapahit yang pernah berniat menikahinya. Di dalam cungkup yang sama juga dimakamkan empat dayang pengiringnya, yaitu Nyai Seruni, Putri Keling, Putri Kucing, dan Putri Kamboja.",
        en: "The pavilion sheltering her tomb has a distinctive Hindu-Buddhist temple-like architecture, an acculturation local legend attributes to a Majapahit king who once wished to marry her. Four of her attendants—Nyai Seruni, Putri Keling, Putri Kucing, and Putri Kamboja—are also buried within the same structure."
      },
      {
        id: "Sejak tahun 1973, kawasan makam ini dikelola oleh Balai Pelestarian Cagar Budaya dan ditetapkan sebagai Kawasan Cagar Budaya Nasional. Bagi para peneliti sejarah Islam Nusantara, situs ini menjadi bukti penting bahwa perempuan turut berperan besar dalam penyebaran Islam di Jawa sejak abad ke-11, jauh sebelum masa para wali.",
        en: "Since 1973, the site has been managed by Indonesia's Cultural Heritage Preservation Office and designated a National Cultural Heritage Site. For scholars of Islamic history in the archipelago, it stands as key evidence that women played a significant role in spreading Islam across Java as early as the 11th century, long before the age of the Wali Songo."
      }
    ],

    facts: [
      {
        id: "Nisannya bertarikh 1082 Masehi, tercatat sebagai nisan Islam tertua yang ditemukan di Asia Tenggara.",
        en: "Her gravestone is dated 1082 CE, recorded as the oldest known Islamic gravestone in Southeast Asia."
      },
      {
        id: "Cungkup makamnya memiliki arsitektur bercorak Hindu-Buddha, hasil akulturasi budaya yang unik.",
        en: "The tomb pavilion features Hindu-Buddhist-influenced architecture, a striking cultural acculturation."
      },
      {
        id: "Ditetapkan sebagai Kawasan Cagar Budaya Nasional sejak tahun 1973.",
        en: "Designated a National Cultural Heritage Site since 1973."
      }
    ],

    nearbyCulinary: [
      "sego-roomo",
      "ikan-sembilang"
    ],

    nearbyProducts: [
      "kerajinan-lokal"
    ]
  },
  {
    id: "museum-sunan-giri",
    order: 9,

    name: {
      id: "Museum Sunan Giri",
      en: "Sunan Giri Museum"
    },

    category: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    categoryIcon: "moon-star",

    coords: [-7.1222, 112.6522],

    duration: {
      id: "45 menit – 1 jam",
      en: "45 minutes – 1 hour"
    },

    rating: 4.6,
    radiusMeters: 100,

    cover: "assets/Document/museum sunan giri.png",

    gallery: [
      "assets/images/destinations/museum-sunan-giri/gallery-1.webp",
      "assets/images/destinations/museum-sunan-giri/gallery-2.webp"
    ],

    excerpt: {
      id: "Museum dua lantai di sisi gapura Makam Sunan Giri yang menyimpan puluhan koleksi bersejarah, mulai dari peninggalan Hindu-Buddha hingga naskah dan senjata dari masa penyebaran Islam di Gresik.",
      en: "A two-storey museum beside the Sunan Giri tomb gateway, housing dozens of historical artefacts ranging from Hindu-Buddhist relics to manuscripts and weapons from Gresik's era of Islamic expansion."
    },

    story: [
      {
        id: "Museum Sunan Giri diresmikan pada 9 Maret 2002, bersamaan dengan peringatan Hari Jadi Kota Gresik, sebagai pusat informasi dan edukasi mengenai sejarah purbakala Kabupaten Gresik. Museum ini awalnya berlokasi di Jalan Pahlawan sebelum dipindahkan ke kompleks Makam Sunan Giri pada tahun 2017.",
        en: "The Sunan Giri Museum was inaugurated on 9 March 2002, coinciding with Gresik's town anniversary, as a centre for information and education about the regency's ancient history. It was originally located on Jl. Pahlawan before moving to the Sunan Giri tomb complex in 2017."
      },
      {
        id: "Koleksi museum terbagi dalam tiga ruang pamer yang menampilkan era berbeda: peninggalan masa Hindu-Buddha seperti arca dan perhiasan, koleksi era kolonial berupa mata uang dan senjata, serta koleksi Islam yang meliputi kitab kuno, keris, tombak, surban, dan bedug peninggalan Maulana Malik Ibrahim dari akhir abad ke-14.",
        en: "The museum's collection spans three exhibition rooms covering different eras: Hindu-Buddhist relics such as statues and jewellery, colonial-era items including currency and weapons, and an Islamic collection featuring ancient manuscripts, keris, spears, a turban, and a large drum (bedug) attributed to Maulana Malik Ibrahim from the late 14th century."
      },
      {
        id: "Di antara koleksi unggulannya terdapat fragmen sajadah dan keris Kalam Munyeng yang menurut cerita rakyat dipercaya sebagai peninggalan pribadi Sunan Giri. Selain memajang benda-benda bersejarah, museum ini juga rutin mengadakan kegiatan edukasi seperti workshop dan pameran temporer bagi pelajar dan wisatawan yang ingin lebih memahami sejarah panjang Gresik.",
        en: "Among its prized exhibits are a prayer-mat fragment and the Kalam Munyeng keris, both believed by local tradition to be personal relics of Sunan Giri himself. Beyond its permanent displays, the museum regularly runs educational programmes such as workshops and temporary exhibitions for students and visitors keen to learn more about Gresik's long history."
      }
    ],

    facts: [
      {
        id: "Diresmikan pada 9 Maret 2002 bersamaan dengan Hari Jadi Kota Gresik.",
        en: "Inaugurated on 9 March 2002, coinciding with Gresik's town anniversary."
      },
      {
        id: "Koleksinya mencakup peninggalan Hindu-Buddha, era kolonial, hingga benda-benda bersejarah Islam.",
        en: "Its collection spans Hindu-Buddhist relics, colonial-era items, and historical Islamic artefacts."
      },
      {
        id: "Salah satu koleksi unggulannya adalah bedug peninggalan Maulana Malik Ibrahim dari akhir abad ke-14.",
        en: "One of its prized exhibits is a large drum attributed to Maulana Malik Ibrahim from the late 14th century."
      }
    ],

    nearbyCulinary: [
      "pudak",
      "nasi-krawu"
    ],

    nearbyProducts: [
      "songkok",
      "pudak-product"
    ]
  },
  {
    id: "kota-lama-gresik",
    order: 10,

    name: {
      id: "Kota Lama Gresik",
      en: "Gresik Old Town"
    },

    category: {
      id: "Wisata Heritage",
      en: "Heritage Journey"
    },

    categoryIcon: "landmark",

    coords: [-7.1575, 112.6515],

    duration: {
      id: "1,5 – 2 jam",
      en: "1.5 – 2 hours"
    },

    rating: 4.7,
    radiusMeters: 150,

    cover: "assets/Document/Kota Lama.png",

    gallery: [
      "assets/images/destinations/kota-lama-gresik/gallery-1.webp",
      "assets/images/destinations/kota-lama-gresik/gallery-2.webp"
    ],

    excerpt: {
      id: "Kawasan kota tua multi-etnis yang membentang dari Kampung Arab, Kampung Kolonial, hingga Kampung Pecinan, menyimpan bangunan-bangunan berusia lebih dari satu abad seperti Masjid Jami yang berdiri sejak tahun 1600.",
      en: "A multi-ethnic old town stretching across the Arab, Colonial, and Chinese quarters, home to buildings more than a century old, including the Masjid Jami that has stood since the year 1600."
    },

    story: [
      {
        id: "Kota Lama Gresik, atau dikenal juga sebagai Kawasan Gresik Kota Lama (GKL), merupakan gugusan permukiman bersejarah yang tumbuh sejak abad ke-14 seiring perkembangan Gresik sebagai pelabuhan dagang internasional. Kawasan ini terdiri atas Kampung Arab, Kampung Kolonial, dan Kampung Pecinan, mencerminkan keberagaman etnis yang pernah hidup berdampingan di kota pelabuhan ini.",
        en: "Gresik Old Town, also known as Kawasan Gresik Kota Lama (GKL), is a cluster of historic neighbourhoods that grew from the 14th century onward as Gresik developed into an international trading port. The area comprises the Arab, Colonial, and Chinese quarters, reflecting the ethnic diversity that once lived side by side in this port town."
      },
      {
        id: "Di jantung kawasan berdiri Masjid Jami Gresik yang telah difungsikan sejak tahun 1600, berdampingan dengan bangunan-bangunan tua lain seperti Gedung Nasional Indonesia dan bekas Kantor Pos Pelabuhan. Seni tradisi seperti macapatan, pencak macan, dan lukisan damar kurung turut menghidupkan suasana kawasan ini, menjadikannya perpaduan warisan arsitektur dan budaya yang jarang ditemukan di kota lain.",
        en: "At the heart of the district stands the Masjid Jami Gresik, in continuous use since 1600, alongside other historic buildings such as the Gedung Nasional Indonesia and a former harbour post office. Traditional arts such as macapatan poetry recitation, the pencak macan martial dance, and damar kurung painting bring the neighbourhood to life, making it a rare blend of architectural and cultural heritage."
      },
      {
        id: "Pemerintah Kabupaten Gresik kini merevitalisasi kawasan ini melalui program penataan bernilai puluhan miliar rupiah, dengan visi menjadikannya destinasi wisata toleransi multi-etnis satu-satunya di Indonesia. Kampung Arab yang berdekatan dengan Makam Syekh Maulana Malik Ibrahim, Kampung Kolonial yang bergaya Eropa, dan Kampung Pecinan dengan klenteng tuanya kini ditata ulang agar wisatawan dapat menyusuri jejak sejarah multi-etnis Gresik dalam satu rute jalan kaki.",
        en: "The Gresik regency government is now revitalising the area through a multi-billion-rupiah redevelopment programme, with a vision to make it Indonesia's only multi-ethnic tolerance tourism destination. The Arab quarter near the Tomb of Syekh Maulana Malik Ibrahim, the European-style Colonial quarter, and the Chinese quarter with its old temple are being re-landscaped so visitors can trace Gresik's multi-ethnic history along a single walking route."
      }
    ],

    facts: [
      {
        id: "Terdiri atas tiga kawasan etnis utama: Kampung Arab, Kampung Kolonial, dan Kampung Pecinan.",
        en: "Comprises three main ethnic quarters: the Arab, Colonial, and Chinese neighbourhoods."
      },
      {
        id: "Masjid Jami di kawasan ini telah berdiri dan berfungsi sejak tahun 1600.",
        en: "The Masjid Jami within the district has stood and remained in use since the year 1600."
      },
      {
        id: "Sedang direvitalisasi pemerintah daerah sebagai kawasan wisata toleransi multi-etnis.",
        en: "Currently being revitalised by the local government as a multi-ethnic tolerance tourism district."
      }
    ],

    nearbyCulinary: [
      "rujak-cingur",
      "bandeng"
    ],

    nearbyProducts: [
      "batik",
      "pusat-oleh-oleh"
    ]
  },
];

const CULINARY = [
  {
    id: "pudak",

    name: {
      id: "Pudak",
      en: "Pudak"
    },

    tagline: {
      id: "Kue khas Gresik berbahan tepung beras yang dikukus dengan cita rasa manis",
      en: "Gresik's signature sweet steamed rice-flour cake"
    },

    cover: "assets/Document/Pudak.jpg",

    priceRange: {
      id: "Rp 15.000 – Rp 35.000 per bungkus",
      en: "Rp 15,000 – Rp 35,000 per pack"
    },

    history: {
      id: "Pudak merupakan makanan tradisional khas Gresik yang telah diwariskan secara turun-temurun selama ratusan tahun. Hidangan ini sering disajikan saat bulan Ramadan, hari raya, serta berbagai acara keluarga seperti pernikahan. Keunikan pudak terletak pada pembungkusnya yang menggunakan pelepah pinang muda atau 'ope', memberikan aroma khas sekaligus menjadi kemasan alami yang ramah lingkungan.",
      en: "Pudak has been made in Gresik for generations, traditionally served during Ramadan and at weddings. It's wrapped and steamed inside 'ope,' the sheath of the areca palm frond, which perfumes the cake as it cooks and doubles as a natural, biodegradable package."
    },

    ingredients: [
      {
        id: "Tepung beras",
        en: "Rice flour"
      },
      {
        id: "Santan",
        en: "Coconut milk"
      },
      {
        id: "Gula merah atau pandan",
        en: "Palm sugar or pandan"
      },
      {
        id: "Pelepah pinang (ope) sebagai pembungkus",
        en: "Areca palm sheath (ope) for wrapping"
      }
    ],

    process: {
      id: "Adonan tepung beras dicampur dengan santan dan pilihan rasa seperti original, pandan, atau gula merah. Setelah itu adonan dituangkan ke dalam pembungkus ope, diikat pada kedua ujungnya, kemudian dikukus hingga menghasilkan tekstur lembut menyerupai puding.",
      en: "The rice flour batter is mixed with coconut milk and a chosen flavour—plain, pandan, or palm sugar—then poured into individual ope wrappers, tied at both ends, and steamed until set into a soft, custard-like texture."
    },

    location: {
      id: "Dijual di sepanjang Jalan Pahlawan dan berbagai toko oleh-oleh di sekitar Bandar Grissee.",
      en: "Sold along Jl. Pahlawan and at stalls near Bandar Grissee."
    },

    destinationId: "sunan-giri"
  },
  {
    id: "nasi-krawu",

    name: {
      id: "Nasi Krawu",
      en: "Nasi Krawu"
    },

    tagline: {
      id: "Kuliner khas Gresik dengan suwiran daging sapi berbumbu dan aneka sambal",
      en: "Shredded spiced beef over rice with a trio of sambal"
    },

    cover: "assets/Document/Nasi Krawu.jpg",

    priceRange: {
      id: "Rp 18.000 – Rp 30.000 per porsi",
      en: "Rp 18,000 – Rp 30,000 per plate"
    },

    history: {
      id: "Nasi Krawu merupakan salah satu makanan khas paling terkenal dari Kabupaten Gresik. Hidangan ini dipercaya memiliki pengaruh budaya Madura yang dibawa oleh para pedagang dan pendatang, kemudian berkembang dengan cita rasa khas Gresik melalui perpaduan berbagai rempah lokal. Hingga kini Nasi Krawu menjadi menu wajib bagi wisatawan yang berkunjung ke kota ini.",
      en: "Nasi Krawu is considered Gresik's most iconic savoury dish, believed to have Madurese roots brought by traders who settled in the port town and later adapted with local spice blends."
    },

    ingredients: [
      {
        id: "Nasi putih hangat",
        en: "Steamed rice"
      },
      {
        id: "Daging sapi dan jeroan yang dimasak hingga empuk",
        en: "Slow-cooked beef and offal"
      },
      {
        id: "Serundeng berbumbu",
        en: "Serundeng (spiced grated coconut)"
      },
      {
        id: "Tiga jenis sambal khas",
        en: "Three types of sambal"
      }
    ],

    process: {
      id: "Daging sapi dimasak perlahan selama beberapa jam menggunakan berbagai rempah hingga empuk dan mudah disuwir. Daging kemudian disajikan di atas nasi hangat bersama serundeng, irisan jeroan, dan tiga jenis sambal dengan tingkat kepedasan yang berbeda. Secara tradisional hidangan ini disajikan di atas daun pisang untuk menambah aroma khas.",
      en: "Beef is simmered for hours with aromatic spices until tender enough to shred by hand, then served over rice with serundeng and a trio of sambals ranging from mild to spicy. Traditionally, it is served on a banana leaf for extra aroma."
    },

    location: {
      id: "Mudah ditemukan di warung-warung pagi kawasan Kota Lama Gresik, dengan waktu terbaik sebelum pukul 10.00 WIB.",
      en: "Available at morning food stalls throughout Gresik's Old Town, especially before 10 a.m."
    },

    destinationId: "malik-ibrahim"
  },
  {
    id: "bandeng",

    name: {
      id: "Otak-Otak Bandeng",
      en: "Stuffed Milkfish (Otak-Otak Bandeng)"
    },

    tagline: {
      id: "Ikan bandeng tanpa duri dengan isian bumbu khas yang dipanggang hingga harum",
      en: "Deboned milkfish reshaped and grilled over coconut husk"
    },

    cover: "assets/Document/otak otak.png",

    priceRange: {
      id: "Rp 25.000 – Rp 45.000 per buah",
      en: "Rp 25,000 – Rp 45,000 per piece"
    },

    history: {
      id: "Gresik telah lama dikenal sebagai salah satu penghasil ikan bandeng terbaik di Indonesia. Otak-Otak Bandeng menjadi kuliner khas yang menunjukkan keahlian masyarakat setempat dalam mengeluarkan seluruh duri ikan tanpa merusak bentuknya. Daging ikan kemudian diolah dengan bumbu rempah khas, dimasukkan kembali ke dalam kulitnya, lalu dipanggang hingga menghasilkan cita rasa gurih dan aroma yang khas.",
      en: "Gresik's fish farms have supplied bandeng (milkfish) to Java for centuries. Otak-Otak Bandeng showcases the local skill of deboning the fish whole, then returning the seasoned flesh to its own skin before grilling."
    },

    ingredients: [
      {
        id: "Ikan bandeng utuh",
        en: "Whole milkfish (bandeng)"
      },
      {
        id: "Santan",
        en: "Coconut milk"
      },
      {
        id: "Bawang merah, bawang putih, dan ketumbar",
        en: "Shallot, garlic, and coriander"
      },
      {
        id: "Daun pisang untuk memanggang",
        en: "Banana leaf for grilling"
      }
    ],

    process: {
      id: "Seluruh duri ikan dikeluarkan melalui satu sayatan kecil tanpa merusak kulitnya. Daging ikan kemudian dicampur dengan santan dan aneka rempah, dimasukkan kembali ke dalam kulit bandeng, dibungkus daun pisang, lalu dipanggang perlahan di atas bara tempurung kelapa hingga matang dan beraroma khas.",
      en: "The fish is carefully deboned through a small incision while keeping the skin intact. The flesh is mixed with coconut milk and aromatic spices, stuffed back into its own skin, wrapped in banana leaves, and slowly grilled over coconut husk charcoal."
    },

    location: {
      id: "Dapat ditemukan di pasar ikan sekitar Bandar Grissee serta toko oleh-oleh dan kios di sepanjang Jalan Veteran, Gresik.",
      en: "Available at fish markets near Bandar Grissee and souvenir stalls along Jl. Veteran."
    },

    destinationId: "bandar-grissee"
  },
  {
    id: "rujak-cingur",

    name: {
      id: "Rujak Cingur",
      en: "Rujak Cingur"
    },

    tagline: {
      id: "Perpaduan sayuran segar, cingur sapi, dan bumbu petis kacang yang khas",
      en: "Mixed vegetables and beef muzzle in thick peanut-shrimp paste"
    },

    cover: "assets/Document/Rujak Cingur.png",

    priceRange: {
      id: "Rp 15.000 – Rp 25.000 per porsi",
      en: "Rp 15,000 – Rp 25,000 per plate"
    },

    history: {
      id: "Rujak Cingur merupakan salah satu kuliner tradisional khas pesisir Jawa Timur yang juga sangat populer di Gresik. Dibandingkan daerah lain, Rujak Cingur khas Gresik memiliki cita rasa yang sedikit lebih manis karena penggunaan gula merah yang lebih dominan, mencerminkan karakter kuliner masyarakat Gresik yang kaya akan perpaduan rasa gurih, manis, dan petis.",
      en: "A dish enjoyed across coastal East Java, Gresik's version is slightly sweeter, reflecting the town's fondness for palm sugar, a flavour that also appears in many of its traditional desserts."
    },

    ingredients: [
      {
        id: "Cingur sapi rebus",
        en: "Boiled beef muzzle (cingur)"
      },
      {
        id: "Tauge, mentimun, dan kangkung",
        en: "Bean sprouts, cucumber, and water spinach"
      },
      {
        id: "Tahu dan tempe goreng",
        en: "Fried tofu and tempeh"
      },
      {
        id: "Bumbu petis udang dan saus kacang",
        en: "Petis shrimp paste and ground peanut sauce"
      }
    ],

    process: {
      id: "Sayuran, tahu, tempe, dan cingur direbus atau direbus sebentar secara terpisah. Semua bahan kemudian dicampur dengan bumbu yang diulek secara tradisional menggunakan kacang tanah, gula merah, cabai, dan petis udang hingga seluruh bahan terbalut rata dengan saus yang kental dan kaya rasa.",
      en: "Vegetables, tofu, tempeh, and cingur are boiled or blanched separately, then mixed together with a hand-ground sauce made from peanuts, palm sugar, chilli, and shrimp paste until every ingredient is evenly coated."
    },

    location: {
      id: "Banyak dijumpai di warung-warung keluarga di sekitar Kampung Kemasan dan kawasan Kota Lama Gresik.",
      en: "Available at family-run warungs near Kampung Kemasan and throughout Gresik's Old Town."
    },

    destinationId: "kampung-kemasan"
  },
  {
    id: "sego-roomo",

    name: {
      id: "Sego Roomo",
      en: "Sego Roomo"
    },

    tagline: {
      id: "Bubur nasi berwarna oranye khas Desa Roomo dengan taburan koya dan kerupuk",
      en: "A saffron-orange rice porridge from Roomo village, topped with toasted coconut and crackers"
    },

    cover: "assets/Document/Sego roomo.jpg",

    priceRange: {
      id: "Rp 8.000 – Rp 15.000 per bungkus",
      en: "Rp 8,000 – Rp 15,000 per pack"
    },

    history: {
      id: "Sego Roomo berasal dari Desa Roomo, Kecamatan Manyar, dan dipercaya sudah ada sejak masa Sunan Giri. Menurut cerita rakyat, hidangan ini lahir dari seorang perempuan miskin di desa tersebut yang disarankan oleh salah satu Wali untuk 'menjual desanya', yang kemudian ia maknai sebagai berjualan bubur khas desanya ke luar wilayah Roomo.",
      en: "Sego Roomo comes from Roomo village in Manyar district and is believed to date back to the era of Sunan Giri. Folklore tells of a poor woman from the village who was advised by one of the Wali to 'sell her village'—a riddle she solved by selling the porridge unique to her home outside its borders."
    },

    ingredients: [
      {
        id: "Nasi atau lontong",
        en: "Steamed rice or lontong"
      },
      {
        id: "Bubur santan berwarna oranye (roomo)",
        en: "Orange-hued coconut-milk porridge (roomo)"
      },
      {
        id: "Koya kelapa goreng",
        en: "Toasted grated coconut (koya)"
      },
      {
        id: "Kerupuk udang dan sambal",
        en: "Prawn crackers and sambal"
      }
    ],

    process: {
      id: "Bubur roomo dimasak dari santan dan bumbu rempah hingga berwarna oranye keemasan, kemudian disiramkan di atas nasi atau lontong yang diletakkan pada takir daun pisang. Hidangan ini dilengkapi sayuran, koya kelapa, kerupuk, dan sambal sebelum disantap.",
      en: "The roomo porridge is simmered from coconut milk and spices until it turns a golden orange, then poured over rice or lontong placed in a banana-leaf takir. The dish is finished with vegetables, toasted coconut, crackers, and sambal before serving."
    },

    location: {
      id: "Dijual pagi hari di sekitar Pasar Gresik Kota, umumnya habis sebelum pukul 10.00 WIB.",
      en: "Sold in the mornings around Pasar Gresik Kota, typically sold out before 10 a.m."
    },

    destinationId: "siti-fatimah-binti-maimun"
  },
  {
    id: "ikan-sembilang",

    name: {
      id: "Olahan Ikan Sembilang",
      en: "Sembilang Catfish Dishes"
    },

    tagline: {
      id: "Ikan sembilang pesisir yang dimasak asam pedas dengan kuah kuning khas Gresik",
      en: "Coastal sembilang catfish simmered in a tangy, spiced yellow broth"
    },

    cover: "assets/Document/ikan sembilang.png",

    priceRange: {
      id: "Rp 15.000 – Rp 60.000 per porsi",
      en: "Rp 15,000 – Rp 60,000 per portion"
    },

    history: {
      id: "Ikan sembilang merupakan hasil tangkapan nelayan di kawasan tambak pesisir utara Gresik, seperti Mengare dan Ujungpangkah. Warung-warung keluarga di kawasan ini telah mengolah ikan sembilang secara turun-temurun menjadi hidangan bercita rasa asam pedas yang menjadi buruan wisatawan dari luar kota.",
      en: "Sembilang catfish is caught by fishermen in the fish-pond villages of northern Gresik, such as Mengare and Ujungpangkah. Family-run warungs in the area have prepared sembilang for generations into a tangy, spiced dish that draws visitors from well beyond the regency."
    },

    ingredients: [
      {
        id: "Ikan sembilang segar",
        en: "Fresh sembilang catfish"
      },
      {
        id: "Kunyit, lengkuas, jahe, dan serai",
        en: "Turmeric, galangal, ginger, and lemongrass"
      },
      {
        id: "Jeruk nipis",
        en: "Lime"
      },
      {
        id: "Cabai rawit",
        en: "Bird's eye chilli"
      }
    ],

    process: {
      id: "Ikan sembilang dibersihkan lalu dimasak dengan bumbu kunyit, lengkuas, jahe, dan serai hingga kuah berwarna kuning pekat. Beberapa warung menyajikannya sebagai asem-asem dengan tambahan jeruk nipis, sementara lainnya memasaknya sebagai kelo kuning dengan kuah yang lebih kental dan pedas.",
      en: "The catfish is cleaned and simmered with turmeric, galangal, ginger, and lemongrass until the broth turns a deep yellow. Some warungs serve it as a tangy asem-asem finished with lime, while others prepare it as a thicker, spicier kelo kuning."
    },

    location: {
      id: "Dapat dinikmati di warung-warung tepi tambak di kawasan Mengare, Bungah, dan Ujungpangkah di pesisir utara Gresik.",
      en: "Best enjoyed at pond-side warungs around Mengare, Bungah, and Ujungpangkah on Gresik's north coast."
    },

    destinationId: "siti-fatimah-binti-maimun"
  },
  {
    id: "legen",

    name: {
      id: "Legen",
      en: "Legen (Palm Sap Drink)"
    },

    tagline: {
      id: "Minuman segar hasil sadapan nira bunga pohon siwalan, manis dengan sedikit rasa asam",
      en: "A refreshing drink tapped from the flower sap of the siwalan palm, sweet with a light natural tang"
    },

    cover: "assets/Document/Legen.png",

    priceRange: {
      id: "Rp 8.000 – Rp 20.000 per botol (1,5 liter)",
      en: "Rp 8,000 – Rp 20,000 per 1.5-litre bottle"
    },

    history: {
      id: "Legen merupakan minuman tradisional khas kawasan pesisir utara Gresik, terutama di Kecamatan Panceng, tempat pohon siwalan tumbuh subur. Minuman ini disadap langsung dari bunga pohon siwalan dan telah menjadi bagian dari kehidupan sehari-hari masyarakat setempat selama beberapa generasi.",
      en: "Legen is a traditional drink of Gresik's northern coastal villages, especially in Panceng district, where the siwalan palm grows in abundance. Tapped directly from the palm's flower stalk, it has been part of daily life for local communities for generations."
    },

    ingredients: [
      {
        id: "Nira segar dari bunga pohon siwalan",
        en: "Fresh sap from the siwalan palm flower"
      },
      {
        id: "Es batu (opsional)",
        en: "Ice cubes (optional)"
      }
    ],

    process: {
      id: "Penderes memanjat pohon siwalan setiap pagi dan sore untuk menyadap nira dari sulur bunganya menggunakan tabung bambu. Nira yang terkumpul langsung dikemas dan dijual segar, karena rasanya akan berubah dalam waktu sekitar empat jam jika tidak direbus.",
      en: "Tappers climb the siwalan palm each morning and evening to collect sap from its flower stalk using bamboo tubes. The collected sap is bottled and sold fresh, since its flavour begins to change after roughly four hours unless it is boiled."
    },

    location: {
      id: "Mudah ditemukan di kios-kios sepanjang jalur pantura Kecamatan Panceng serta di sekitar kawasan wisata religi Gresik.",
      en: "Widely available at roadside stalls along the coastal highway through Panceng district and near Gresik's pilgrimage sites."
    },

    destinationId: "sunan-prapen"
  }
];

const PRODUCTS = [
  {
    id: "pudak-product",
    category: { id: "Produk Kuliner", en: "Culinary Product" }, // derived from the product's own description — see AUDIT item 11

    name: {
      id: "Pudak",
      en: "Pudak"
    },

    tagline: {
      id: "Kue pudak khas Gresik dalam kemasan praktis untuk oleh-oleh",
      en: "The steamed rice cake, packaged for travel"
    },

    cover: "assets/Document/Pudak.jpg",

    price: {
      id: "Rp 30.000 – Rp 60.000 per kotak (isi 10)",
      en: "Rp 30,000 – Rp 60,000 per box of 10"
    },

    history: {
      id: "Dahulu pudak hanya dibuat oleh masyarakat Gresik pada momen-momen istimewa seperti Ramadan, Idulfitri, dan acara pernikahan. Kini pudak diproduksi setiap hari oleh pelaku UMKM lokal yang mempertahankan resep tradisional turun-temurun. Selain memenuhi kebutuhan masyarakat setempat, pudak juga menjadi oleh-oleh favorit bagi para peziarah dan wisatawan yang berkunjung ke Gresik.",
      en: "Once a household treat made only around religious holidays, pudak is now produced daily by home-based UMKM makers who supply both local markets and visiting pilgrims looking for a gift to bring home."
    },

    process: {
      id: "Pudak dibuat setiap pagi dalam jumlah terbatas agar aroma khas pembungkus pelepah pinang (ope) tetap terjaga. Sebagian besar produsen mengukus pudak sesuai permintaan sehingga produk yang diterima pembeli umumnya masih sangat segar, baru selesai dimasak sekitar 20–30 menit sebelumnya.",
      en: "Made in small batches each morning so the ope wrapper stays fragrant. Most producers steam to order, meaning a fresh batch is usually only 20–30 minutes old by the time it reaches the customer."
    },

    nearbyShop: {
      id: "Sentra UMKM dan toko oleh-oleh di sepanjang Jalan Pahlawan, dekat jalur menuju Makam Sunan Giri.",
      en: "UMKM stalls along Jl. Pahlawan, near the Sunan Giri approach road."
    },

    // Real UMKM producer/contact data was not available at submission time.
    // Left null intentionally rather than fabricated — UI hides these fields
    // via progressive disclosure (see products.html) until real data exists.
    producer: null,
    contact: null,

    destinationId: "sunan-giri"
  },
  {
    id: "songkok",
    category: { id: "Kerajinan & Busana", en: "Apparel & Craft" }, // derived from the product's own description — see AUDIT item 11

    name: {
      id: "Songkok Gresik",
      en: "Gresik Songkok"
    },

    tagline: {
      id: "Peci hitam berkualitas tinggi yang dijahit tangan dan menjadi kebanggaan Gresik",
      en: "Hand-stitched black felt caps worn across the archipelago"
    },

    cover: "assets/Document/Songkok.jpg",

    price: {
      id: "Rp 50.000 – Rp 250.000 tergantung bahan",
      en: "Rp 50,000 – Rp 250,000 depending on the fabric"
    },

    history: {
      id: "Gresik dikenal sebagai salah satu sentra produksi songkok terbesar di Indonesia. Peci hitam yang menjadi identitas masyarakat Muslim Indonesia ini telah diproduksi secara turun-temurun oleh para perajin lokal selama puluhan tahun. Berbagai kampung di sekitar Gresik mengembangkan industri rumahan yang menghasilkan songkok berkualitas tinggi untuk kebutuhan nasional hingga ekspor.",
      en: "Gresik is one of Indonesia's leading centres for songkok production. The traditional black cap, widely worn across the country for prayer and formal occasions, has been handcrafted here for generations. Several villages specialise in songkok making, supplying both domestic and international markets."
    },

    process: {
      id: "Pembuatan songkok dimulai dengan memotong kain beludru dan lapisan penyangga sesuai pola. Seluruh bagian kemudian dibentuk menggunakan cetakan kayu, dijahit secara manual dengan presisi tinggi, lalu melalui tahap finishing agar menghasilkan songkok yang rapi, kokoh, dan nyaman digunakan.",
      en: "Layers of felt and fabric are carefully cut and shaped over a wooden mould before being hand-stitched around the rim. A single premium-quality songkok can take an experienced craftsman most of a day to complete."
    },

    nearbyShop: {
      id: "Workshop perajin songkok dan sentra UMKM di kampung-kampung sekitar kawasan Makam Sunan Giri.",
      en: "Small workshops in the villages behind the Sunan Giri Tomb complex."
    },

    // Real UMKM producer/contact data was not available at submission time.
    // Left null intentionally rather than fabricated — UI hides these fields
    // via progressive disclosure (see products.html) until real data exists.
    producer: null,
    contact: null,

    destinationId: "sunan-giri"
  },
  {
    id: "batik",
    category: { id: "Tekstil & Kerajinan", en: "Textile & Craft" }, // derived from the product's own description — see AUDIT item 11

    name: {
      id: "Batik Gresik",
      en: "Gresik Batik"
    },

    tagline: {
      id: "Batik pesisir dengan motif yang terinspirasi dari sejarah maritim dan perdagangan Gresik",
      en: "Coastal batik motifs inspired by trade-era harbour life"
    },

    cover: "assets/Document/Batik Gresik.png",

    price: {
      id: "Rp 150.000 – Rp 800.000 per lembar",
      en: "Rp 150,000 – Rp 800,000 per cloth"
    },

    history: {
      id: "Berbeda dengan batik keraton dari pedalaman Jawa, Batik Gresik berkembang sebagai batik pesisir yang dipengaruhi budaya maritim dan jalur perdagangan internasional. Motif-motifnya banyak terinspirasi dari ombak, kapal layar, ikan bandeng, bunga, hingga ornamen khas pesisir yang mencerminkan identitas Gresik sebagai kota pelabuhan sejak berabad-abad lalu. Perpaduan warna yang berani menjadi ciri khas Batik Gresik dibandingkan batik dari daerah lain.",
      en: "Unlike the courtly batik of inland Java, Gresik's coastal batik features bolder colours and motifs inspired by ships, waves, fish, and trading goods—reflecting the city's long history as one of Indonesia's most important maritime trading ports."
    },

    process: {
      id: "Proses pembuatan Batik Gresik masih mempertahankan teknik tradisional menggunakan canting untuk menggambar motif dengan malam (lilin batik). Kain kemudian melalui beberapa tahap pewarnaan, di mana setiap warna memerlukan proses pelapisan malam dan pencelupan tersendiri. Setelah seluruh tahapan selesai, malam dilepas melalui proses pelorodan sehingga menghasilkan motif yang tajam dan khas.",
      en: "Hot wax is carefully applied by hand using a canting tool to create traditional motifs. The fabric is then dyed in several stages, with each colour requiring its own wax-and-dye cycle. Finally, the wax is removed to reveal the detailed pattern and vibrant coastal design."
    },

    nearbyShop: {
      id: "Galeri batik, rumah produksi, dan sentra UMKM di sekitar Kampung Kemasan serta kawasan Bandar Grissee.",
      en: "Batik galleries and artisan workshops around Kampung Kemasan and Bandar Grissee."
    },

    // Real UMKM producer/contact data was not available at submission time.
    // Left null intentionally rather than fabricated — UI hides these fields
    // via progressive disclosure (see products.html) until real data exists.
    producer: null,
    contact: null,

    destinationId: "kampung-kemasan"
  },
  {
    id: "damar-kurung",
    category: { id: "Seni Rakyat & Kerajinan", en: "Folk Art & Craft" }, // derived from the product's own description — see AUDIT item 11

    name: {
      id: "Damar Kurung",
      en: "Damar Kurung Lantern"
    },

    tagline: {
      id: "Lentera kertas bergambar khas Gresik yang menghadirkan kisah keseharian dalam cahaya lampu",
      en: "Gresik's hand-painted paper lantern, turning everyday stories into glowing folk art"
    },

    cover: "assets/Document/Damar.png",

    price: {
      id: "Rp 75.000 – Rp 500.000 tergantung ukuran",
      en: "Rp 75,000 – Rp 500,000 depending on size"
    },

    history: {
      id: "Damar Kurung adalah seni lentera kertas tradisional Gresik yang awalnya digunakan sebagai penerang menjelang berbuka puasa pada masa lampau. Setiap sisi lentera dihiasi lukisan yang menggambarkan kegiatan masyarakat sehari-hari, mulai dari pasar, pengajian, hingga suasana kampung, menjadikannya bentuk dokumentasi visual kehidupan masyarakat pesisir.",
      en: "Damar Kurung is Gresik's traditional paper-lantern art, originally used to light the way home before breaking the Ramadan fast. Each panel is hand-painted with scenes of everyday community life—markets, religious gatherings, village scenes—making it a form of visual storytelling about coastal life."
    },

    process: {
      id: "Lentera dibuat dari rangka bambu yang dilapisi kertas, kemudian setiap sisinya dilukis dengan cat warna-warni menggunakan teknik lukis khas tanpa sketsa awal. Setelah lukisan kering, lentera dipasang lampu di bagian dalam sehingga gambar-gambarnya akan bersinar indah saat malam tiba.",
      en: "The lanterns are built from a bamboo frame wrapped in paper, with each panel then hand-painted in bright colours using a distinctive freehand technique with no preliminary sketch. Once the paint has dried, a light is fitted inside so the illustrations glow beautifully after dark."
    },

    nearbyShop: {
      id: "Galeri seni dan sentra perajin di sekitar Kampung Kemasan dan kawasan Kota Lama Gresik.",
      en: "Art galleries and artisan workshops around Kampung Kemasan and Gresik Old Town."
    },

    // Real UMKM producer/contact data was not available at submission time.
    // Left null intentionally rather than fabricated — UI hides these fields
    // via progressive disclosure (see products.html) until real data exists.
    producer: null,
    contact: null,

    destinationId: "kampung-kemasan"
  },
  {
    id: "kerajinan-lokal",
    category: { id: "Kerajinan Tangan", en: "Handicrafts" }, // derived from the product's own description — see AUDIT item 11

    name: {
      id: "Kerajinan Lokal Gresik",
      en: "Gresik Handicrafts"
    },

    tagline: {
      id: "Ragam kerajinan tangan warga sekitar kawasan wisata religi, dari ukiran kayu hingga aksesori religi",
      en: "A range of handmade crafts from villages around the pilgrimage sites, from wood carving to devotional accessories"
    },

    cover: "assets/Document/Kerajinan.png",

    price: {
      id: "Rp 20.000 – Rp 300.000 tergantung jenis kerajinan",
      en: "Rp 20,000 – Rp 300,000 depending on the craft"
    },

    history: {
      id: "Di sekitar kawasan Makam Sunan Giri dan Sunan Prapen, banyak keluarga secara turun-temurun mengembangkan kerajinan tangan skala rumahan, mulai dari ukiran kayu bermotif Islami, tasbih, kopiah anyaman, hingga suvenir bertema ziarah. Kerajinan ini tumbuh seiring ramainya arus peziarah yang datang ke kompleks makam sepanjang tahun.",
      en: "Around the Sunan Giri and Sunan Prapen tomb complexes, many families have long run small home-based craft businesses—Islamic-motif wood carving, prayer beads, woven skullcaps, and pilgrimage-themed souvenirs. These crafts have grown alongside the steady stream of pilgrims visiting the tomb complex throughout the year."
    },

    process: {
      id: "Sebagian besar kerajinan dibuat dengan tangan menggunakan alat sederhana yang diwariskan antar generasi. Ukiran kayu dikerjakan dengan pahat manual, sementara aksesori seperti tasbih dan gelang dirangkai satu per satu sebelum dijual di kios-kios sekitar area ziarah.",
      en: "Most crafts are made entirely by hand using simple tools passed down between generations. Wood carvings are shaped with manual chisels, while accessories such as prayer beads and bracelets are strung one by one before being sold at stalls around the pilgrimage grounds."
    },

    nearbyShop: {
      id: "Kios-kios dan sentra UMKM di sepanjang jalur menuju kompleks Makam Sunan Giri dan Sunan Prapen.",
      en: "Stalls and small workshops along the approach roads to the Sunan Giri and Sunan Prapen tomb complexes."
    },

    // Real UMKM producer/contact data was not available at submission time.
    // Left null intentionally rather than fabricated — UI hides these fields
    // via progressive disclosure (see products.html) until real data exists.
    producer: null,
    contact: null,

    destinationId: "sunan-prapen"
  },
  {
    id: "pusat-oleh-oleh",
    category: { id: "Pusat Oleh-oleh", en: "Souvenir Centre" }, // derived from the product's own description — see AUDIT item 11

    name: {
      id: "Pusat Oleh-Oleh Gresik",
      en: "Gresik Souvenir Centre"
    },

    tagline: {
      id: "Sentra belanja oleh-oleh yang menyatukan kuliner, kerajinan, dan produk UMKM khas Gresik dalam satu kawasan",
      en: "A one-stop shopping district bringing together Gresik's signature snacks, crafts, and UMKM products"
    },

    cover: "assets/Document/Pasar.png",

    price: {
      id: "Bervariasi, mulai Rp 10.000 tergantung produk",
      en: "Prices vary, starting from Rp 10,000 depending on the item"
    },

    history: {
      id: "Seiring bertambahnya jumlah peziarah dan wisatawan yang berkunjung ke Gresik, kawasan sekitar Kota Lama Gresik dan alun-alun kota tumbuh menjadi sentra belanja oleh-oleh yang menghimpun berbagai produk khas dalam satu kawasan, mulai dari pudak, kerupuk, songkok, hingga batik Gresik.",
      en: "As the number of pilgrims and travellers visiting Gresik has grown, the area around Gresik Old Town and the town square has developed into a souvenir shopping district that brings together local products in one place—from pudak cakes and crackers to songkok caps and Gresik batik."
    },

    process: {
      id: "Para pelaku UMKM menitipkan produk mereka di toko-toko dan kios bersama di kawasan ini, memudahkan wisatawan berbelanja berbagai oleh-oleh khas Gresik tanpa perlu mengunjungi setiap sentra produksi satu per satu.",
      en: "Local UMKM producers consign their goods to shared shops and stalls in the district, making it easy for visitors to shop for a variety of Gresik specialities without visiting every individual producer separately."
    },

    nearbyShop: {
      id: "Toko-toko oleh-oleh di sekitar Kota Lama Gresik, Jalan Pahlawan, dan kawasan alun-alun kota.",
      en: "Souvenir shops around Gresik Old Town, Jl. Pahlawan, and the town square."
    },

    // Real UMKM producer/contact data was not available at submission time.
    // Left null intentionally rather than fabricated — UI hides these fields
    // via progressive disclosure (see products.html) until real data exists.
    producer: null,
    contact: null,

    destinationId: "kota-lama-gresik"
  }
];

const JOURNEY_CATEGORIES = [
  {
    id: "religious",

    icon: "moon-star",

    title: {
      id: "Wisata Religi",
      en: "Religious Journey"
    },

    description: {
      id: "Jelajahi jejak para peziarah yang telah berkunjung selama berabad-abad ke makam-makam Wali di Gresik dan rasakan kekayaan sejarah serta spiritualitasnya.",
      en: "Walk the same paths pilgrims have followed for centuries to the tombs of the Wali Songo."
    },

    image: "assets/Document/Makam Sunan Giri.png",

    count: CULINARY.length
  },
  {
    id: "heritage",

    icon: "landmark",

    title: {
      id: "Wisata Heritage",
      en: "Heritage Journey"
    },

    description: {
      id: "Telusuri jejak kejayaan Gresik sebagai kota pelabuhan internasional melalui kawasan pelabuhan bersejarah, bangunan kolonial, dan rumah-rumah saudagar yang telah berdiri selama berabad-abad.",
      en: "Trace Gresik's centuries as a trading port through its harbour and merchant houses."
    },

    image: "assets/Document/kampung kemasan.png",

    count: CULINARY.length
  },
  {
    id: "culinary",

    icon: "utensils",

    title: {
      id: "Wisata Kuliner",
      en: "Culinary Journey"
    },

    description: {
      id: "Nikmati cita rasa khas Gresik melalui hidangan tradisional yang lahir dari perpaduan budaya perdagangan, nilai-nilai religius, dan kehidupan masyarakat pesisir selama berabad-abad.",
      en: "Taste four dishes shaped by centuries of trade, faith, and coastal life."
    },

    image: "assets/Document/ikan sembilang.png",

    count: CULINARY.length
  },
  {
    id: "products",

    icon: "shopping-bag",

    title: {
      id: "Produk Lokal",
      en: "Local Products"
    },

    description: {
      id: "Bawa pulang hasil karya khas Gresik, mulai dari batik, songkok, hingga oleh-oleh tradisional yang dibuat secara turun-temurun oleh para perajin dan pelaku UMKM lokal.",
      en: "Bring home a piece of Gresik, made by the families who have crafted it for generations."
    },

    image: "assets/Document/Batik Gresik.png",

    count: PRODUCTS.length
  }
];

// Ordered checkpoint list used by the Journey Tracker
const JOURNEY_CHECKPOINTS = DESTINATIONS.slice().sort((a, b) => a.order - b.order);

/**
 * TIMELINE — Interactive Historical Timeline data.
 * Powers timeline.html's GSAP scroll-driven storyline: the arrival of
 * Islam in Gresik through to its present role as a pilgrimage town.
 */
const TIMELINE = [
  {
    year: "c. 1082",

    title: {
      id: "Batu Nisan Fatimah binti Maimun",
      en: "Fatimah binti Maimun's Gravestone"
    },

    icon: "scroll",

    text: {
      id: "Batu nisan Fatimah binti Maimun di Gresik merupakan salah satu batu nisan Islam tertua yang bertanggal di Asia Tenggara. Penemuan ini menjadi bukti bahwa komunitas dan pedagang Muslim telah hadir di pesisir utara Pulau Jawa jauh sebelum masa Wali Songo.",
      en: "One of the oldest dated Islamic gravestones in Southeast Asia is found in Gresik, evidence that Muslim traders and communities were present on Java's north coast centuries before the Wali Songo era."
    }
  },
  {
    year: "c. 1350–1419",

    title: {
      id: "Kedatangan Maulana Malik Ibrahim",
      en: "Maulana Malik Ibrahim Arrives"
    },

    icon: "anchor",

    text: {
      id: "Maulana Malik Ibrahim, yang dikenal sebagai pelopor penyebaran Islam di Pulau Jawa, diperkirakan tiba di kawasan Pelabuhan Gresik pada akhir abad ke-14. Melalui dakwah, pendidikan, dan pendekatan sosial kepada masyarakat, beliau meletakkan fondasi penting bagi perkembangan Islam di Jawa yang kemudian diteruskan oleh para Wali Songo.",
      en: "Widely regarded as the first of the Wali Songo to reach Java, he lands near Gresik's harbour and begins teaching—laying the groundwork for the spread of Islam across the island."
    }
  },
  {
    year: "15th century",

    title: {
      id: "Gresik Menjadi 'Gerbang Perdagangan Jawa'",
      en: "Gresik Becomes 'Java's Gate of Trade'"
    },

    icon: "ship",

    text: {
      id: "Pada abad ke-15, Gresik berkembang menjadi salah satu pelabuhan perdagangan terpenting di Nusantara. Pedagang dari Tiongkok, Arab, Gujarat, dan berbagai wilayah Asia Tenggara datang untuk memperdagangkan rempah-rempah, garam, kain, serta berbagai komoditas lainnya. Kejayaan perdagangan maritim inilah yang menjadi cikal bakal kawasan heritage Bandar Grissee yang dapat dinikmati hingga saat ini.",
      en: "Chinese, Arab, and Gujarati merchants traded spices, salt, cotton, and other valuable goods through Gresik's harbour, making it one of the busiest port towns in the Indonesian archipelago. This flourishing maritime era laid the foundation for what is now preserved as the Bandar Grissee heritage waterfront."
    }
  },
  {
    year: "c. 1442–1506",

    title: {
      id: "Sunan Giri Mendirikan Pusat Pendidikan Islam",
      en: "Sunan Giri Founds a Center of Learning"
    },

    icon: "moon-star",

    text: {
      id: "Raden Paku, yang kemudian dikenal sebagai Sunan Giri, mendirikan pusat pendidikan Islam atau pesantren di Bukit Giri. Lembaga ini berkembang menjadi salah satu pusat pembelajaran Islam paling berpengaruh di Nusantara, melahirkan banyak ulama dan menyebarkan ajaran Islam ke berbagai wilayah di Jawa, Madura, Kalimantan, Sulawesi, hingga Nusa Tenggara.",
      en: "Raden Paku, later known as Sunan Giri, established an Islamic boarding school on Giri Hill that grew into one of the archipelago's most influential centres of Islamic learning. From here, scholars and missionaries helped spread Islamic teachings across Java, Madura, Kalimantan, Sulawesi, and eastern Indonesia."
    }
  },
  {
    year: "Early 20th century",

    title: {
      id: "Masa Keemasan Kampung Kemasan",
      en: "Kampung Kemasan's Golden Age"
    },

    icon: "landmark",

    text: {
      id: "Pada awal abad ke-20, keluarga-keluarga saudagar Tionghoa-Jawa membangun deretan rumah megah di Kampung Kemasan sebagai simbol kemakmuran hasil perdagangan. Arsitekturnya memadukan unsur Tionghoa, kolonial Belanda, dan tradisional Jawa, menjadikan kawasan ini salah satu warisan budaya paling berharga yang masih bertahan di Gresik hingga sekarang.",
      en: "During the early 20th century, wealthy Chinese-Javanese merchant families built the elegant houses of Kampung Kemasan, reflecting the prosperity of Gresik's trading era. Their architecture combines Chinese, Dutch colonial, and traditional Javanese influences, leaving behind one of the city's most valuable cultural heritage districts."
    }
  },
  {
    year: "Today",

    title: {
      id: "Gresik: Kota Ziarah yang Tetap Hidup",
      en: "A Living Pilgrimage Town"
    },

    icon: "sparkles",

    text: {
      id: "Hingga saat ini, Gresik tetap menjadi salah satu destinasi wisata religi terpenting di Indonesia. Ribuan peziarah setiap tahun mengunjungi Makam Sunan Giri dan Maulana Malik Ibrahim untuk mengenang sejarah penyebaran Islam di Nusantara. Di sisi lain, kekayaan kuliner khas seperti Pudak, Nasi Krawu, Otak-Otak Bandeng, serta kerajinan lokal seperti Songkok dan Batik Gresik terus dilestarikan oleh masyarakat sebagai bagian dari identitas budaya yang tumbuh dari sejarah panjang kota pelabuhan ini.",
      en: "Today, Gresik continues to welcome pilgrims to the sacred tombs of Sunan Giri and Maulana Malik Ibrahim while preserving its rich cultural heritage. Traditional delicacies such as Pudak, Nasi Krawu, and Otak-Otak Bandeng, together with local crafts like Songkok and Gresik Batik, continue to thrive—carrying forward the spirit of a historic trading port into the modern era."
    }
  },
];

/**
 * EVENTS — Festival & Event Calendar.
 * Dates are approximate/annual patterns since exact dates shift with
 * the Islamic calendar; each event links back to its most relevant
 * destination for a seamless recommendation loop.
 */
const EVENTS = [
  {
    id: "haul-sunan-giri",

    name: {
      id: "Haul Sunan Giri",
      en: "Haul of Sunan Giri"
    },

    month: {
      id: "Rabiul Awal (Kalender Hijriah)",
      en: "Rabi' al-Awwal (Islamic Calendar)"
    },

    icon: "moon-star",

    description: {
      id: "Haul Sunan Giri merupakan peringatan tahunan untuk mengenang jasa dan perjuangan Sunan Giri dalam menyebarkan Islam di Nusantara. Ribuan peziarah dari berbagai daerah di Pulau Jawa dan Indonesia datang untuk mengikuti doa bersama, pembacaan tahlil, pengajian, serta tradisi makan bersama di kawasan kompleks makam.",
      en: "The annual commemoration of Sunan Giri honours his legacy in spreading Islam throughout the Indonesian archipelago. Thousands of pilgrims from across Java gather for prayers, Quran recitations, religious lectures, and communal meals around the tomb complex."
    },

    destinationId: "sunan-giri"
  },
  {
    id: "haul-malik-ibrahim",

    name: {
      id: "Haul Maulana Malik Ibrahim",
      en: "Haul of Maulana Malik Ibrahim"
    },

    month: {
      id: "Rabiul Awal (Kalender Hijriah)",
      en: "Rabi' al-Awwal (Islamic Calendar)"
    },

    icon: "moon-star",

    description: {
      id: "Haul Maulana Malik Ibrahim merupakan peringatan tahunan untuk mengenang jasa Maulana Malik Ibrahim sebagai pelopor penyebaran Islam di Pulau Jawa. Acara ini dipusatkan di kompleks makam beliau dekat kawasan Kota Lama Gresik dan dihadiri ribuan peziarah yang mengikuti doa bersama, pembacaan Al-Qur'an, pengajian, serta berbagai kegiatan keagamaan.",
      en: "An annual commemoration honouring Maulana Malik Ibrahim, widely regarded as the first of the Wali Songo to arrive in Java. Held at his tomb near Gresik's historic old harbour, the event brings together thousands of pilgrims for prayers, Quran recitations, religious lectures, and other Islamic traditions."
    },

    destinationId: "malik-ibrahim"
  },
  {
    id: "pasar-bandeng",

    name: {
      id: "Pasar Bandeng",
      en: "Pasar Bandeng (Milkfish Festival)"
    },

    month: {
      id: "Menjelang Hari Raya Idulfitri",
      en: "Ahead of Eid al-Fitr"
    },

    icon: "fish",

    description: {
      id: "Pasar Bandeng merupakan tradisi tahunan khas Gresik yang telah berlangsung selama lebih dari satu abad. Festival ini diselenggarakan menjelang Hari Raya Idulfitri dan menampilkan lelang serta penjualan ikan bandeng berukuran besar hasil tambak lokal. Selain menjadi ajang perdagangan, acara ini juga dimeriahkan dengan bazar kuliner, pertunjukan seni, dan berbagai kegiatan budaya yang menarik ribuan pengunjung setiap tahunnya.",
      en: "Pasar Bandeng is a century-old Gresik tradition held in the days leading up to Eid al-Fitr. The festival features auctions and sales of giant locally farmed milkfish alongside food stalls, cultural performances, and festive night markets, making it one of the city's most anticipated annual celebrations."
    },

    destinationId: "bandar-grissee"
  },
  {
    id: "damar-kurung-festival",

    name: {
      id: "Festival Damar Kurung",
      en: "Damar Kurung Lantern Festival"
    },

    month: {
      id: "Selama Bulan Ramadan",
      en: "During Ramadan"
    },

    icon: "lamp",

    description: {
      id: "Festival Damar Kurung merupakan perayaan budaya khas Gresik yang menampilkan lentera tradisional berbahan kertas bergambar atau dikenal sebagai damar kurung. Selama bulan Ramadan, kawasan Kota Lama dan Kampung Kemasan dihiasi ratusan lentera berwarna-warni, disertai pameran seni, pertunjukan budaya, dan berbagai kegiatan masyarakat yang melestarikan warisan seni rakyat khas Gresik.",
      en: "The Damar Kurung Lantern Festival celebrates one of Gresik's most distinctive cultural traditions. During Ramadan, hundreds of hand-painted paper lanterns illuminate the Old Town and Kampung Kemasan, accompanied by art exhibitions, cultural performances, and community events that preserve this unique folk-art heritage."
    },

    destinationId: "kampung-kemasan"
  },
  {
    id: "malam-selawe",

    name: {
      id: "Malam Selawe",
      en: "Malam Selawe (The 25th Night)"
    },

    month: {
      id: "Malam ke-25 Ramadan (Kalender Hijriah)",
      en: "The 25th Night of Ramadan (Islamic Calendar)"
    },

    icon: "moon-star",

    description: {
      id: "Malam Selawe adalah tradisi berabad-abad yang telah berlangsung sejak zaman Sunan Giri, ketika para santri diajak beriktikaf mencari keberkahan Lailatulqadar. Ribuan peziarah memadati kawasan Masjid Ainul Yaqin dan Makam Sunan Giri pada malam ke-25 Ramadan untuk salat tarawih berjamaah, munajat, serta pembacaan Surat Al-Ikhlas secara bersama-sama, sementara puluhan pelaku UMKM turut menyemarakkan suasana dengan menjajakan jajanan khas Gresik di sepanjang jalan menuju makam.",
      en: "Malam Selawe is a centuries-old tradition dating back to the era of Sunan Giri, when his students would retreat in prayer seeking the blessings of Lailatul Qadar. Thousands of pilgrims gather around Masjid Ainul Yaqin and the Sunan Giri tomb complex on the 25th night of Ramadan for communal tarawih prayers, supplication, and recitations, while dozens of UMKM vendors line the road to the tomb selling Gresik's traditional snacks."
    },

    destinationId: "sunan-giri"
  },
  {
    id: "kolak-ayam",

    name: {
      id: "Kolak Ayam (Sanggring)",
      en: "Kolak Ayam (Sanggring)"
    },

    month: {
      id: "Malam ke-23 Ramadan (Kalender Hijriah)",
      en: "The 23rd Night of Ramadan (Islamic Calendar)"
    },

    icon: "soup",

    description: {
      id: "Tradisi Sanggring atau Kolak Ayam telah berlangsung lebih dari lima abad di Desa Gumeno, Kecamatan Manyar, sejak masa dakwah Sunan Dalem, putra Sunan Giri. Konon, Sunan Dalem sembuh dari sakit setelah menyantap kolak berisi ayam sesuai petunjuk yang diterimanya dalam mimpi. Setiap malam ke-23 Ramadan, warga memasak ribuan porsi kolak ayam secara bersama-sama di Masjid Jami Sunan Dalem, kemudian membagikannya kepada peziarah dan tamu dari berbagai daerah sebagai berbuka puasa bersama. Tradisi ini telah ditetapkan sebagai Warisan Budaya Tak Benda Indonesia.",
      en: "The Sanggring, or Kolak Ayam, tradition has been observed for more than five centuries in Gumeno village, Manyar district, since the missionary era of Sunan Dalem, Sunan Giri's son. Legend holds that Sunan Dalem recovered from illness after eating a chicken-based kolak following instructions received in a dream. Every 23rd night of Ramadan, villagers cook thousands of portions of kolak ayam together at the Masjid Jami Sunan Dalem, then share them with pilgrims and guests from across the region for a communal iftar. The tradition has been recognised as one of Indonesia's Intangible Cultural Heritage traditions."
    },

    destinationId: "sunan-prapen"
  },
  {
    id: "rebo-wekasan",

    name: {
      id: "Rebo Wekasan",
      en: "Rebo Wekasan"
    },

    month: {
      id: "Rabu terakhir bulan Safar (Kalender Hijriah)",
      en: "The last Wednesday of Safar (Islamic Calendar)"
    },

    icon: "shield",

    description: {
      id: "Rebo Wekasan adalah tradisi tolak bala yang diyakini masyarakat Desa Suci, Kecamatan Manyar, telah berlangsung sejak era Sunan Giri melalui muridnya, Syekh Jamaluddin Malik. Digelar setiap Rabu terakhir bulan Safar, tradisi ini diisi dengan doa bersama, kirab tumpeng raksasa sejauh satu kilometer yang diarak oleh warga dan kelompok pencak silat, lantunan hadrah, hingga tradisi mandi di Sendang Sono yang dipercaya membawa keberkahan. Acara ini sekaligus menjadi perayaan hari jadi Desa Suci dan momen pulang kampung bagi warga yang merantau.",
      en: "Rebo Wekasan is a protective ritual believed by the people of Suci village, Manyar district, to date back to the era of Sunan Giri through his disciple, Syekh Jamaluddin Malik. Held every last Wednesday of the Islamic month of Safar, the tradition features communal prayers, a kilometre-long procession of giant tumpeng carried by residents and silat groups, hadrah chanting, and a ritual bath at Sendang Sono believed to bring blessings. The event doubles as the village's anniversary celebration and a homecoming moment for residents who have moved away."
    },

    destinationId: "siti-fatimah-binti-maimun"
  },
];

/** Badge definitions live in achievements.js — kept alongside progress
 *  logic since they're derived data, not authored content. */

window.DESTINATIONS = DESTINATIONS;
window.CULINARY = CULINARY;
window.PRODUCTS = PRODUCTS;

window.JOURNEY_CATEGORIES = JOURNEY_CATEGORIES;
window.JOURNEY_CHECKPOINTS = JOURNEY_CHECKPOINTS;
window.TIMELINE = TIMELINE;
window.EVENTS = EVENTS;