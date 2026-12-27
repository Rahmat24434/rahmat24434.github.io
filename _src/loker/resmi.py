"""Situs rekrutmen resmi. Tiap alamat sudah dibuka atau dipastikan pada 27 Desember 2026.
(kunci, nama, pola penyebutan di iklan atau '', [domain resmi], alamat yang dibuka, keterangan)"""
KELOMPOK = [
    ('pemerintah', 'Pemerintah', 'Pendaftarannya selalu gratis dan hanya lewat alamat berakhiran go.id.', [
        ('karirhub', 'Karirhub Kemnaker', 'karirhub', ['kemnaker.go.id'], 'karirhub.kemnaker.go.id', 'Lowongan umum dari perusahaan dan portal kerja yang diperiksa Kemnaker. Melihat tanpa akun, melamar dengan akun SIAPkerja.'),
        ('sscasn', 'CPNS dan PPPK', 'cpns|pppk|sscasn', ['go.id'], 'sscasn.bkn.go.id', 'Satu-satunya tempat mendaftar CASN. Latihan soalnya ada di <a href="/siapcpns/">SiapCPNS</a>.'),
        ('dikdin', 'Sekolah kedinasan', 'sekolah kedinasan|ipdn|stis|stan', ['go.id', 'ac.id'], 'dikdin.bkn.go.id', 'IPDN, STAN, STIS, Poltekip, dan lainnya. Situsnya hanya aktif saat pendaftaran dibuka.'),
        ('magang', 'Magang nasional', 'magang ?hub|magang nasional', ['kemnaker.go.id'], 'maganghub.kemnaker.go.id', 'Program pemagangan untuk lulusan perguruan tinggi. Gelombangnya diumumkan di situsnya.'),
        ('jobfair', 'Job fair Kemnaker', '', ['kemnaker.go.id'], 'jobfair.kemnaker.go.id', 'Jadwal bursa kerja di berbagai daerah.'),
    ]),
    ('tni-polri', 'TNI dan Polri', 'Tidak ada biaya dan tidak ada jalur titipan. Laporkan siapa pun yang menawarkannya.', [
        ('polri', 'Polri', 'polri|akpol|bintara polri', ['polri.go.id'], 'penerimaan.polri.go.id', 'Akpol, Bintara, dan Tamtama. Pendaftaran 2026 berlangsung 9 sampai 30 Maret.'),
        ('tni', 'TNI', 'tni', ['mil.id'], 'rekrutmen-tni.mil.id', 'Taruna Akademi TNI, perwira karier, dan penerbang.'),
    ]),
    ('bumn', 'BUMN dan Bank Indonesia', 'Tiap perusahaan membuka lowongan pada waktu yang berbeda.', [
        ('pertamina', 'Pertamina', 'pertamina', ['pertamina.com'], 'recruitment.pertamina.com', ''),
        ('pln', 'PLN', 'pln|perusahaan listrik negara', ['pln.co.id', 'plnipservices.co.id'], 'rekrutmen.pln.co.id', ''),
        ('kai', 'Kereta Api Indonesia', 'kai|kereta api indonesia', ['kai.id', 'kaiwisata.id', 'reska.id'], 'www.kai.id', 'Rekrutmen diumumkan di situs utamanya. Situs pendaftarannya hanya menyala saat ada rekrutmen.'),
        ('telkom', 'Telkom Indonesia', 'telkom|telkom indonesia', ['telkom.co.id'], 'recruitment.telkom.co.id', ''),
        ('bi', 'Bank Indonesia', 'bank indonesia', ['bi.go.id', 'rekrutmenpcpmbi.id'], 'www.bi.go.id/id/karier', 'Termasuk calon pegawai muda (PCPM).'),
        ('bri', 'BRI', 'bri|bank rakyat indonesia', ['bri.co.id'], 'e-recruitment.bri.co.id', ''),
        ('mandiri', 'Bank Mandiri', 'bank mandiri', ['bankmandiri.co.id'], 'www.bankmandiri.co.id/mandiri-career', ''),
        ('bni', 'BNI', 'bni|bank negara indonesia', ['bni.co.id'], 'recruitment.bni.co.id', 'Bank BNI memakai bni.co.id. Situs bni.com milik organisasi lain.'),
    ]),
    ('swasta', 'Perusahaan swasta besar', 'Nama mereka yang paling sering dicatut di lowongan palsu.', [
        ('bca', 'BCA', 'bca|bank central asia', ['bca.co.id'], 'karir.bca.co.id', ''),
        ('astra', 'Astra', 'astra international', ['astra.co.id'], 'career.astra.co.id', 'Anak usahanya punya situs karier sendiri.'),
        ('pama', 'Pamapersada Nusantara', 'pama ?persada', ['pamapersada.com'], 'career.pamapersada.com', 'Kontraktor tambang.'),
        ('telkomsel', 'Telkomsel', 'telkomsel', ['telkomsel.com', 'telkomsel.co.id'], 'career.telkomsel.com', ''),
        ('indofood', 'Indofood', 'indofood', ['indofood.com', 'indofood.co.id'], 'career.indofood.com', ''),
        ('wings', 'Wings Group', 'wings (group|food|surya)', ['wingscareer.com', 'wingscorp.com', 'wingssurya.com'], 'www.wingscareer.com', ''),
        ('mayora', 'Mayora Indah', 'mayora', ['mayoraindah.co.id', 'mayora.com'], 'www.mayoraindah.co.id', 'Buka menu Karir.'),
        ('alfamart', 'Alfamart', 'alfamart|sumber alfaria', ['alfamart.co.id', 'alfamartku.com'], 'alfakarir.alfamart.co.id', ''),
        ('indomaret', 'Indomaret', 'indomaret|indomarco', ['indomaretgroup.com', 'indomaret.co.id'], 'career.indomaretgroup.com', ''),
    ]),
]
