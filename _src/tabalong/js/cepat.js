// Math.hypot bawaan peramban teliti untuk angka ekstrem tetapi lambat; permainan memanggilnya ribuan kali tiap bingkai, jadi diganti akar biasa.
Math.hypot = (a = 0, b = 0, c = 0) => Math.sqrt(a * a + b * b + c * c);
