// Memasang permainan di HP: langsung dari peramban, atau lewat berkas APK untuk Android.
import * as U from './ui.js';
import { bunyi } from './suara.js';
let acara = null; const dengar = new Set();
addEventListener('beforeinstallprompt', e => { e.preventDefault(); acara = e; dengar.forEach(f => f()); });
addEventListener('appinstalled', () => { acara = null; dengar.forEach(f => f()); });
const UA = navigator.userAgent, android = /Android/i.test(UA), ios = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
/** sudah dibuka sebagai aplikasi (APK atau hasil pemasangan dari peramban) */
export const terpasang = () => document.referrer.startsWith('android-app://') || /[?&]app=/.test(location.search) || !!navigator.standalone || (!document.fullscreenElement && matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches && !matchMedia('(display-mode: browser)').matches);
export const bisa = () => !terpasang() && !!(acara || android || ios || window.TB_APK);
export const saatBerubah = f => { dengar.add(f); return () => dengar.delete(f); };
export function buka() {
  const A = window.TB_APK; return U.panel({ judul: 'Pasang di HP', sub: 'Ikonnya muncul di layar utama dan permainan terbuka satu layar penuh.', kelas: 'sedang', isi: e => {
    const gb = () => { e.innerHTML = `<div class="psg">${ios ? '<section><h3>iPhone dan iPad</h3><p>Buka halaman ini di Safari, ketuk tombol Bagikan, lalu pilih Tambahkan ke Layar Utama.</p></section>' : ''}
${A && !ios ? `<section class="utm"><h3>Android: berkas APK</h3><p>Versi ${A.v}, ${A.mb} MB, untuk Android 7 ke atas. Izin yang dipakai hanya internet.</p><a class="tb utama besar" href="${A.u}" download="keliling-tabalong.apk" data-p="apk">Unduh untuk Android</a><ol><li>Buka berkas yang terunduh.</li><li>Kalau diminta, izinkan pemasangan dari sumber ini.</li><li>Ketuk Instal.</li></ol></section>` : ''}
${!ios ? `<section><h3>Tanpa berkas</h3>${acara ? '<p>Peramban ini bisa memasangnya langsung.</p><button class="tb" data-p="langsung">Pasang langsung</button>' : '<p>Buka menu titik tiga di Chrome, lalu pilih Instal aplikasi atau Tambahkan ke layar utama.</p>'}</section>` : ''}
${!android && !ios ? `<section class="qr"><img src="${U.AK}aset/pasang-qr.svg" alt="Kode QR ke halaman unduh" width="132" height="132"><p>Arahkan kamera HP ke kode ini, atau buka <b>urusanku.id/tabalong/pasang</b> di HP.</p></section>` : ''}
<p class="teks">Simpanan di Chrome ikut terbawa karena aplikasinya memakai Chrome yang sama. Pakai kode simpanan di Pengaturan untuk pindah dari perangkat lain.</p></div>`; };
    gb(); const lepas = saatBerubah(gb); e.addEventListener('click', async v => { const p = v.target.closest('[data-p]')?.dataset.p; if (!p) return; bunyi('klik'); if (p === 'langsung' && acara) { const a = acara; acara = null; a.prompt(); await a.userChoice.catch(() => { }); gb(); } }); return lepas;
  } });
}
/** simpan berkas permainan yang sudah pernah diambil, supaya kunjungan berikutnya cepat dan hemat kuota */
export function daftarPenyimpan() { if (!('serviceWorker' in navigator) || location.hostname !== 'urusanku.id') return; setTimeout(() => navigator.serviceWorker.register('/tabalong/sw.js', { scope: '/tabalong/' }).catch(() => { }), 6000); }
