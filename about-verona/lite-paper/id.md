# Verona Litepaper

Terakhir diperbarui: 6 November 2026.

## Menjadikan AI cerdas

Lapisan kecerdasan untuk AI. Fakta-fakta terverifikasi mengenai dunia nyata, yang dimiliki oleh pengguna, dan dapat digunakan kembali oleh agen mana pun.

Juni 2026

---

## Abstrak

Verona adalah lapisan kecerdasan untuk AI. Verona membuat data yang telah diverifikasi pengguna menjadi portabel, privat, dan dapat diprogram, sehingga agen mana pun dapat melakukan transaksi berdasarkan informasi yang benar-benar dimiliki pengguna.

Saat ini, sebuah agen dapat berkomunikasi tetapi tidak dapat bertindak, karena satu-satunya hal yang dibutuhkannya—yakni fakta terverifikasi yang diizinkan untuk digunakan—tidak ada dalam bentuk yang dapat dijangkau oleh agen tersebut. Verona mewujudkan keberadaan fakta tersebut. Sebuah fakta diverifikasi sekali di sumbernya, dimiliki oleh pengguna, dan agen mana pun yang diberi wewenang oleh pengguna dapat menggunakannya kembali tanpa data dasarnya pernah terungkap. Jaringan ini menggabungkan verifikasi di sumber, eksekusi tepercaya, penyelesaian data privat, verifikasi formal, dan pembayaran yang dapat diprogram dalam stablecoin. Verifikasi sekali, gunakan kembali di mana saja, tanpa mengungkap apa pun.

## 1 Pendahuluan

### 1.1 Kesenjangan

AI bisa menulis, merencanakan, dan melakukan percakapan. Namun, AI tidak bisa bertindak berdasarkan fakta yang sebenarnya tentang Anda. Mintalah agen tersebut untuk memperbarui resep obat, mengajukan permohonan sewa apartemen, atau melakukan refinancing pinjaman, dan prosesnya akan terhenti pada langkah pertama yang memerlukan fakta terverifikasi mengenai penghasilan, identitas, atau kelayakan Anda. Model tersebut memang lancar, namun tugas tersebut gagal, karena kelancaran tidak sama dengan mengetahui kebenaran suatu hal. Kecerdasan adalah kemampuan untuk bertindak berdasarkan kebenaran, dan agen yang tidak dapat melakukannya belum bisa disebut cerdas.

### 1.2 Tidak ada data yang terverifikasi yang dapat dijadikan dasar untuk mengambil tindakan

Verifikasi berlangsung secara terus-menerus: pemeriksaan identitas, pengecekan riwayat kredit, dan penilaian pendapatan. Setiap data tersebut dibuang begitu saja begitu digunakan, dan layanan berikutnya memulai proses dari awal lagi. Orang yang menjadi subjek data tersebut tidak memiliki hak kepemilikan atas data tersebut. Seorang agen yang mencari informasi yang diizinkan untuk digunakan tidak menemukan apa pun, karena seluruh sistem tersebut dirancang untuk manusia yang bisa diminta mengunggah satu dokumen lagi. Agen tidak mengunggah dokumen. Inilah celah yang diatasi oleh Verona.

### 1.3 Proses membuka kunci

Verona memverifikasi sebuah fakta sekali saja, menyerahkan kepemilikannya kepada pengguna, dan memungkinkan agen mana pun yang diberi wewenang oleh pengguna untuk menggunakannya kembali. Data dasarnya tetap berada di tempat semula dan tidak ditampilkan kepada siapa pun. Satu fakta yang terverifikasi saja sudah berguna; jaringan fakta-fakta tersebut—yang dimiliki oleh orang-orang yang digambarkannya dan dapat diakses oleh setiap agen—merupakan lapisan baru di internet. Verona dibangun berdasarkan empat gagasan:

- Fakta terverifikasi sebagai elemen dasar - Verifikasi menjadi aset tahan lama yang dimiliki pengguna, bukan sekadar pemeriksaan satu kali.

- Penyelesaian data pribadi - Fakta-fakta terverifikasi dan tindakan yang dilakukan terhadapnya diselesaikan dalam satu rantai dengan status hibrida antara publik dan pribadi. Privasi melindungi data, bukan uang: saldo dan transfer VERONA selalu bersifat publik.

- Verifikasi formal - Rantai ini diperiksa berdasarkan spesifikasi yang diverifikasi oleh mesin, sehingga agen dapat mengandalkannya.

- Pembayaran yang dapat diprogram - Agen menyelesaikan nilai dalam stablecoin secara otomatis sebagai bagian dari suatu tindakan.

## 2 Arsitektur Inti

Verona adalah satu jaringan. Jaringan ini disuplai oleh sumber-sumber dari dunia nyata, didukung oleh lima kemampuan, dan pengguna, agen, perusahaan, serta aplikasi yang dibangun di atasnya semuanya memanfaatkan kumpulan fakta terverifikasi yang sama.

[](../../.gitbook/assets/litepaper-image3.png)

### 2.1 Verifikasi pada Sumbernya

Verona tidak pernah meminta Anda untuk menyerahkan data Anda. Sistem ini menghasilkan bukti dari sistem yang sudah menyimpan fakta tersebut, dan data mentahnya tidak pernah dipindahkan. Setiap bukti dipadankan dengan sumber fakta tersebut: zkTLS untuk sesi web, zkEmail untuk email, zkPassport untuk paspor, attestasi aplikasi atau enclave untuk aplikasi, attestasi foto sebagai bukti keberadaan orang yang nyata dan hadir, serta zkDCap, yaitu bukti zero-knowledge on-chain untuk attestasi perangkat keras. Siapa pun yang menggunakan bukti tersebut dapat memverifikasinya secara independen. Bukti dan pengesahan dapat dilacak kembali ke sumbernya, semua kode sumber smart contract dan Verona bersifat terbuka dan dapat diverifikasi, serta tidak ada bagian dari tumpukan tersebut yang memerlukan kepercayaan yang tidak dapat diverifikasi terhadap Verona. Penerima dapat mengaudit asal-usul data serta validitas pengungkapan selektif apa pun. Verifikasi di sumber saat ini sudah berjalan secara langsung terhadap penyedia penggajian yang sebenarnya, dan menghasilkan bukti pendapatan serta pekerjaan dalam hitungan detik. Tidak ada dokumen yang disimpan.

[](../../.gitbook/assets/litepaper-image5.png)

### 2.2 Fakta yang Anda Miliki dan Gunakan Kembali

Fakta terverifikasi dienkripsi untuk pengguna dan disimpan pada jaringan. Ketika pengguna memberi wewenang kepada penerima (agen, layanan, atau enklave lain), jaringan mengenkripsi ulang fakta tersebut untuk penerima tersebut dan lingkungan eksekusi tepercaya mengubahnya menjadi tepat jawaban yang dibutuhkan penerima. Penerima memperoleh jawaban dan bukti, bukan data. Tidak ada yang diungkapkan selama pengiriman, pengguna tidak pernah harus memegang kunci, dan satu verifikasi berlaku untuk setiap penerima yang diberi wewenang oleh pengguna. Pekerjaan yang dilakukan satu kali tidak pernah diulang.

Data yang disimpan hanya dapat diubah menjadi jawaban yang dibutuhkan penerima, sehingga tidak ada ruang bagi klaim yang salah atau dibuat-buat. Pengelolaan kunci berjalan di dalam enklave perangkat keras pada bangunan yang dapat diverifikasi dan dapat direproduksi. Penanganan kunci merupakan bagian yang paling sulit dan paling berisiko dari setiap perkakas rantai blok, dan di sini bagian tersebut menghilang sepenuhnya dari pandangan pengguna.

[](../../.gitbook/assets/litepaper-image1.png)

### 2.3 Penyelesaian Data Pribadi

Fakta terverifikasi dan tindakan yang diambil berdasarkan fakta tersebut diselesaikan pada satu rantai dengan keadaan publik dan keadaan pribadi yang hibrida. Keadaan pribadi menyimpan data, bukan uang.

Hal yang seharusnya bersifat publik adalah publik. Hal yang harus tetap rahasia (ketentuan dari sebuah perjanjian, isi dari sebuah fakta terverifikasi) tetap rahasia pada rantai yang sama. Karena kunci disimpan dalam enklave perangkat keras dan tumpukan asal-usul bersifat terbuka, data pribadi dapat menghasilkan keluaran publik yang dapat dipercaya dan ditindaklanjuti oleh pihak lain. Tidak ada sistem kedua yang ditambahkan untuk privasi. Ini adalah satu rantai.

Privasi pada Verona hanya berlaku untuk data. Privasi tidak digunakan untuk penyelesaian moneter dan tidak berlaku untuk token VERONA: setiap saldo dan transfer VERONA dicatat dalam keadaan publik dan dapat dilihat serta diverifikasi oleh siapa pun melalui penjelajah blok publik, seperti pada rantai blok publik lainnya.

### 2.4 Verifikasi Formal

Verona dibangun untuk diverifikasi, bukan hanya diaudit. Setiap kontrak diperiksa terhadap spesifikasi yang diperiksa oleh mesin, dan spesifikasi tersebut dihasilkan melalui proses yang bersifat adversarial.

[](../../.gitbook/assets/litepaper-image6.png)

Beberapa model terdepan menyusun rancangannya, sementara model lain menyerang rancangan tersebut, dan sebuah spesifikasi diterima apabila berhasil bertahan dari pengawasan tersebut. Model yang sekadar saling menyetujui dapat memiliki kesalahan yang sama, dan justru itulah yang hendak ditangkap oleh langkah adversarial. Inilah model kepercayaan yang menjadi dasar pembangunan rantai ini, dan inilah yang memungkinkan agen memperlakukan perilaku rantai sebagai sesuatu yang dapat diandalkan, bukan sesuatu yang hanya diharapkan.

### 2.5 Pembayaran Terprogram

Rel pembayaran asli memungkinkan agen membayar apa yang dilakukannya pada saat melakukannya, dalam denominasi stablecoin, tanpa seseorang harus turun tangan untuk menyetujui setiap transfer. Verifikasi, tindakan, dan penyelesaian terjadi dalam satu alur, bukan tiga sistem yang terpisah.

## 3 Jaringan

Pengguna mengubah fakta dunia nyata dan digital menjadi bukti yang dapat digunakan kembali. Pembangun membangun aplikasi di atas bukti tersebut, perusahaan memverifikasi pengguna dan alur kerja mereka sendiri, dan agen bertindak tanpa harus saling percaya atau menangani data sensitif mentah. Setiap pihak mengambil dari kumpulan fakta terverifikasi yang sama, dan hal itulah yang mengubah sebuah produk menjadi jaringan.

Verona berkembang karena setiap partisipan menambah nilai ke kumpulan fakta terverifikasi yang sama — pengguna menambah pasokan, aplikasi, perusahaan, dan agen menciptakan permintaan, pembangun memperluas tempat fakta dapat digunakan, sistem sumber meningkatkan hal yang dapat dibuktikan, dan pembayaran serta penyelesaian mengubah aktivitas tersebut menjadi ekonomi.

[](../../.gitbook/assets/litepaper-image2.png)

- Pengguna memasok fakta terverifikasi berizin mengenai diri mereka sendiri. Mereka memverifikasi satu kali, memiliki hasilnya, dan memutuskan aplikasi, perusahaan, agen, atau enklave mana yang dapat menggunakannya. Sebagai hadiahnya, mereka memperoleh portabilitas, privasi, dan penggunaan kembali, dan pada akhirnya hak untuk bersuara mengenai cara fakta yang mereka buat dimonetisasi.

- Aplikasi menciptakan permintaan atas fakta tersebut. Aplikasi menggunakan Verona untuk melakukan orientasi pengguna, memeriksa kelayakan, mengurangi penipuan, dan menyelesaikan alur kerja tanpa mengumpulkan atau menyimpan data sensitif mentah. Setiap aplikasi memberikan satu alasan lagi kepada pengguna untuk memverifikasi satu kali dan menggunakannya kembali di tempat lain.

- Pembangun memperluas jaringan. Mereka meluncurkan aplikasi, runtime agen, alur kerja, dan integrasi di atas primitif kebenaran dan melewati infrastruktur verifikasi, persetujuan, dan pembayaran yang seharusnya mereka bangun ulang sendiri.

- Perusahaan berpartisipasi dalam dua cara. Mereka datang pertama-tama untuk memverifikasi pengguna, pelanggan, pekerja, transaksi, kredensial, dan kelayakan mereka sendiri. Seiring fakta terverifikasi terkumpul, mereka bertahan untuk menggunakan dan melakukan komputasi atas data berizin karena verifikasi merupakan kasus penggunaan pertama dan kecerdasan terverifikasi merupakan kasus penggunaan yang lebih besar.

- Agen memanfaatkan fakta terverifikasi, untuk seseorang, untuk perusahaan, atau satu sama lain.

- Sistem sumber dan verifikator memperluas hal yang dapat diketahui jaringan. Penyedia penggajian, sistem identitas, bank, surel, paspor, aplikasi, perangkat, platform perdagangan, dan sistem layanan kesehatan masing-masing menghasilkan bukti yang disesuaikan dengan fakta yang sedang diverifikasi, dan setiap sumber baru membuat fakta pada jaringan menjadi lebih luas dan lebih baik.

- Token dan partisipan jaringan menjalankan lapisan ekonomi di bawahnya, menyediakan penyelesaian, keamanan, dan likuiditas bagi semua yang ada di atasnya. Hadiah staking didanai oleh penerbitan protokol, bukan oleh biaya platform atau biaya verifikasi, dan tidak berubah mengikuti kinerja jaringan.

## 4 Hal yang Didukungnya

Ini merupakan antarmuka ke dalam satu jaringan, bukan produk yang terpisah.

[](../../.gitbook/assets/litepaper-image4.png)

### 4.1 Atribut Verifikasi

Antarmuka pertama adalah atribut verifikasi. Verona dapat memverifikasi atribut apa pun yang dimiliki pengguna pada situs web di balik log masuk — penghasilan dan pekerjaan, pengeluaran, aktivitas, tingkat loyalitas, masa keanggotaan akun, jenis data yang biasanya tersimpan tersilo tanpa cara untuk dibagikan. Pengguna masuk, dan jaringan mengembalikan bukti kriptografis bahwa atribut tersebut memenuhi kondisi yang dinyatakan. Tidak ada dokumen yang diunggah dan tidak ada data mentah yang disimpan. Cara ini lebih cepat, lebih murah, dan lebih andal daripada proses pengunggahan dokumen yang digantikannya, dan telah berjalan saat ini dengan perusahaan yang membayar. Verifikasi penghasilan dan pekerjaan untuk sektor properti merupakan salah satu contohnya. Pendekatan yang sama meluas ke pemberian pinjaman, asuransi, dan perusahaan mana pun yang perlu bertindak berdasarkan atribut terverifikasi, bukan atribut yang dilaporkan sendiri, dengan setiap bukti digunakan kembali di berbagai penerima.

### 4.2 Agen yang Bertindak atas Fakta Terverifikasi

Antarmuka kedua adalah agen, dan agen berpartisipasi dalam lebih dari satu cara.

- Agen pengguna bertindak untuk seseorang, membawa fakta terverifikasi orang tersebut ke dalam sebuah tugas tanpa pengguna harus membuktikan ulang apa pun.

- Agen perusahaan hanya bertindak berdasarkan masukan terverifikasi, sehingga keputusan otomatis bertumpu pada bukti, bukan klaim.

- Antaragen, sistem otonom bertransaksi dengan mempercayai bukti satu sama lain, bukan dengan saling percaya, tanpa manusia di tengah untuk menjamin.

Setiap kasus memerlukan hal yang sama. Fakta terverifikasi yang dapat ditindaklanjuti oleh agen, dan masing-masing menggunakan kembali verifikasi yang telah ada pada jaringan, bukan memulai dari nol.

### 4.3 Konteks Lapisan Terverifikasi untuk Pembangun

[](../../.gitbook/assets/litepaper-image7.png)

Antarmuka ketiga adalah pembangun. Satu baris konfigurasi memberikan kepada runtime agen mana pun yang menggunakan protokol standar akses ke fakta terverifikasi yang telah disetujui pengguna. Pembangun memulai dari primitif kebenaran dan melewati pembangunan ulang verifikasi, kepatuhan, pembayaran, dan penyerapan data dari awal. Verona berada di antara identitas dan perkakas sebagai lapisan yang memasok konteks terverifikasi, dan bukti yang dikembalikannya dapat digunakan kembali pada setiap layanan lain pada jaringan.

## 5 Mengapa Hal Ini Terus Bertumbuh

Produk verifikasi biasa memulai dari awal setiap kali: pengguna membuktikan sesuatu, aplikasi memeriksanya, hasilnya berakhir di dalam alur kerja tersebut, dan tidak ada yang terkumpul.

Verona bekerja secara berbeda. Setiap fakta terverifikasi menjadi primitif yang dapat digunakan kembali yang dikendalikan oleh pengguna, yang memberikan kepada aplikasi dan agen lebih banyak konteks tepercaya untuk ditindaklanjuti. Aplikasi baru memberikan kepada pengguna lebih banyak alasan untuk memverifikasi. Alur kerja perusahaan yang baru menciptakan permintaan atas fakta yang akurat, berizin, dan didukung oleh sumber. Sumber baru memperluas hal yang dapat dibuktikan jaringan.

[](../../.gitbook/assets/litepaper-image8.png)

Pasokan dan permintaan saling memperkuat, dan jaringan menjadi lebih kuat dengan penggunaan. Model yang memverifikasi dan membuang mengatur ulang dengan setiap pemeriksaan dan tidak mengakumulasi apa pun, sehingga keunggulan semakin melebar dari waktu ke waktu.

Keunggulan kompetitifnya adalah jaringan fakta terverifikasi yang terus bertumbuh, dimiliki oleh orang-orang yang digambarkannya dan dapat dijangkau oleh aplikasi, perusahaan, atau agen yang diberi wewenang mana pun. Tidak ada satu bukti, pelanggan, atau aplikasi pun yang dapat disalin untuk mereplikasikannya.

## 6 Ke Mana Arahnya

Verona dimulai dengan memverifikasi fakta untuk aplikasi. Itulah irisan pertama: pemeriksaan penghasilan yang lebih cepat, verifikasi pekerjaan, pemeriksaan kelayakan, bukti kredensial, dan alur kerja lain yang perusahaan perlu bertindak berdasarkan fakta, bukan klaim.

Seiring fakta tersebut terkumpul, Verona menjadi lebih dari sekadar lapisan verifikasi. Verona menjadi lapisan kecerdasan berizin, yang perusahaan dan agen melakukan komputasi atas fakta yang didukung oleh sumber dan disetujui pengguna untuk membuat keputusan yang lebih baik tanpa mengungkapkan data yang mendasarinya. Pemberi pinjaman dapat bernalar atas penghasilan terverifikasi. Penanggung dapat bernalar atas kelayakan atau peristiwa terverifikasi. Lokapasar dapat bernalar atas reputasi atau riwayat transaksi terverifikasi. Dan tim strategi akhirnya dapat memahami perilaku pasar dari fakta berizin, bukan panel yang usang dan data yang disimpulkan.

Kecerdasan pasar lama dibangun di atas proksi: panel, survei, perantara, sinyal yang dikikis, kumpulan data usang, dan perilaku yang disimpulkan. Verona menggantikan proksi tersebut dengan komputasi berizin atas fakta terverifikasi. Pengguna tetap memegang kendali, data mentah tetap bersifat pribadi, dan keluarannya merupakan sesuatu yang dapat dipercaya oleh aplikasi, perusahaan, atau agen.

Inilah arah yang lebih besar dari jaringan: data terverifikasi sebagai infrastruktur ekonomi, dan Verona sebagai tempat aplikasi, perusahaan, dan agen pergi ketika mereka perlu mengetahui bahwa sesuatu itu benar.

## 7 Token

Verona memiliki satu token jaringan, VERONA, dan satu unit penyelesaian stabil, stablecoin asli. Keduanya melakukan pekerjaan yang berbeda.

Verona merupakan token jaringan asli yang menggerakkan lapisan kecerdasan bagi kecerdasan buatan. Token ini membayar eksekusi di balik layar, mengoordinasikan akses dan keamanan pada jaringan. Stablecoin asli merupakan unit yang digunakan pengguna, aplikasi, agen, dan perusahaan untuk membayar, menerima, dan menyelesaikan dalam denominasi yang stabil.

Aplikasi, agen, dan perusahaan dapat berinteraksi melalui rel yang lazim seperti uang fiat atau stablecoin. Di balik pengalaman tersebut, aktivitas jaringan diselesaikan dengan VERONA sebagai gas, dan staking dan bonding VERONA mengamankan jaringan.

## 8 Kesimpulan

Kecerdasan buatan menjadi cerdas ketika dapat bertindak berdasarkan hal yang benar. Hal itu memerlukan fakta terverifikasi yang dimiliki oleh orang-orang yang digambarkannya, dapat digunakan kembali oleh agen mana pun, dan tidak diungkapkan kepada siapa pun. Verona merupakan jaringan tempat fakta-fakta tersebut hidup dan lapisan tempat ekonomi agen dibangun. Verifikasi sekali, gunakan kembali di mana saja, jangan ungkapkan apa pun. Menjadikan kecerdasan buatan cerdas.

## Referensi

D. Boneh and M. Franklin. Identity-Based Encryption from the Weil Pairing. CRYPTO 2001.

DomainKeys Identified Mail (DKIM) Signatures. RFC 6376.

The Transport Layer Security (TLS) Protocol Version 1.3. RFC 8446.

Intel Trust Domain Extensions (Intel TDX). Intel Corporation.

---

Dokumen ini hanya untuk informasi umum. Dokumen ini bukan nasihat investasi, dan bukan merupakan penawaran untuk menjual atau ajakan untuk membeli token atau instrumen lainnya. Dokumen ini tidak boleh diandalkan untuk keputusan hukum, pajak, atau akuntansi. Verona sedang dalam pengembangan aktif, dan fitur apa pun yang dijelaskan di sini dapat berubah. Pernyataan tentang masa depan dapat berubah tanpa pemberitahuan. Stablecoin merupakan dolar digital yang teregulasi dan didukung penuh oleh cadangan; imbal hasil apa pun yang dihasilkan dari cadangan bersifat diskresioner dan bergantung pada kinerja cadangan.
