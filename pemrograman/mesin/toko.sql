CREATE TABLE pelanggan (
  id_pelanggan INTEGER PRIMARY KEY,
  nama TEXT NOT NULL,
  kota TEXT
);
CREATE TABLE produk (
  id_produk INTEGER PRIMARY KEY,
  nama TEXT NOT NULL,
  kategori TEXT,
  harga INTEGER,
  stok INTEGER
);
CREATE TABLE pesanan (
  id_pesanan INTEGER PRIMARY KEY,
  id_pelanggan INTEGER REFERENCES pelanggan(id_pelanggan),
  tanggal TEXT
);
CREATE TABLE detail (
  id_pesanan INTEGER REFERENCES pesanan(id_pesanan),
  id_produk INTEGER REFERENCES produk(id_produk),
  jumlah INTEGER,
  PRIMARY KEY (id_pesanan, id_produk)
);
INSERT INTO pelanggan VALUES
(1, 'Bu Siti', 'Tanjung'),
(2, 'Pak Amir', 'Murung Pudak'),
(3, 'Warung Berkah', 'Tanjung'),
(4, 'Dina', 'Haruai'),
(5, 'Kantin SMA', 'Murung Pudak'),
(6, 'Pak Yusuf', 'Kelua');INSERT INTO produk VALUES
(1, 'Beras 5 kg', 'Sembako', 78000, 40),
(2, 'Minyak goreng 1 L', 'Sembako', 19500, 25),
(3, 'Gula 1 kg', 'Sembako', 18000, 8),
(4, 'Teh celup', 'Minuman', 9500, 32),
(5, 'Kopi bubuk', 'Minuman', 14000, 0),
(6, 'Air mineral dus', 'Minuman', 22000, 15),
(7, 'Sabun mandi', 'Kebersihan', 4500, 60),
(8, 'Deterjen', 'Kebersihan', 21000, 5),
(9, 'Sikat gigi', 'Kebersihan', 7000, 18),
(10, 'Payung', 'Lainnya', 45000, 3);INSERT INTO pesanan VALUES
(1, 1, '2026-10-05'),
(2, 2, '2026-10-12'),
(3, 1, '2026-10-20'),
(4, 3, '2026-11-02'),
(5, 5, '2026-11-02'),
(6, 2, '2026-11-09'),
(7, 6, '2026-11-15'),
(8, 1, '2026-11-28'),
(9, 3, '2026-12-01'),
(10, 5, '2026-12-04'),
(11, 2, '2026-12-04'),
(12, 6, '2026-12-10');INSERT INTO detail VALUES
(1, 1, 1),
(1, 3, 1),
(2, 4, 2),
(2, 8, 3),
(3, 7, 3),
(3, 4, 1),
(4, 1, 1),
(5, 4, 2),
(5, 5, 1),
(6, 7, 3),
(6, 1, 3),
(7, 1, 1),
(7, 6, 1),
(8, 4, 2),
(9, 7, 3),
(10, 1, 1),
(10, 3, 3),
(11, 4, 2),
(11, 8, 1),
(12, 7, 3);