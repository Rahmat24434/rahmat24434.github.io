// Math.hypot bawaan V8 kadang mengembalikan 0 setelah kodenya dioptimalkan (terlihat pada sikap tokoh: kepala menjadi NaN). Diganti dengan bentuk sederhana, yang juga lebih cepat.
const akar = Math.sqrt; Math.hypot = function (a = 0, b = 0, c = 0, d = 0) { let s = a * a + b * b + c * c + d * d; for (let i = 4; i < arguments.length; i++) s += arguments[i] * arguments[i]; return akar(s); };
