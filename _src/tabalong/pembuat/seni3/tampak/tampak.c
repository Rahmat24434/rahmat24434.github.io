/* Menghitung segitiga mana yang benar-benar terlihat dari luar suatu model.
   Model digambar tegak lurus dari banyak arah ke gambar kecil; tiap titik gambar mencatat segitiga terdepan.
   cnt[t] = jumlah titik terbanyak dalam satu arah, tot[t] = jumlah seluruh arah. */
#include <stdlib.h>
#include <math.h>
#include <string.h>
int tampak(const float *P, int nv, const unsigned *I, int nt, double s, const double *el, int nel, int naz, int *cnt, int *tot)
{
    float *q = malloc(sizeof(float) * 3 * nv); int *c1 = malloc(sizeof(int) * nt); double lo[3], hi[3]; for (int k = 0; k < 3; k++) { lo[k] = 1e9; hi[k] = -1e9; }
    for (int i = 0; i < nv; i++) for (int k = 0; k < 3; k++) { double a = P[i * 3 + k]; if (a < lo[k]) lo[k] = a; if (a > hi[k]) hi[k] = a; }
    double cx = (lo[0] + hi[0]) / 2, cy = (lo[1] + hi[1]) / 2, cz = (lo[2] + hi[2]) / 2, R = .5 * sqrt((hi[0]-lo[0])*(hi[0]-lo[0]) + (hi[1]-lo[1])*(hi[1]-lo[1]) + (hi[2]-lo[2])*(hi[2]-lo[2])) + s;
    int N = (int)(2 * R / s) + 3; if (N > 2200) { N = 2200; s = 2 * R / (N - 3); } float *z = malloc(sizeof(float) * N * N); int *id = malloc(sizeof(int) * N * N); memset(cnt, 0, sizeof(int) * nt); memset(tot, 0, sizeof(int) * nt);
    for (int e = 0; e < nel; e++) for (int a = 0; a < naz; a++) {
        double az = 6.283185307 * (a + (e & 1) * .5) / naz, ce = cos(el[e]), se = sin(el[e]), ca = cos(az), sa = sin(az), jx = fmod((a * 7 + e * 3) * .381966, 1.), jy = fmod((a * 5 + e * 11) * .618034, 1.);
        /* kamera berada di arah (ca*ce, sa*ce, se); d = arah pandang */
        double dx = -ca * ce, dy = -sa * ce, dz = -se, rx = -sa, ry = ca, ux = -ca * se, uy = -sa * se, uz = ce;
        for (int i = 0; i < nv; i++) { double x = P[i*3] - cx, y = P[i*3+1] - cy, w = P[i*3+2] - cz; q[i*3] = (float)((x * rx + y * ry + R) / s + jx); q[i*3+1] = (float)((x * ux + y * uy + w * uz + R) / s + jy); q[i*3+2] = (float)(x * dx + y * dy + w * dz); }
        for (int i = 0; i < N * N; i++) { z[i] = 1e9f; id[i] = -1; }
        for (int t = 0; t < nt; t++) {
            const float *A = q + 3 * I[t*3], *B = q + 3 * I[t*3+1], *C = q + 3 * I[t*3+2]; float ar = (B[0]-A[0]) * (C[1]-A[1]) - (B[1]-A[1]) * (C[0]-A[0]); if (fabsf(ar) < 1e-7f) continue;
            float x0 = fminf(A[0], fminf(B[0], C[0])), x1 = fmaxf(A[0], fmaxf(B[0], C[0])), y0 = fminf(A[1], fminf(B[1], C[1])), y1 = fmaxf(A[1], fmaxf(B[1], C[1])); int i0 = (int)ceilf(x0 - .5f), i1 = (int)floorf(x1 - .5f), j0 = (int)ceilf(y0 - .5f), j1 = (int)floorf(y1 - .5f); if (i0 < 0) i0 = 0; if (j0 < 0) j0 = 0; if (i1 >= N) i1 = N - 1; if (j1 >= N) j1 = N - 1;
            float iv = 1.f / ar; for (int j = j0; j <= j1; j++) for (int i = i0; i <= i1; i++) { float x = i + .5f, y = j + .5f, u = ((C[0]-B[0]) * (y-B[1]) - (C[1]-B[1]) * (x-B[0])) * iv, v = ((A[0]-C[0]) * (y-C[1]) - (A[1]-C[1]) * (x-C[0])) * iv, w = 1.f - u - v; if (u < 0 || v < 0 || w < 0) continue; float d = u * A[2] + v * B[2] + w * C[2]; int k = j * N + i; if (d < z[k]) { z[k] = d; id[k] = t; } } }
        memset(c1, 0, sizeof(int) * nt); for (int i = 0; i < N * N; i++) if (id[i] >= 0) c1[id[i]]++; for (int t = 0; t < nt; t++) { tot[t] += c1[t]; if (c1[t] > cnt[t]) cnt[t] = c1[t]; } }
    free(q); free(c1); free(z); free(id); return N;
}

/* Kegelapan celah: K sinar setengah bola (berbobot kosinus) dari tiap titik O berarah N, sejauh R; hasil 0 terang .. 1 tertutup */
void gelap(const float *P, const unsigned *I, int nt, const float *O, const float *N, int nv, int K, double R, double geser, float *hasil)
{
    float *C = malloc(sizeof(float) * 4 * nt); for (int t = 0; t < nt; t++) { double c[3] = {0,0,0}, r = 0; for (int k = 0; k < 3; k++) for (int j = 0; j < 3; j++) c[j] += P[I[t*3+k]*3+j] / 3.; for (int k = 0; k < 3; k++) { double q = 0; for (int j = 0; j < 3; j++) { double e = P[I[t*3+k]*3+j] - c[j]; q += e * e; } if (q > r) r = q; } for (int j = 0; j < 3; j++) C[t*4+j] = (float)c[j]; C[t*4+3] = (float)sqrt(r); }
    int *L = malloc(sizeof(int) * nt); double g = (1 + sqrt(5.)) / 2;
    for (int v = 0; v < nv; v++) {
        double n[3] = {N[v*3], N[v*3+1], N[v*3+2]}, o[3], a[3], b[3]; for (int j = 0; j < 3; j++) o[j] = O[v*3+j] + n[j] * geser; double u[3] = {fabs(n[0]) < .8, fabs(n[0]) >= .8, 0}; a[0] = n[1]*u[2]-n[2]*u[1]; a[1] = n[2]*u[0]-n[0]*u[2]; a[2] = n[0]*u[1]-n[1]*u[0]; double l = sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]) + 1e-12; for (int j = 0; j < 3; j++) a[j] /= l; b[0] = n[1]*a[2]-n[2]*a[1]; b[1] = n[2]*a[0]-n[0]*a[2]; b[2] = n[0]*a[1]-n[1]*a[0];
        int m = 0; for (int t = 0; t < nt; t++) { double x = C[t*4]-o[0], y = C[t*4+1]-o[1], z = C[t*4+2]-o[2], q = R + C[t*4+3]; if (x*x+y*y+z*z < q*q && x*n[0]+y*n[1]+z*n[2] > -C[t*4+3]) L[m++] = t; }
        double z = 0; for (int k = 0; k < K; k++) { double c = sqrt(1 - (k + .5) / K), q = sqrt(1 - c*c), h = 6.283185307 * k / g, d[3], T = R; for (int j = 0; j < 3; j++) d[j] = a[j]*q*cos(h) + b[j]*q*sin(h) + n[j]*c; int kena = 0;
            for (int i = 0; i < m; i++) { const float *A = P + 3*I[L[i]*3], *B = P + 3*I[L[i]*3+1], *D = P + 3*I[L[i]*3+2]; double e1[3] = {B[0]-A[0],B[1]-A[1],B[2]-A[2]}, e2[3] = {D[0]-A[0],D[1]-A[1],D[2]-A[2]}, p[3] = {d[1]*e2[2]-d[2]*e2[1], d[2]*e2[0]-d[0]*e2[2], d[0]*e2[1]-d[1]*e2[0]}, det = e1[0]*p[0]+e1[1]*p[1]+e1[2]*p[2]; if (fabs(det) < 1e-14) continue; double s[3] = {o[0]-A[0],o[1]-A[1],o[2]-A[2]}, uu = (s[0]*p[0]+s[1]*p[1]+s[2]*p[2])/det; if (uu < 0 || uu > 1) continue; double w[3] = {s[1]*e1[2]-s[2]*e1[1], s[2]*e1[0]-s[0]*e1[2], s[0]*e1[1]-s[1]*e1[0]}, vv = (d[0]*w[0]+d[1]*w[1]+d[2]*w[2])/det; if (vv < 0 || uu + vv > 1) continue; double t = (e2[0]*w[0]+e2[1]*w[1]+e2[2]*w[2])/det; if (t > 0 && t < T) { T = t; kena = 1; } }
            if (kena) z += 1 - pow(T / R, .8); }
        hasil[v] = (float)(z / K); }
    free(C); free(L);
}
