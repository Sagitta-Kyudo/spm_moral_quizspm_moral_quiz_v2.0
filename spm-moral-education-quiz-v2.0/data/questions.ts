import { Question } from '../types';

const topics = {
    integrity: { ms: "Integriti & Norma Komuniti", en: "Integrity & Community Norms" },
    family: { ms: "Keluarga & Hubungan", en: "Family & Relationships" },
    citizen: { ms: "Kenegaraan & Hak", en: "Nationhood & Rights" },
    tech: { ms: "Teknologi & Etika (TMK)", en: "Technology & Ethics (ICT)" },
    environment: { ms: "Kelestarian Alam", en: "Environmental Sustainability" },
    financial: { ms: "Pengurusan Kewangan", en: "Financial Management" },
    global: { ms: "Isu Global & Kerjasama", en: "Global Issues & Cooperation" },
    social: { ms: "Gejala Sosial & Remaja", en: "Social Ills & Youth" }
};

// Existing manual questions (Preserved)
const existingQuestions: Question[] = [
    // Integrity - MCQ
    {
        topic: topics.integrity,
        type: 'mcq',
        question: { ms: "Apabila anda terjumpa dompet di kantin sekolah, tindakan yang paling berintegriti ialah...", en: "When you find a wallet in the school canteen, the most integral action is to..." },
        options: [
            { ms: "Menyerahkannya kepada guru atau pejabat sekolah.", en: "Hand it over to a teacher or the school office." },
            { ms: "Mengambil wang dan membuang dompet itu.", en: "Take the money and throw away the wallet." },
            { ms: "Menyimpannya dan menunggu jika ada yang mencari.", en: "Keep it and wait to see if anyone is looking for it." },
            { ms: "Bertanya kepada rakan-rakan jika mereka memilikinya.", en: "Ask your friends if it belongs to them." },
        ],
        answer: "Menyerahkannya kepada guru atau pejabat sekolah.",
        explanation: { ms: "Nilai kejujuran dan amanah menuntut kita untuk memulangkan barang yang dijumpai kepada pemiliknya yang sah.", en: "The values of honesty and trustworthiness require us to return found items to their rightful owner." }
    },
    // Family - MCQ
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Ali melihat adiknya tidak menghormati orang tua. Apakah nasihat yang paling sesuai diberikan oleh Ali?", en: "Ali sees his younger sibling disrespecting their elders. What is the most appropriate advice for Ali to give?" },
        options: [
            { ms: "Menghormati orang tua adalah amalan mulia.", en: "Respecting elders is a noble practice." },
            { ms: "Biarkan sahaja kelakuan adik.", en: "Just ignore the sibling's behavior." },
            { ms: "Marah adik di hadapan orang tua.", en: "Scold the sibling in front of the elders." },
            { ms: "Meniru perbuatan adik.", en: "Imitate the sibling's behavior." },
        ],
        answer: "Menghormati orang tua adalah amalan mulia.",
        explanation: { ms: "Nilai hormat mesti diamalkan untuk mengeratkan hubungan kekeluargaan.", en: "The value of respect must be practiced to strengthen family relationships." }
    },
    // Citizen - MCQ
    {
        topic: topics.citizen,
        type: 'mcq',
        question: { ms: "Sebagai warganegara yang bertanggungjawab, apakah peranan anda semasa pilihan raya?", en: "As a responsible citizen, what is your role during a general election?" },
        options: [
            { ms: "Keluar mengundi untuk memilih wakil rakyat.", en: "Go out to vote to elect a representative." },
            { ms: "Mengabaikan hari pengundian.", en: "Ignore the polling day." },
            { ms: "Mempengaruhi orang lain untuk tidak mengundi.", en: "Influence others not to vote." },
            { ms: "Pergi bercuti pada hari pengundian.", en: "Go on vacation on polling day." },
        ],
        answer: "Keluar mengundi untuk memilih wakil rakyat.",
        explanation: { ms: "Mengundi adalah hak dan tanggungjawab setiap warganegara untuk memastikan sistem demokrasi negara berjalan lancar.", en: "Voting is the right and responsibility of every citizen to ensure the country's democratic system runs smoothly." }
    },
    // Tech - True/False
    {
        topic: topics.tech,
        type: 'true-false',
        question: { ms: "Menyebarkan maklumat yang belum disahkan kesahihannya di media sosial adalah satu tindakan yang beretika.", en: "Spreading unverified information on social media is an ethical action." },
        options: [
            { ms: "Benar", en: "True" },
            { ms: "Palsu", en: "False" },
        ],
        answer: "Palsu",
        explanation: { ms: "Kita mesti mengesahkan sebarang maklumat sebelum berkongsi untuk mengelakkan penyebaran berita palsu yang boleh memudaratkan.", en: "We must verify any information before sharing to avoid spreading harmful fake news." }
    },
    // Environment - True/False
    {
        topic: topics.environment,
        type: 'true-false',
        question: { ms: "Menggunakan beg plastik sekali guna setiap kali membeli-belah membantu kelestarian alam.", en: "Using single-use plastic bags every time you shop helps environmental sustainability." },
        options: [
            { ms: "Benar", en: "True" },
            { ms: "Palsu", en: "False" },
        ],
        answer: "Palsu",
        explanation: { ms: "Amalan 3R (Reduce, Reuse, Recycle) seperti menggunakan beg kitar semula adalah penting untuk mengurangkan sisa plastik.", en: "Practicing 3R (Reduce, Reuse, Recycle) such as using reusable bags is important to reduce plastic waste." }
    },
    // Integrity - Fill-in-the-blank
    {
        topic: topics.integrity,
        type: 'fill-in-blank',
        question: { ms: "Seorang pengawas yang tidak melaporkan kesalahan rakannya telah mengabaikan nilai ________.", en: "A prefect who does not report their friend's mistake has neglected the value of ________." },
        answer: "amanah",
        explanation: { ms: "Amanah merujuk kepada tanggungjawab yang diberikan dan mesti dilaksanakan dengan jujur tanpa mengira pertalian.", en: "Trustworthiness refers to the responsibility given and must be carried out honestly regardless of relationships." }
    },
    // Family - Fill-in-the-blank
    {
        topic: topics.family,
        type: 'fill-in-blank',
        question: { ms: "Kasih ________ terhadap keluarga dapat ditunjukkan melalui keprihatinan dan bantuan tanpa mengharapkan balasan.", en: "________ love for the family can be shown through care and help without expecting anything in return." },
        answer: "sayang",
        explanation: { ms: "Kasih sayang adalah asas kepada sebuah keluarga yang harmoni dan bahagia.", en: "Love and affection are the foundation of a harmonious and happy family." }
    }
];

// New Questions based on "MODUL SINARAN HARAPAN LULUS MORAL SPM 2025" and "Topik Fokus"
const newFocusQuestions: Question[] = [
    // --- S1: MASALAH REMAJA / GEJALA SOSIAL ---
    // Punca
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Antara berikut, manakah merupakan punca utama remaja terlibat dalam gejala sosial?", en: "Which of the following is a main cause of teenagers getting involved in social ills?" },
        options: [
            { ms: "Kurang didikan agama dan moral", en: "Lack of religious and moral education" },
            { ms: "Terlalu banyak kerja sekolah", en: "Too much homework" },
            { ms: "Ibu bapa yang terlalu penyayang", en: "Parents who are too loving" },
            { ms: "Kemudahan awam yang banyak", en: "Abundant public facilities" }
        ],
        answer: "Kurang didikan agama dan moral",
        explanation: { ms: "Tanpa pegangan agama yang kuat, remaja mudah terpengaruh dengan anasir negatif.", en: "Without strong religious values, teenagers are easily influenced by negative elements." }
    },
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Sikap 'suka ikut kawan buat jahat' menunjukkan remaja tersebut kurang nilai...", en: "The attitude of 'following friends to do bad things' shows the teenager lacks the value of..." },
        options: [
            { ms: "Rasional", en: "Rationality" },
            { ms: "Kerajinan", en: "Diligence" },
            { ms: "Kesederhanaan", en: "Moderation" },
            { ms: "Berterima kasih", en: "Gratitude" }
        ],
        answer: "Rasional",
        explanation: { ms: "Nilai rasional membolehkan seseorang berfikir tentang kesan buruk sebelum bertindak.", en: "Rationality allows one to think about bad consequences before acting." }
    },
    // Kesan
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Apakah kesan jangka panjang jika remaja mempunyai rekod jenayah?", en: "What is the long-term effect if a teenager has a criminal record?" },
        options: [
            { ms: "Sukar mendapat pekerjaan", en: "Difficult to get a job" },
            { ms: "Menjadi terkenal di media sosial", en: "Become famous on social media" },
            { ms: "Mudah mendapat biasiswa", en: "Easily get scholarships" },
            { ms: "Dihormati oleh jiran", en: "Respected by neighbors" }
        ],
        answer: "Sukar mendapat pekerjaan",
        explanation: { ms: "Rekod jenayah mencemarkan integriti diri dan menyukarkan majikan mempercayai individu tersebut.", en: "A criminal record tarnishes personal integrity and makes it hard for employers to trust the individual." }
    },
    {
        topic: topics.social,
        type: 'true-false',
        question: { ms: "Penglibatan dalam gangsterisme akan menyebabkan masa depan remaja terjejas.", en: "Involvement in gangsterism will ruin a teenager's future." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Benar",
        explanation: { ms: "Gangsterisme membawa kepada keganasan dan masalah undang-undang.", en: "Gangsterism leads to violence and legal problems." }
    },
    // Langkah
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Bagaimanakah sekolah boleh membantu menangani masalah buli?", en: "How can schools help address bullying problems?" },
        options: [
            { ms: "Melaksanakan kempen kesedaran anti-buli", en: "Implement anti-bullying awareness campaigns" },
            { ms: "Menutup sekolah", en: "Close the school" },
            { ms: "Membiarkan pelajar menyelesaikannya sendiri", en: "Let students solve it themselves" },
            { ms: "Memberi hadiah kepada pembuli", en: "Give gifts to bullies" }
        ],
        answer: "Melaksanakan kempen kesedaran anti-buli",
        explanation: { ms: "Pendidikan dan kesedaran adalah langkah pencegahan awal yang penting.", en: "Education and awareness are crucial early prevention steps." }
    },
    {
        topic: topics.social,
        type: 'fill-in-blank',
        question: { ms: "Ibu bapa perlu memantau ________ anak-anak supaya tidak terjebak dengan rakan yang negatif.", en: "Parents need to monitor their children's ________ so they don't get involved with negative friends." },
        answer: "pergaulan",
        explanation: { ms: "Mengawasi dengan siapa anak berkawan adalah tanggungjawab ibu bapa.", en: "Supervising who children are friends with is a parental responsibility." }
    },

    // --- S2: JENAYAH / SALAH LAKU ---
    {
        topic: topics.integrity,
        type: 'mcq',
        question: { ms: "Perasaan sedih dan kecewa apabila membaca berita jenayah menunjukkan nilai...", en: "Feeling sad and disappointed when reading crime news shows the value of..." },
        options: [
            { ms: "Kasih sayang dan empati", en: "Love and empathy" },
            { ms: "Keberanian", en: "Courage" },
            { ms: "Berdikari", en: "Self-reliance" },
            { ms: "Kejujuran", en: "Honesty" }
        ],
        answer: "Kasih sayang dan empati",
        explanation: { ms: "Rakyat yang prihatin akan berasa sedih melihat kemudaratan dalam masyarakat.", en: "Concerned citizens feel sad seeing harm in society." }
    },
    {
        topic: topics.integrity,
        type: 'mcq',
        question: { ms: "Hukuman berat seperti penjara bertujuan untuk...", en: "Heavy punishments like imprisonment are intended to..." },
        options: [
            { ms: "Memberi pengajaran dan menakutkan pesalah", en: "Teach a lesson and deter offenders" },
            { ms: "Membazirkan wang kerajaan", en: "Waste government money" },
            { ms: "Memberi tempat tinggal percuma", en: "Provide free accommodation" },
            { ms: "Menambahkan kenalan penjenayah", en: "Increase criminal contacts" }
        ],
        answer: "Memberi pengajaran dan menakutkan pesalah",
        explanation: { ms: "Undang-undang dikuatkuasakan untuk menjaga ketenteraman awam.", en: "Laws are enforced to maintain public order." }
    },
    {
        topic: topics.integrity,
        type: 'fill-in-blank',
        question: { ms: "Jenayah rasuah boleh dilaporkan kepada Suruhanjaya ________ Rasuah Malaysia (SPRM).", en: "Corruption crimes can be reported to the Malaysian Anti-________ Commission (MACC)." },
        answer: "pencegahan",
        explanation: { ms: "SPRM adalah badan yang bertanggungjawab membanteras rasuah di Malaysia.", en: "MACC is the body responsible for combating corruption in Malaysia." }
    },
    {
        topic: topics.integrity,
        type: 'true-false',
        question: { ms: "Menyembunyikan bukti jenayah rakan adalah tanda persahabatan yang setia.", en: "Hiding evidence of a friend's crime is a sign of loyal friendship." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Palsu",
        explanation: { ms: "Bersubahat dalam jenayah adalah salah di sisi undang-undang dan moral.", en: "Complicity in crime is wrong legally and morally." }
    },

    // --- S3: MASALAH KELUARGA ---
    // Punca & Kesan
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Penceraian ibu bapa sering memberikan kesan emosi yang mendalam kepada...", en: "Parental divorce often has a deep emotional impact on..." },
        options: [
            { ms: "Anak-anak", en: "Children" },
            { ms: "Jiran tetangga", en: "Neighbors" },
            { ms: "Majikan", en: "Employers" },
            { ms: "Guru sekolah", en: "School teachers" }
        ],
        answer: "Anak-anak",
        explanation: { ms: "Anak-anak kehilangan kasih sayang dan perhatian yang sewajarnya apabila keluarga perpecah.", en: "Children lose proper love and attention when families break apart." }
    },
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Keganasan rumah tangga bertentangan dengan nilai...", en: "Domestic violence contradicts the value of..." },
        options: [
            { ms: "Kasih sayang dan hormat", en: "Love and respect" },
            { ms: "Kebebasan", en: "Freedom" },
            { ms: "Kerajinan", en: "Diligence" },
            { ms: "Berdikari", en: "Self-reliance" }
        ],
        answer: "Kasih sayang dan hormat",
        explanation: { ms: "Keluarga sepatutnya menjadi tempat perlindungan yang selamat, bukan tempat keganasan.", en: "Family should be a safe haven, not a place of violence." }
    },
    {
        topic: topics.family,
        type: 'fill-in-blank',
        question: { ms: "Sikap saling ________ antara suami isteri penting untuk mengelakkan pergaduhan.", en: "Mutual ________ between husband and wife is important to avoid fights." },
        answer: "menghormati",
        explanation: { ms: "Hormat-menghormati adalah kunci kelestarian hubungan perkahwinan.", en: "Mutual respect is key to the sustainability of a marriage relationship." }
    },
    {
        topic: topics.family,
        type: 'true-false',
        question: { ms: "Membawa masalah keluarga ke media sosial adalah cara penyelesaian yang matang.", en: "Taking family problems to social media is a mature way of solving them." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Palsu",
        explanation: { ms: "Ia membuka aib keluarga dan memburukkan keadaan.", en: "It exposes family shame and worsens the situation." }
    },
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Apakah peranan anak untuk menjaga nama baik keluarga?", en: "What is the child's role in protecting the family's good name?" },
        options: [
            { ms: "Berakhlak mulia dan menjauhi gejala sosial", en: "Be virtuous and avoid social ills" },
            { ms: "Menjadi kaya dengan apa cara sekalipun", en: "Becoming rich by any means necessary" },
            { ms: "Membandingkan keluarga dengan orang lain", en: "Comparing family with others" },
            { ms: "Melawan cakap ibu bapa", en: "Talking back to parents" }
        ],
        answer: "Berakhlak mulia dan menjauhi gejala sosial",
        explanation: { ms: "Tingkah laku anak mencerminkan didikan keluarga.", en: "A child's behavior reflects family upbringing." }
    },

    // --- S4: ISU TMK (TEKNOLOGI) ---
    {
        topic: topics.tech,
        type: 'mcq',
        question: { ms: "Apakah yang dimaksudkan dengan 'phishing' dalam konteks jenayah siber?", en: "What is meant by 'phishing' in the context of cybercrime?" },
        options: [
            { ms: "Cubaan mendapatkan maklumat peribadi secara tidak sah", en: "Attempt to obtain personal information illegally" },
            { ms: "Memancing ikan di sungai", en: "Fishing in the river" },
            { ms: "Menonton video dalam talian", en: "Watching videos online" },
            { ms: "Membaiki komputer rosak", en: "Repairing broken computers" }
        ],
        answer: "Cubaan mendapatkan maklumat peribadi secara tidak sah",
        explanation: { ms: "Phishing menggunakan emel atau pautan palsu untuk menipu mangsa.", en: "Phishing uses fake emails or links to trick victims." }
    },
    {
        topic: topics.tech,
        type: 'mcq',
        question: { ms: "Mengapakah kita perlu mengelak daripada menyebarkan berita palsu?", en: "Why should we avoid spreading fake news?" },
        options: [
            { ms: "Boleh menimbulkan panik dan perpecahan masyarakat", en: "Can cause panic and social division" },
            { ms: "Supaya kita mendapat 'like' yang banyak", en: "So we get many 'likes'" },
            { ms: "Kerana ia menyeronokkan", en: "Because it is fun" },
            { ms: "Tiada sebab tertentu", en: "No specific reason" }
        ],
        answer: "Boleh menimbulkan panik dan perpecahan masyarakat",
        explanation: { ms: "Berita palsu boleh mengganggu ketenteraman awam dan keselamatan negara.", en: "Fake news can disrupt public order and national security." }
    },
    {
        topic: topics.tech,
        type: 'fill-in-blank',
        question: { ms: "Penggunaan TMK secara beretika termasuklah tidak memuat turun perisian ________.", en: "Ethical use of ICT includes not downloading ________ software." },
        answer: "cetak rompak",
        explanation: { ms: "Menggunakan perisian cetak rompak melanggar hak cipta intelek.", en: "Using pirated software violates intellectual property rights." }
    },
    {
        topic: topics.tech,
        type: 'true-false',
        question: { ms: "Buli siber tidak memberi kesan serius kerana ia hanya berlaku di alam maya.", en: "Cyberbullying has no serious effect because it only happens virtually." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Palsu",
        explanation: { ms: "Buli siber boleh menyebabkan kemurungan dan tekanan mental yang nyata.", en: "Cyberbullying can cause real depression and mental stress." }
    },
    {
        topic: topics.tech,
        type: 'mcq',
        question: { ms: "Kebaikan TMK jika digunakan dengan betul ialah...", en: "The benefit of ICT if used correctly is..." },
        options: [
            { ms: "Memudahkan urusan harian dan pembelajaran", en: "Facilitates daily affairs and learning" },
            { ms: "Menjadikan manusia malas berfikir", en: "Makes humans lazy to think" },
            { ms: "Mengurangkan interaksi sosial fizikal", en: "Reduces physical social interaction" },
            { ms: "Meningkatkan bil elektrik", en: "Increases electricity bills" }
        ],
        answer: "Memudahkan urusan harian dan pembelajaran",
        explanation: { ms: "Teknologi dicipta untuk memajukan kehidupan manusia.", en: "Technology is created to advance human life." }
    },

    // --- S5: NORMA MASYARAKAT ---
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Apakah perasaan individu yang mengamalkan norma masyarakat yang positif?", en: "What is the feeling of an individual who practices positive community norms?" },
        options: [
            { ms: "Gembira dan tenang", en: "Happy and calm" },
            { ms: "Gelisah dan takut", en: "Anxious and afraid" },
            { ms: "Marah dan dendam", en: "Angry and vengeful" },
            { ms: "Sombong", en: "Arrogant" }
        ],
        answer: "Gembira dan tenang",
        explanation: { ms: "Hidup selari dengan norma masyarakat membawa ketenangan jiwa.", en: "Living in line with community norms brings peace of mind." }
    },
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Antara berikut, manakah amalan norma masyarakat Malaysia?", en: "Which of the following is a practice of Malaysian community norms?" },
        options: [
            { ms: "Kunjung-mengunjung semasa perayaan", en: "Visiting during festivals" },
            { ms: "Bercakap kasar dengan orang tua", en: "Speaking rudely to elders" },
            { ms: "Mementingkan diri sendiri di jalan raya", en: "Being selfish on the road" },
            { ms: "Membuang sampah merata-rata", en: "Throwing rubbish everywhere" }
        ],
        answer: "Kunjung-mengunjung semasa perayaan",
        explanation: { ms: "Amalan ini mengeratkan perpaduan kaum.", en: "This practice strengthens racial unity." }
    },
    {
        topic: topics.social,
        type: 'true-false',
        question: { ms: "Norma masyarakat global mungkin berbeza mengikut budaya dan agama.", en: "Global community norms may vary according to culture and religion." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Benar",
        explanation: { ms: "Kita perlu menghormati perbezaan budaya antarabangsa.", en: "We need to respect international cultural differences." }
    },
    
    // --- S6: PENGURUSAN KEWANGAN ---
    {
        topic: topics.financial,
        type: 'mcq',
        question: { ms: "Tindakan berbelanja melebihi pendapatan dikenali sebagai...", en: "The act of spending more than income is known as..." },
        options: [
            { ms: "Boros", en: "Wasteful" },
            { ms: "Kedekut", en: "Stingy" },
            { ms: "Bijak", en: "Wise" },
            { ms: "Dermawan", en: "Generous" }
        ],
        answer: "Boros",
        explanation: { ms: "Sikap boros membawa kepada masalah kewangan.", en: "Wastefulness leads to financial problems." }
    },
    {
        topic: topics.financial,
        type: 'mcq',
        question: { ms: "Apakah kepentingan menyimpan wang untuk masa hadapan?", en: "What is the importance of saving money for the future?" },
        options: [
            { ms: "Persediaan untuk hari tua dan kecemasan", en: "Preparation for old age and emergencies" },
            { ms: "Untuk menunjuk-nunjuk kepada kawan", en: "To show off to friends" },
            { ms: "Supaya boleh membeli barang haram", en: "To buy illegal items" },
            { ms: "Untuk mengelakkan cukai", en: "To avoid tax" }
        ],
        answer: "Persediaan untuk hari tua dan kecemasan",
        explanation: { ms: "Simpanan menjamin keselamatan kewangan jangka panjang.", en: "Savings guarantee long-term financial security." }
    },
    {
        topic: topics.financial,
        type: 'fill-in-blank',
        question: { ms: "Penggunaan kad ________ tanpa kawalan boleh menyebabkan seseorang muflis.", en: "Uncontrolled use of ________ cards can cause someone to go bankrupt." },
        answer: "kredit",
        explanation: { ms: "Hutang kad kredit mempunyai faedah yang tinggi jika tidak dibayar penuh.", en: "Credit card debt has high interest if not paid in full." }
    },
    {
        topic: topics.financial,
        type: 'mcq',
        question: { ms: "Salah satu cara membeli secara bijak ialah...", en: "One way to buy wisely is..." },
        options: [
            { ms: "Membandingkan harga sebelum membeli", en: "Comparing prices before buying" },
            { ms: "Membeli barang kerana pengaruh iklan", en: "Buying items due to ad influence" },
            { ms: "Membeli barang yang tidak diperlukan", en: "Buying unnecessary items" },
            { ms: "Mengikut trend terkini semata-mata", en: "Following the latest trends purely" }
        ],
        answer: "Membandingkan harga sebelum membeli",
        explanation: { ms: "Perbandingan harga memastikan kita mendapat nilai terbaik.", en: "Price comparison ensures we get the best value." }
    },

    // --- S7: ISU GLOBAL ---
    {
        topic: topics.global,
        type: 'mcq',
        question: { ms: "Kerjasama antarabangsa dalam bidang perubatan penting untuk...", en: "International cooperation in medicine is important to..." },
        options: [
            { ms: "Mengawal penyebaran wabak penyakit (contoh: COVID-19)", en: "Control the spread of disease outbreaks (e.g., COVID-19)" },
            { ms: "Menaikkan harga ubat", en: "Raise medicine prices" },
            { ms: "Menghalang negara miskin mendapat rawatan", en: "Prevent poor countries from getting treatment" },
            { ms: "Mewujudkan persaingan tidak sihat", en: "Create unhealthy competition" }
        ],
        answer: "Mengawal penyebaran wabak penyakit (contoh: COVID-19)",
        explanation: { ms: "Penyakit tidak mengenal sempadan, jadi solusi global diperlukan.", en: "Disease knows no borders, so global solutions are needed." }
    },
    {
        topic: topics.global,
        type: 'mcq',
        question: { ms: "Apakah kesan jika Malaysia memboikot kerjasama antarabangsa?", en: "What is the effect if Malaysia boycotts international cooperation?" },
        options: [
            { ms: "Ketinggalan dalam teknologi dan ekonomi", en: "Left behind in technology and economy" },
            { ms: "Menjadi negara paling maju", en: "Becomes the most developed country" },
            { ms: "Rakyat hidup lebih mewah", en: "Citizens live more luxuriously" },
            { ms: "Tiada kesan apa-apa", en: "No effect whatsoever" }
        ],
        answer: "Ketinggalan dalam teknologi dan ekonomi",
        explanation: { ms: "Negara memerlukan rakan dagang dan perkongsian ilmu untuk maju.", en: "A country needs trading partners and knowledge sharing to progress." }
    },
    {
        topic: topics.global,
        type: 'fill-in-blank',
        question: { ms: "Pencemaran alam sekitar global seperti pemanasan global memerlukan tindakan ________ semua negara.", en: "Global environmental pollution like global warming requires ________ action from all countries." },
        answer: "kolektif", // or 'kerjasama'
        explanation: { ms: "Satu negara sahaja tidak mampu menyelesaikan isu iklim global.", en: "One country alone cannot solve global climate issues." }
    },
    {
        topic: topics.global,
        type: 'true-false',
        question: { ms: "Menghormati kedaulatan negara lain adalah asas hubungan antarabangsa.", en: "Respecting other countries' sovereignty is the basis of international relations." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Benar",
        explanation: { ms: "Tanpa hormat, konflik dan peperangan mudah berlaku.", en: "Without respect, conflict and war easily occur." }
    },

    // --- MORE INTEGRITY / ORGANIZATION / CITIZEN ---
    {
        topic: topics.integrity,
        type: 'mcq',
        question: { ms: "Apakah ciri pekerja yang berintegriti?", en: "What is a characteristic of an employee with integrity?" },
        options: [
            { ms: "Menepati masa dan jujur dalam tugasan", en: "Punctual and honest in tasks" },
            { ms: "Suka mengampu bos", en: "Likes to flatter the boss" },
            { ms: "Sering mengambil cuti sakit palsu", en: "Often takes fake sick leave" },
            { ms: "Membocorkan rahsia syarikat", en: "Leaking company secrets" }
        ],
        answer: "Menepati masa dan jujur dalam tugasan",
        explanation: { ms: "Pekerja berintegriti menjadi aset penting kepada organisasi.", en: "Employees with integrity are important assets to an organization." }
    },
    {
        topic: topics.citizen,
        type: 'mcq',
        question: { ms: "Semangat patriotisme boleh ditunjukkan melalui...", en: "Patriotism can be shown through..." },
        options: [
            { ms: "Membeli barangan buatan tempatan", en: "Buying local made products" },
            { ms: "Mengagungkan budaya asing secara melampau", en: "Excessively glorifying foreign culture" },
            { ms: "Memburukkan negara di luar negara", en: "Badmouthing the country overseas" },
            { ms: "Tidak menghormati bendera Jalur Gemilang", en: "Disrespecting the Jalur Gemilang flag" }
        ],
        answer: "Membeli barangan buatan tempatan",
        explanation: { ms: "Sokongan kepada produk tempatan mengukuhkan ekonomi negara.", en: "Support for local products strengthens the national economy." }
    },

    // --- MIXED ADDITIONAL QUESTIONS TO INCREASE COUNT ---
    // Social
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Vandalisme bermaksud...", en: "Vandalism means..." },
        options: [
            { ms: "Merosakkan harta benda awam", en: "Damaging public property" },
            { ms: "Mencuri barang kedai", en: "Stealing shop items" },
            { ms: "Lumba haram", en: "Illegal racing" },
            { ms: "Ponteng sekolah", en: "Skipping school" }
        ],
        answer: "Merosakkan harta benda awam",
        explanation: { ms: "Vandalisme menyusahkan orang ramai yang ingin menggunakan kemudahan tersebut.", en: "Vandalism inconveniences the public wanting to use the facilities." }
    },
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Kesan pengambilan alkohol berlebihan kepada remaja ialah...", en: "The effect of excessive alcohol consumption on teenagers is..." },
        options: [
            { ms: "Hilang pertimbangan akal dan risiko kemalangan", en: "Loss of judgment and accident risk" },
            { ms: "Menjadi lebih fokus belajar", en: "Becoming more focused on studies" },
            { ms: "Meningkatkan kesihatan hati", en: "Improving liver health" },
            { ms: "Mengeratkan hubungan kekeluargaan", en: "Strengthening family ties" }
        ],
        answer: "Hilang pertimbangan akal dan risiko kemalangan",
        explanation: { ms: "Alkohol memabukkan dan membahayakan kesihatan serta keselamatan.", en: "Alcohol intoxicates and endangers health and safety." }
    },
    // Family
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Bagaimanakah cara menghormati orang tua dalam keluarga?", en: "How to respect elders in the family?" },
        options: [
            { ms: "Bertutur dengan sopan dan lembut", en: "Speaking politely and softly" },
            { ms: "Menengking apabila marah", en: "Yelling when angry" },
            { ms: "Tidak mempedulikan nasihat mereka", en: "Ignoring their advice" },
            { ms: "Menyuruh mereka membuat kerja rumah", en: "Ordering them to do housework" }
        ],
        answer: "Bertutur dengan sopan dan lembut",
        explanation: { ms: "Kesopanan adalah asas penghormatan kepada orang yang lebih tua.", en: "Politeness is the basis of respect for elders." }
    },
    // Tech
    {
        topic: topics.tech,
        type: 'mcq',
        question: { ms: "Apakah tindakan wajar jika anda menerima mesej berunsur ugutan?", en: "What is the appropriate action if you receive a threatening message?" },
        options: [
            { ms: "Simpan bukti dan lapor kepada polis", en: "Keep evidence and report to police" },
            { ms: "Balas dengan ugutan juga", en: "Reply with threats too" },
            { ms: "Padam mesej dan diamkan diri", en: "Delete message and stay silent" },
            { ms: "Kongsi di media sosial untuk viral", en: "Share on social media to go viral" }
        ],
        answer: "Simpan bukti dan lapor kepada polis",
        explanation: { ms: "Ugutan adalah jenayah. Bukti penting untuk siasatan.", en: "Threats are crimes. Evidence is crucial for investigation." }
    },
    // Financial
    {
        topic: topics.financial,
        type: 'true-false',
        question: { ms: "Kita digalakkan berhutang untuk membeli telefon pintar terkini.", en: "We are encouraged to go into debt to buy the latest smartphone." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Palsu",
        explanation: { ms: "Berhutang untuk kehendak gaya hidup adalah pengurusan kewangan yang lemah.", en: "Debt for lifestyle wants is poor financial management." }
    },
    // Global
    {
        topic: topics.global,
        type: 'mcq',
        question: { ms: "Tragedi kemanusiaan di negara jiran sepatutnya menimbulkan perasaan...", en: "Humanitarian tragedies in neighboring countries should evoke feelings of..." },
        options: [
            { ms: "Simpati dan ingin membantu", en: "Sympathy and desire to help" },
            { ms: "Gembira melihat kesusahan orang", en: "Happy seeing others' hardship" },
            { ms: "Tidak peduli", en: "Indifferent" },
            { ms: "Bangga diri", en: "Proud" }
        ],
        answer: "Simpati dan ingin membantu",
        explanation: { ms: "Nilai kemanusiaan menuntut kita membantu mereka yang dalam kesusahan.", en: "Humanitarian values require us to help those in distress." }
    },
    
    // -- Filling remaining slots with variations to ensure robust bank --
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Lari dari rumah merupakan tindakan yang...", en: "Running away from home is an action that is..." },
        options: [
            { ms: "Membahayakan diri sendiri", en: "Endangering oneself" },
            { ms: "Menyelesaikan masalah keluarga", en: "Solving family problems" },
            { ms: "Menunjukkan kebebasan mutlak", en: "Showing absolute freedom" },
            { ms: "Digalakkan oleh rakan sebaya yang baik", en: "Encouraged by good peers" }
        ],
        answer: "Membahayakan diri sendiri",
        explanation: { ms: "Ia mendedahkan remaja kepada risiko jenayah dan eksploitasi.", en: "It exposes teenagers to risks of crime and exploitation." }
    },
    {
        topic: topics.integrity,
        type: 'mcq',
        question: { ms: "Integriti bermaksud melakukan perkara yang betul walaupun...", en: "Integrity means doing the right thing even when..." },
        options: [
            { ms: "Tiada siapa yang melihat", en: "No one is watching" },
            { ms: "Kita dibayar untuk menipu", en: "We are paid to cheat" },
            { ms: "Kawan mengajak buat salah", en: "Friends ask to do wrong" },
            { ms: "Ia menyusahkan kita", en: "It inconveniences us" }
        ],
        answer: "Tiada siapa yang melihat",
        explanation: { ms: "Kejujuran sebenar diuji apabila tiada pengawasan.", en: "True honesty is tested when there is no supervision." }
    },
    {
        topic: topics.environment,
        type: 'mcq',
        question: { ms: "Pembakaran terbuka perlu dielakkan kerana...", en: "Open burning should be avoided because..." },
        options: [
            { ms: "Menyebabkan jerebu dan pencemaran udara", en: "Causes haze and air pollution" },
            { ms: "Ia hobi yang mahal", en: "It is an expensive hobby" },
            { ms: "Mengganggu tidur jiran", en: "Disturbs neighbors' sleep" },
            { ms: "Membazirkan mancis", en: "Wastes matches" }
        ],
        answer: "Menyebabkan jerebu dan pencemaran udara",
        explanation: { ms: "Kita bertanggungjawab menjaga kualiti udara untuk kesihatan bersama.", en: "We are responsible for maintaining air quality for public health." }
    },
    {
        topic: topics.citizen,
        type: 'mcq',
        question: { ms: "Menghormati lambang negara seperti Jata Negara menunjukkan nilai...", en: "Respecting national symbols like the Coat of Arms shows the value of..." },
        options: [
            { ms: "Patriotisme", en: "Patriotism" },
            { ms: "Kerajinan", en: "Diligence" },
            { ms: "Kesederhanaan", en: "Moderation" },
            { ms: "Kejujuran", en: "Honesty" }
        ],
        answer: "Patriotisme",
        explanation: { ms: "Cinta akan negara dibuktikan dengan menghormati identitinya.", en: "Love for the country is proven by respecting its identity." }
    },
    {
        topic: topics.tech,
        type: 'true-false',
        question: { ms: "Menonton bahan pornografi adalah satu kesalahan moral dan boleh menjadi ketagihan.", en: "Watching pornographic material is a moral offense and can become addictive." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Benar",
        explanation: { ms: "Ia merosakkan minda dan akhlak serta dilarang oleh semua agama.", en: "It damages the mind and character and is forbidden by all religions." }
    },
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Keluarga yang mengamalkan ajaran agama akan...", en: "Families who practice religious teachings will..." },
        options: [
            { ms: "Hidup harmoni dan saling berkasih sayang", en: "Live harmoniously and love each other" },
            { ms: "Sering bergaduh", en: "Fight often" },
            { ms: "Mementingkan harta dunia semata-mata", en: "Focus solely on worldly wealth" },
            { ms: "Memutuskan hubungan saudara", en: "Sever ties with relatives" }
        ],
        answer: "Hidup harmoni dan saling berkasih sayang",
        explanation: { ms: "Agama mendidik manusia menjadi sabar, pengasih, dan bertanggungjawab.", en: "Religion educates humans to be patient, loving, and responsible." }
    },
    {
        topic: topics.financial,
        type: 'mcq',
        question: { ms: "Skim cepat kaya biasanya menjanjikan...", en: "Get-rich-quick schemes usually promise..." },
        options: [
            { ms: "Pulangan lumayan yang tidak masuk akal dalam masa singkat", en: "Unreasonably high returns in a short time" },
            { ms: "Kerja keras dan usaha gigih", en: "Hard work and diligent effort" },
            { ms: "Simpanan di bank yang selamat", en: "Safe bank savings" },
            { ms: "Pelaburan jangka panjang yang stabil", en: "Stable long-term investment" }
        ],
        answer: "Pulangan lumayan yang tidak masuk akal dalam masa singkat",
        explanation: { ms: "Jika tawaran terlalu bagus untuk menjadi kenyataan, ia mungkin penipuan.", en: "If an offer is too good to be true, it is likely a scam." }
    },
    {
        topic: topics.global,
        type: 'mcq',
        question: { ms: "Pemerdagangan manusia melanggar hak asasi untuk...", en: "Human trafficking violates the basic right to..." },
        options: [
            { ms: "Kebebasan dan keselamatan diri", en: "Freedom and personal safety" },
            { ms: "Mendapat gaji tinggi", en: "Get high salary" },
            { ms: "Membeli belah", en: "Shopping" },
            { ms: "Bermain permainan video", en: "Playing video games" }
        ],
        answer: "Kebebasan dan keselamatan diri",
        explanation: { ms: "Setiap manusia dilahirkan bebas dan tidak boleh diperlakukan seperti barang dagangan.", en: "Every human is born free and cannot be treated like a commodity." }
    },
    {
        topic: topics.integrity,
        type: 'true-false',
        question: { ms: "Mengambil rasuah 'sedikit' tidak mengapa asalkan kerja jalan.", en: "Taking a 'small' bribe is okay as long as the work gets done." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Palsu",
        explanation: { ms: "Rasuah tetap salah tidak kira jumlahnya, ia merosakkan integriti.", en: "Bribery is wrong regardless of the amount, it ruins integrity." }
    },
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Peranan kaunselor di sekolah adalah untuk...", en: "The role of counselors in school is to..." },
        options: [
            { ms: "Membantu murid mengatasi masalah peribadi dan akademik", en: "Help students overcome personal and academic problems" },
            { ms: "Menghukum pelajar yang nakal", en: "Punish naughty students" },
            { ms: "Mengajar subjek Matematik sahaja", en: "Teach Math subject only" },
            { ms: "Menjaga kantin sekolah", en: "Look after the school canteen" }
        ],
        answer: "Membantu murid mengatasi masalah peribadi dan akademik",
        explanation: { ms: "Kaunseling menyediakan sokongan emosi dan bimbingan hala tuju.", en: "Counseling provides emotional support and directional guidance." }
    },
    {
        topic: topics.citizen,
        type: 'fill-in-blank',
        question: { ms: "Rukun Negara ketiga ialah Keluhuran ________.", en: "The third Rukun Negara is the Supremacy of ________." },
        answer: "perlembagaan",
        explanation: { ms: "Perlembagaan adalah undang-undang tertinggi negara yang mesti dipatuhi.", en: "The Constitution is the supreme law of the land that must be obeyed." }
    },
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Anak yang baik akan sentiasa ________ nasihat ibu bapa.", en: "A good child will always ________ parents' advice." },
        options: [
            { ms: "Mendengar dan mematuhi", en: "Listen to and obey" },
            { ms: "Mengabaikan", en: "Ignore" },
            { ms: "Mempertikaikan", en: "Dispute" },
            { ms: "Melupakan", en: "Forget" }
        ],
        answer: "Mendengar dan mematuhi",
        explanation: { ms: "Ketaatan kepada ibu bapa adalah tuntutan agama dan moral.", en: "Obedience to parents is a religious and moral requirement." }
    },
    {
        topic: topics.tech,
        type: 'mcq',
        question: { ms: "Maklumat peribadi yang TIDAK patut dikongsi di media sosial termasuk...", en: "Personal information that should NOT be shared on social media includes..." },
        options: [
            { ms: "Alamat rumah dan nombor telefon", en: "Home address and phone number" },
            { ms: "Gambar pemandangan", en: "Scenery photos" },
            { ms: "Hobi dan minat", en: "Hobbies and interests" },
            { ms: "Kata-kata motivasi", en: "Motivational quotes" }
        ],
        answer: "Alamat rumah dan nombor telefon",
        explanation: { ms: "Dedahkan maklumat ini boleh mengundang jenayah seperti rompakan atau gangguan.", en: "Revealing this info can invite crimes like robbery or harassment." }
    },
    {
        topic: topics.financial,
        type: 'mcq',
        question: { ms: "Apakah maksud 'keperluan' dalam bajet?", en: "What does 'need' mean in a budget?" },
        options: [
            { ms: "Barang yang mesti ada untuk terus hidup (makanan, tempat tinggal)", en: "Items essential for survival (food, shelter)" },
            { ms: "Barang untuk bermewah", en: "Items for luxury" },
            { ms: "Barang yang jiran ada", en: "Items that neighbors have" },
            { ms: "Barang viral", en: "Viral items" }
        ],
        answer: "Barang yang mesti ada untuk terus hidup (makanan, tempat tinggal)",
        explanation: { ms: "Keperluan mesti didahulukan berbanding kehendak.", en: "Needs must be prioritized over wants." }
    },
    {
        topic: topics.global,
        type: 'mcq',
        question: { ms: "Hubungan diplomatik bermaksud...", en: "Diplomatic relations mean..." },
        options: [
            { ms: "Hubungan rasmi antara dua negara", en: "Official relations between two countries" },
            { ms: "Hubungan suami isteri", en: "Husband and wife relations" },
            { ms: "Hubungan kawan sekolah", en: "School friend relations" },
            { ms: "Hubungan peniaga dan pelanggan", en: "Merchant and customer relations" }
        ],
        answer: "Hubungan rasmi antara dua negara",
        explanation: { ms: "Ia membolehkan kerjasama dalam pelbagai bidang.", en: "It enables cooperation in various fields." }
    },
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Rempit atau lumba haram membahayakan...", en: "Rempit or illegal racing endangers..." },
        options: [
            { ms: "Nyawa diri sendiri dan pengguna jalan raya lain", en: "Own life and other road users" },
            { ms: "Tiada siapa", en: "No one" },
            { ms: "Hanya polis", en: "Only police" },
            { ms: "Hanya penonton", en: "Only spectators" }
        ],
        answer: "Nyawa diri sendiri dan pengguna jalan raya lain",
        explanation: { ms: "Jalan raya adalah untuk kegunaan awam, bukan litar lumba.", en: "Roads are for public use, not race tracks." }
    },
    {
        topic: topics.integrity,
        type: 'fill-in-blank',
        question: { ms: "Seseorang yang jujur tidak akan ________ dalam peperiksaan.", en: "An honest person will not ________ in exams." },
        answer: "meniru",
        explanation: { ms: "Meniru adalah perbuatan menipu diri sendiri dan tidak berintegriti.", en: "Cheating is deceiving oneself and lacks integrity." }
    },
    {
        topic: topics.environment,
        type: 'mcq',
        question: { ms: "Penebangan hutan tanpa kawalan menyebabkan...", en: "Uncontrolled deforestation causes..." },
        options: [
            { ms: "Tanah runtuh dan kemusnahan habitat", en: "Landslides and habitat destruction" },
            { ms: "Udara semakin segar", en: "Air becomes fresher" },
            { ms: "Haiwan semakin membiak", en: "Animals breed more" },
            { ms: "Sungai menjadi bersih", en: "Rivers become clean" }
        ],
        answer: "Tanah runtuh dan kemusnahan habitat",
        explanation: { ms: "Alam sekitar perlu dipelihara untuk keseimbangan ekosistem.", en: "Environment needs to be preserved for ecosystem balance." }
    },
    {
        topic: topics.family,
        type: 'mcq',
        question: { ms: "Apakah kesan jika ibu bapa terlalu sibuk bekerja dan mengabaikan anak?", en: "What is the effect if parents are too busy working and neglect children?" },
        options: [
            { ms: "Hubungan menjadi renggang dan anak rasa tersisih", en: "Relationships become distant and children feel left out" },
            { ms: "Keluarga menjadi lebih bahagia", en: "Family becomes happier" },
            { ms: "Anak menjadi lebih berdisiplin", en: "Children become more disciplined" },
            { ms: "Anak akan cepat kaya", en: "Children will get rich fast" }
        ],
        answer: "Hubungan menjadi renggang dan anak rasa tersisih",
        explanation: { ms: "Masa berkualiti bersama keluarga tidak boleh diganti dengan wang.", en: "Quality family time cannot be replaced by money." }
    },
    {
        topic: topics.citizen,
        type: 'true-false',
        question: { ms: "Membayar cukai adalah tanggungjawab warganegara untuk pembangunan negara.", en: "Paying taxes is a citizen's responsibility for national development." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Benar",
        explanation: { ms: "Hasil cukai digunakan untuk membina sekolah, hospital dan jalan raya.", en: "Tax revenue is used to build schools, hospitals, and roads." }
    },
    {
        topic: topics.tech,
        type: 'mcq',
        question: { ms: "Etika penggunaan emel rasmi termasuklah...", en: "Ethics of using official email include..." },
        options: [
            { ms: "Menggunakan bahasa yang sopan dan format yang betul", en: "Using polite language and correct format" },
            { ms: "Menggunakan bahasa pasar dan emoji berlebihan", en: "Using slang and excessive emojis" },
            { ms: "Menghantar spam kepada semua orang", en: "Sending spam to everyone" },
            { ms: "Memaki hamun penerima", en: "Cursing the recipient" }
        ],
        answer: "Menggunakan bahasa yang sopan dan format yang betul",
        explanation: { ms: "Profesionalisme dalam komunikasi digital mencerminkan keperibadian.", en: "Professionalism in digital communication reflects personality." }
    },
    {
        topic: topics.global,
        type: 'mcq',
        question: { ms: "Boikot ekonomi terhadap sesebuah negara bertujuan untuk...", en: "Economic boycott against a country aims to..." },
        options: [
            { ms: "Mendesak negara tersebut mengubah dasar yang salah", en: "Pressure the country to change wrong policies" },
            { ms: "Membantu ekonomi mereka", en: "Help their economy" },
            { ms: "Menggalakkan pelancongan", en: "Encourage tourism" },
            { ms: "Menunjukkan persahabatan", en: "Show friendship" }
        ],
        answer: "Mendesak negara tersebut mengubah dasar yang salah",
        explanation: { ms: "Ia adalah satu bentuk protes aman antarabangsa.", en: "It is a form of international peaceful protest." }
    },
    {
        topic: topics.social,
        type: 'mcq',
        question: { ms: "Sikap individualistik (mementingkan diri) dalam masyarakat menyebabkan...", en: "Individualistic attitude (selfishness) in society causes..." },
        options: [
            { ms: "Semangat kejiranan luntur", en: "Neighborhood spirit fades" },
            { ms: "Masyarakat menjadi lebih kuat", en: "Society becomes stronger" },
            { ms: "Jenayah berkurang", en: "Crime decreases" },
            { ms: "Semua orang gembira", en: "Everyone is happy" }
        ],
        answer: "Semangat kejiranan luntur",
        explanation: { ms: "Hidup bermasyarakat memerlukan sikap tolong-menolong.", en: "Community living requires a helping attitude." }
    },
    {
        topic: topics.financial,
        type: 'mcq',
        question: { ms: "Salah satu cara menambah pendapatan secara beretika ialah...", en: "One way to increase income ethically is..." },
        options: [
            { ms: "Melakukan kerja sambilan atau berniaga kecil-kecilan", en: "Doing part-time work or small business" },
            { ms: "Mencuri duit syarikat", en: "Stealing company money" },
            { ms: "Menipu pelanggan", en: "Cheating customers" },
            { ms: "Meminta sedekah walaupun sihat", en: "Begging even when healthy" }
        ],
        answer: "Melakukan kerja sambilan atau berniaga kecil-kecilan",
        explanation: { ms: "Usaha yang gigih dan halal akan membuahkan hasil.", en: "Diligent and halal effort will yield results." }
    },
    {
        topic: topics.integrity,
        type: 'mcq',
        question: { ms: "Amanah bermaksud...", en: "Trustworthiness means..." },
        options: [
            { ms: "Menjaga rahsia dan menunaikan janji", en: "Keeping secrets and fulfilling promises" },
            { ms: "Menceritakan rahsia orang lain", en: "Telling others' secrets" },
            { ms: "Mungkir janji bila perlu", en: "Breaking promises when needed" },
            { ms: "Mengambil barang orang tanpa izin", en: "Taking people's things without permission" }
        ],
        answer: "Menjaga rahsia dan menunaikan janji",
        explanation: { ms: "Orang yang amanah dipercayai oleh masyarakat.", en: "A trustworthy person is trusted by society." }
    },
    {
        topic: topics.family,
        type: 'true-false',
        question: { ms: "Ibu bapa tidak perlu menunjukkan teladan yang baik kerana anak akan belajar sendiri.", en: "Parents don't need to show good examples because children will learn by themselves." },
        options: [{ ms: "Benar", en: "True" }, { ms: "Palsu", en: "False" }],
        answer: "Palsu",
        explanation: { ms: "Kepimpinan melalui teladan adalah cara didikan paling berkesan.", en: "Leadership by example is the most effective upbringing method." }
    },
    {
        topic: topics.tech,
        type: 'mcq',
        question: { ms: "Ketagihan media sosial boleh menyebabkan...", en: "Social media addiction can cause..." },
        options: [
            { ms: "Kurang produktiviti dan gangguan tidur", en: "Less productivity and sleep disturbance" },
            { ms: "Badan menjadi sihat", en: "Body becomes healthy" },
            { ms: "Kerja sekolah siap cepat", en: "Homework finishes fast" },
            { ms: "Hubungan keluarga semakin erat", en: "Family ties become tighter" }
        ],
        answer: "Kurang produktiviti dan gangguan tidur",
        explanation: { ms: "Penggunaan seimbang penting untuk kesihatan mental dan fizikal.", en: "Balanced usage is important for mental and physical health." }
    },
    {
        topic: topics.global,
        type: 'mcq',
        question: { ms: "Globalisasi membolehkan...", en: "Globalization allows..." },
        options: [
            { ms: "Dunia tanpa sempadan dan pertukaran maklumat pantas", en: "Borderless world and fast information exchange" },
            { ms: "Negara menutup pintu kepada orang luar", en: "Countries closing doors to outsiders" },
            { ms: "Hanya satu bahasa digunakan di dunia", en: "Only one language used in the world" },
            { ms: "Semua orang menjadi sama kaya", en: "Everyone becomes equally rich" }
        ],
        answer: "Dunia tanpa sempadan dan pertukaran maklumat pantas",
        explanation: { ms: "Kita perlu bersedia menghadapi cabaran dan peluang dunia global.", en: "We need to be ready to face global challenges and opportunities." }
    }
];

// Combine manual questions and new focus questions
export const allQuestions: Question[] = [
    ...existingQuestions,
    ...newFocusQuestions
];