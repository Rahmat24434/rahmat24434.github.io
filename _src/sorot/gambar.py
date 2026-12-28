"""Delapan gambar kecil di bagian Sorotan halaman depan: aset/sorot/<kunci>.webp, 640 x 460.
Dibangun sebagai satu halaman HTML lalu dipotret gambar.cjs. Pakai: python3 gambar.py && node gambar.cjs"""
import os
import sys

SINI = os.path.dirname(os.path.abspath(__file__))
HUB = os.path.dirname(os.path.dirname(SINI))
sys.dont_write_bytecode = True
sys.path.insert(0, os.path.join(HUB, '_src', 'sim'))
from rambu import SEMUA as R, svg as _svg  # noqa: E402

rambu = lambda i: _svg(next(r[4] for r in R if r[1] == i), kls='rb')


def kraepelin():
    # angka dibaca dari bawah; jawaban ditulis di antara dua angka, satuannya saja
    L = [[4, 8, 3, 6, 9, 5, 8, 7], [6, 3, 7, 9, 4, 8, 5, 2], [9, 5, 8, 4, 7, 3, 6, 8], [3, 7, 6, 8, 5, 9, 4, 6], [8, 4, 9, 5, 3, 7, 8, 5]]
    o = ''
    for n, k in enumerate(L):
        jw = [(a + b) % 10 for a, b in zip(k, k[1:])]
        sudah = 7 if n < 1 else 4 if n == 1 else 0
        o += f'<div class="kl{" kini" if n == 1 else ""}">' + ''.join(f'<b>{x}</b>' for x in k) + '</div><div class="jw">' + ''.join(f'<i>{x if len(jw) - i <= sudah else ""}</i>' for i, x in enumerate(jw)) + '</div>'
    return o


BUST = ('<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMax slice"><rect width="300" height="400" fill="{w}"/><path d="M36 400c4-62 44-96 114-100 70 4 110 38 114 100z" fill="#1d2747"/>'
        '<path d="M126 296l24 50 24-50z" fill="#fff"/><path d="M145 330h10l7 70h-24z" fill="#c0265a"/><rect x="127" y="238" width="46" height="76" rx="18" fill="#c98f66"/><ellipse cx="150" cy="172" rx="62" ry="80" fill="#dba57b"/>'
        '<path d="M84 176c-10-74 22-112 68-112 48 0 78 38 66 114-6-34-16-52-30-62-30 10-62 8-82-4-12 14-18 34-22 64z" fill="#20160f"/>'
        '<circle cx="127" cy="178" r="6" fill="#20160f"/><circle cx="173" cy="178" r="6" fill="#20160f"/><path d="M130 214q20 14 40 0" stroke="#8d4b33" stroke-width="5" fill="none" stroke-linecap="round"/></svg>')

B = {
    'cpns': """<div class="cat"><div class="at"><b>Soal 16 dari 110</b><span>01:24:36</span></div><p>3, 5, 9, 15, 23, …</p><ol><li><i>A</i>29</li><li><i>B</i>31</li><li class="ya"><i>C</i>33</li><li><i>D</i>35</li></ol></div>""",
    'psikotes': f'<div class="kr">{kraepelin()}</div>',
    'loker': """<div class="kn"><ul><li><b>Kasir</b>Jujur, siap kerja sif.</li><li><b>Kurir</b>SIM C aktif, tahu jalan.</li><li class="ya"><b>Lulusan SMA</b>Operator dan kru toko.<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M88 8C58 -4 18 0 6 22C-8 48 2 88 36 97C64 104 98 92 100 56C102 27 80 4 42 5"/></svg></li><li><b>Guru les</b>Sabar dan jelas.</li><li><b>Barista</b>Boleh belajar dari nol.</li><li><b>Admin online</b>Balas chat, input data.</li></ul></div>""",
    'undangan': ''.join(f'<img src="/undangan/tema/{k}.webp">' for k in ('pesta', 'antariksa', 'gunungan', 'domba', 'melati')),
    'dokumen': """<div class="mp"></div><div class="kt"><b>KTP hilang</b><p class="c">Surat keterangan hilang</p><p class="c">Fotokopi kartu keluarga</p><p class="c">Nomor HP aktif</p><em>Lengkap</em></div><svg class="kl2" viewBox="0 0 30 70"><path d="M9 20v32a7 7 0 0 0 14 0V14a10 10 0 0 0-20 0v40" fill="none" stroke="#5a4aa8" stroke-width="3.4" stroke-linecap="round"/></svg>""",
    'sim': '<div class="jl"></div>' + ''.join(f'<div class="tg t{n}"><s></s>{rambu(i)}</div>' for n, i in enumerate(('tikungan-ganda-kiri', 'dilarang-parkir', 'wajib-lurus'))),
    'baca': '<img src="/aset/unggulan/baca-oyen.webp">',
    'pasfoto': '<div class="pf">' + ''.join(f'<span>{BUST.format(w=w)}</span>' for w in ('#d9201a', '#0a7fe0', '#ffffff')) + '</div>',
}

GAYA = """@font-face{font-family:PJ;font-weight:200 800;src:url(/aset/plus-jakarta-sans-latin-wght-normal.woff2)}@font-face{font-family:CN;font-weight:700;src:url(/baca/aset/comic-neue-latin-700.woff2)}
*{box-sizing:border-box;margin:0;padding:0}body{font:600 14px/1.35 PJ;color:#12152b;-webkit-font-smoothing:antialiased}figure{position:relative;width:320px;height:230px;overflow:hidden;margin:0 0 10px}ul,ol{list-style:none}
#cpns{background:#ffd0dc}.cat{position:absolute;left:28px;top:26px;width:330px;height:240px;background:#fff;border-radius:16px;padding:16px 18px}.at{display:flex;gap:20px;align-items:center;font-size:13px;color:#5b617c}.at span{padding:4px 10px;border-radius:7px;background:#12152b;color:#fff;font-weight:700;font-variant-numeric:tabular-nums}.cat p{margin:12px 0 12px;font-size:27px;font-weight:800;letter-spacing:-.03em}.cat ol{display:grid;grid-template-columns:118px 118px;gap:9px}.cat li{display:flex;gap:10px;align-items:center;height:42px;padding:0 12px;border-radius:11px;background:#f3f1f6;font-size:18px;font-weight:700}.cat li i{font-style:normal;font-size:13px;color:#8a8fa8}.cat .ya{background:#c0265a;color:#fff}.cat .ya i{color:#ffc4d6}
#psikotes{background:#d4f25c}.kr{position:absolute;left:30px;top:-34px;width:300px;height:310px;background:#fff;padding:8px 20px;display:flex;justify-content:space-between;box-shadow:0 0 0 1px #b8d53f}.kl b{display:block;height:36px;font:700 25px/36px PJ;color:#30343c;font-variant-numeric:tabular-nums;width:26px;text-align:center}.kini{background:#ffe14a;border-radius:8px}.jw{padding-top:18px;width:18px}.jw i{display:block;height:36px;font:700 21px/36px CN;color:#1d4fd8;text-align:center}
#loker{background:#cfd5ca}.kn{position:absolute;left:24px;top:22px;width:330px;height:240px;background:#fbfbf7;padding:12px 14px;transform:rotate(-1.6deg)}.kn ul{display:grid;grid-template-columns:repeat(2,138px);border-top:2.5px solid #17191c}.kn li{position:relative;padding:10px 10px 12px 2px;border-bottom:1px solid #c5cbbf;font-size:12.5px;line-height:1.35;color:#43483f}.kn li:nth-child(even){border-left:1px solid #c5cbbf;padding-left:12px}.kn b{display:block;font-size:15.5px;font-weight:800;color:#17191c;letter-spacing:-.02em}.kn svg{position:absolute;inset:-5px -3px -5px -12px;width:calc(100% + 13px);height:calc(100% + 10px);overflow:visible}.kn path{fill:none;stroke:#d3202f;stroke-width:3.2;vector-effect:non-scaling-stroke;stroke-linecap:round}
#undangan{background:#dfe45a}#undangan img{position:absolute;width:104px;left:108px;top:42px;border-radius:9px;box-shadow:0 0 0 3.5px #14301a}#undangan img:nth-child(1){transform:translate(-104px,34px) rotate(-14deg)}#undangan img:nth-child(2){transform:translate(-56px,12px) rotate(-7deg)}#undangan img:nth-child(3){z-index:3;transform:translateY(-14px)}#undangan img:nth-child(4){z-index:2;transform:translate(56px,12px) rotate(7deg)}#undangan img:nth-child(5){z-index:1;transform:translate(104px,34px) rotate(14deg)}
#dokumen{background:#c9bff2}.mp{position:absolute;left:34px;top:52px;width:262px;height:220px;background:#a594e6;border-radius:4px 14px 0 0}.mp::before{content:'';position:absolute;left:0;top:-20px;width:96px;height:30px;background:#a594e6;border-radius:12px 12px 0 0}.kt{position:absolute;left:62px;top:30px;width:222px;height:240px;background:#fff;padding:18px 20px;transform:rotate(2deg);border-radius:3px}.kt b{font-size:18px;font-weight:800;letter-spacing:-.02em}.kt p{position:relative;padding:9px 0 9px 28px;border-bottom:1px solid #e3def6;font-size:13px}.kt p::before{content:'';position:absolute;left:0;top:9px;width:18px;height:18px;border-radius:5px;background:#4338b8 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 18'%3E%3Cpath d='M4 9.5l3.4 3.4L14 6' fill='none' stroke='%23fff' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")}.kt em{position:absolute;right:14px;bottom:52px;padding:3px 12px;border:3px solid #c0265a;border-radius:7px;color:#c0265a;font-style:normal;font-weight:800;font-size:19px;transform:rotate(-11deg);background:rgba(255,255,255,.55)}.kl2{position:absolute;left:232px;top:6px;width:24px;height:56px;transform:rotate(4deg)}
#sim{background:#cfe2ea}.jl{position:absolute;left:0;right:0;bottom:0;height:44px;background:repeating-linear-gradient(90deg,#f7f8f6 0 30px,transparent 30px 54px) 12px 20px/100% 4px repeat-x,#43494e}.tg{position:absolute;bottom:38px;width:86px;text-align:center}.tg s{position:absolute;left:50%;margin-left:-3.5px;top:40px;bottom:0;width:7px;background:#8a969c}.tg{bottom:44px}.tg .rb{position:relative;width:86px;height:86px;display:block;margin-bottom:52px}.t0{left:20px}.t1{left:114px;width:96px}.t1 .rb{width:96px;height:96px;margin-bottom:76px}.t2{left:218px}
#baca{background:#2b3d9b}#baca img{position:absolute;left:34px;top:24px;width:252px;border-radius:5px;box-shadow:0 0 0 5px #fff}
#pasfoto{background:#dfe4ee}.pf{position:absolute;left:10px;top:36px;display:flex;gap:10px}.pf span{width:88px;height:118px;overflow:hidden;box-shadow:0 0 0 5px #fff}.pf span:nth-child(1){transform:rotate(-5deg) translateY(8px)}.pf span:nth-child(2){transform:scale(1.32) translateY(8px);z-index:2;margin:0 9px}.pf span:nth-child(3){transform:rotate(5deg) translateY(8px)}.pf svg{display:block;width:100%;height:100%}"""

open(os.path.join(SINI, 'gambar.html'), 'w', encoding='utf-8').write('<!doctype html><meta charset="utf-8"><style>' + GAYA + '</style>' + ''.join(f'<figure id="{k}">{v}</figure>' for k, v in B.items()))
