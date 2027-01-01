# MODUL BELAJAR C++ LENGKAP — DASAR HINGGA PRA-MENENGAH

> **Laporan materi belajar C++ berbahasa Indonesia**
> Disusun sebagai data konten untuk website belajar C++ (Milik Fahmi)
> Referensi utama: Playlist "Belajar C++ Bahasa Indonesia [Dasar]" — Kelas Terbuka (88 video), diverifikasi silang dengan learncpp.com
> Cakupan: Modul 0–13 (Level Dasar). Materi OOP, STL lanjutan, dan Struktur Data & Algoritma menyusul di Level 3–4.

---

## DAFTAR ISI

- Modul 0: Persiapan & Memahami Cara Kerja C++
- Modul 1: Output, Variabel & Input
- Modul 2: Operator
- Modul 3: Kontrol Alur Program (if, switch, loop)
- Modul 4: Latihan Dasar (Studi Kasus Mini)
- Modul 5: Fungsi
- Modul 6: Pointer & Reference
- Modul 7: Array
- Modul 8: String
- Modul 9: Tipe Data Buatan Sendiri (Struct, Union, Enum)
- Modul 10: File I/O
- Modul 11: Project Studi Kasus — Aplikasi CRUD
- Modul 12: Preprocessor & Organisasi Kode
- Modul 13: Topik Lanjutan Dasar (Template, Auto, Exception)

---

# MODUL 0: PERSIAPAN & MEMAHAMI CARA KERJA C++

## 0.1 Apa itu C++

C++ adalah bahasa pemrograman **compiled**, general-purpose, dan dikembangkan oleh Bjarne Stroustrup (1979, saat itu bernama "C with Classes"). Karakteristik utamanya:

- **Cepat** — performa mendekati bahasa mesin, karena kode dikompilasi langsung menjadi binary
- **Kontrol penuh terhadap memori** — programmer yang mengelola alokasi (inilah asal-usul konsep pointer)
- **Bahasa compiled vs interpreted**: Python dijalankan baris-per-baris oleh interpreter; C++ harus dikompilasi lebih dulu menjadi file `.exe` (Windows) atau binary (Linux/Mac) sebelum bisa dijalankan
- Dipakai di: game engine (Unreal), sistem operasi, browser (Chrome), aplikasi keuangan high-frequency, IoT

Kapan C++ dipilih dibanding bahasa lain? Ketika performa dan kontrol memori lebih penting daripada kecepatan menulis kode.

## 0.2 Cara Kerja Program C++: Dari Source Code ke Program

Proses menjalankan program C++ melalui 3 tahap (pipeline build):

1. **Preprocessing** — preprocessor memproses semua directive yang diawali `#` (misal `#include` menyalin isi file header ke dalam file). Hasilnya: satu file "translation unit" yang sudah lengkap.
2. **Compiling** — compiler (g++, clang++, MSVC) menerjemahkan kode C++ menjadi bahasa assembly → object file (`.o` / `.obj`). Di tahap inilah *syntax error* terdeteksi.
3. **Linking** — linker menggabungkan object file + library (misal Standard Library) menjadi satu executable. Error di tahap ini biasanya *undefined reference* (fungsi dipakai tapi tidak didefinisikan/dilink).

```
main.cpp → [Preprocessor] → [Compiler] → main.o → [Linker] → program.exe
```

Pemahaman ini penting karena pesan error yang muncul saat belajar nanti dapat langsung dikelompokkan: *error saat compile* vs *error saat link* vs *runtime error* (program jalan tapi perilakunya salah).

## 0.3 Tools: Editor & Compiler

- **Compiler**: MinGW (port g++ untuk Windows), g++/clang (Linux/Mac), MSVC (Visual Studio)
- **Editor/IDE pilihan pemula**:
  - **Visual Studio Code + extension C/C++** — ringan, populer
  - **Code::Blocks** — bundling MinGW, sekali install langsung jalan
  - **Visual Studio Community** — lengkap (heavyweight)
  - **Sublime Text / Notepad++** + compile manual via terminal

Cara compile manual di terminal (paling edukatif untuk pemula):

```bash
g++ main.cpp -o program      # compile → menghasilkan file "program"
./program                    # jalankan (Linux/Mac)
program.exe                  # jalankan (Windows)
```

Flag g++ yang berguna: `-std=c++17` (pakai standar modern), `-Wall` (tampilkan semua warning — biasakan aktif).

## 0.4 Program Pertama: Hello World

```cpp
#include <iostream>   // 1. preprocessor: ambil library input/output

int main() {          // 2. fungsi main = titik masuk program
    std::cout << "Hello, World!" << std::endl;   // 3. cetak ke console
    return 0;         // 4. kembalikan 0 = program sukses
}
```

Penjelasan baris per baris:
- `#include <iostream>` — meminta fitur input-output (cout, cin)
- `int main()` — setiap program C++ wajib punya `main`; eksekusi dimulai dari sini
- `std::cout` — objek "character output"; operator `<<` "mengirim" teks ke console
- `std::endl` — pindah baris (newline) + flush buffer; alternatif: `'\n'` (lebih cepat, tanpa flush)
- `return 0` — kode keluar; 0 = sukses, angka lain = ada error
- `{ }` — blok kode / body fungsi
- Setiap statement diakhiri `;`

**Anatomi error pertama yang biasa dialami pemula:**

| Lupa sesuatu | Pesan error khas |
|---|---|
| Titik koma `;` | `error: expected ';' before ...` |
| Kurung kurawal `}` | `error: expected '}' at end of input` |
| Lupa `#include <iostream>` | `error: 'cout' was not declared in this scope` |

---

# MODUL 1: OUTPUT, VARIABEL & INPUT

## 1.1 Output ke Console (cout)

```cpp
#include <iostream>

int main() {
    std::cout << "Halo";                 // teks
    std::cout << 2026 << '\n';           // angka
    std::cout << "Umur: " << 20 << " tahun" << '\n';   // bisa disambung (chaining)
    return 0;
}
```

- `<<` disebut *stream insertion operator* — mengirim data ke aliran output
- Chaining: `cout << a << b << c` dievaluasi dari kiri ke kanan
- Escape character berguna: `\n` (baris baru), `\t` (tab), `\"` (tanda kutip di dalam string), `\\` (backslash)

Namespace: `std::` bisa dihilangkan dengan `using namespace std;` di atas file. Untuk belajar boleh dipakai, tapi catatan penting: di proyek besar/header file, kebiasaan ini dilarang karena bisa menyebabkan konflik nama.

## 1.2 Variabel

Variabel = **kotak bernama di memori** untuk menyimpan data. Membuat variabel disebut *deklarasi*, memberi nilai awal disebut *inisialisasi*.

```cpp
int umur;            // deklarasi
umur = 20;           // assignment
int tinggi = 170;    // deklarasi + inisialisasi sekaligus (praktik terbaik)

int a = 5, b = 10;   // beberapa variabel sekaligus
```

Aturan penamaan (identifier):
- Hanya huruf, angka, dan underscore; **tidak boleh diawali angka**
- Tidak boleh kata kunci (int, return, if, ...)
- Case-sensitive: `nama` ≠ `Nama`
- Konvensi populer: `snake_case` (nama_variabel) atau `camelCase` (namaVariabel) — pilih satu dan konsisten

Prinsip penting: variabel di C++ **bertipe statis** — tipe ditentukan saat deklarasi dan tidak bisa berubah. Berbeda dengan Python yang dinamis.

## 1.3 Input dari Keyboard (cin)

```cpp
#include <iostream>

int main() {
    int umur;
    std::cout << "Masukkan umur: ";
    std::cin >> umur;            // >> = stream extraction, membaca dari keyboard
    std::cout << "Umurmu " << umur << " tahun\n";
    return 0;
}
```

- `>>` mengarahkan data dari console ke variabel
- `cin` otomatis konversi teks keyboard ke tipe variabel tujuan
- Membaca lebih dari satu nilai: `std::cin >> a >> b;` (dipisah spasi/enter)
- Kelemahan `cin` biasa: berhenti membaca pada spasi. Untuk membaca satu baris penuh (termasuk spasi) gunakan `std::getline(std::cin, namaString)` — dibahas di Modul 8

## 1.4 Tipe Data Fundamental

| Tipe | Ukuran umum | Rentang/Isi | Contoh |
|---|---|---|---|
| `int` | 4 byte | ±2,1 miliar (-2.147.483.648 s/d 2.147.483.647) | `int umur = 20;` |
| `long long` | 8 byte | ±9,2 × 10^18 | `long long populasi = 7800000000LL;` |
| `float` | 4 byte | desimal, presisi ~7 digit | `float suhu = 36.7f;` |
| `double` | 8 byte | desimal, presisi ~15 digit (default untuk desimal) | `double pi = 3.14159;` |
| `char` | 1 byte | satu karakter (dalam tanda kutip satu) | `char grade = 'A';` |
| `bool` | 1 byte | `true` / `false` | `bool lulus = true;` |
| `unsigned int` | 4 byte | 0 s/d 4,2 miliar (tanpa negatif) | `unsigned int stok = 100;` |

Poin-poin yang wajib dipahami:

1. **Pilih `double` untuk desimal**, bukan `float`, kecuali butuh hemat memori. Literal float ditulis dengan akhiran `f`.
2. **Integer overflow**: nilai melebihi rentang tipe akan *wrap around* (berputar), bukan error. Contoh klasik: `int x = 2147483647 + 1;` menghasilkan nilai negatif.
3. **Pembagian integer**: `5 / 2` = `2` (bukan 2.5!) karena kedua operand integer. Untuk hasil desimal minimal satu operand bertipe desimal: `5.0 / 2` = `2.5`. Sisa bagi pakai `%`: `5 % 2` = `1`.
4. **char adalah angka**: `char` menyimpan kode ASCII; `'A'` = 65. Karena itu `'A' + 1` = `'B'`.
5. `sizeof(tipe)` memberi tahu ukuran dalam byte — bisa beda antar platform, cek dengan program.
6. **Modifikasi tipe**: `signed/unsigned`, `short/long` mengubah rentang, misal `long long`, `short int`.

Cek perilaku di program:

```cpp
#include <iostream>

int main() {
    std::cout << 5 / 2 << '\n';        // 2   (integer division)
    std::cout << 5 % 2 << '\n';        // 1   (sisa bagi)
    std::cout << 5.0 / 2 << '\n';      // 2.5
    std::cout << sizeof(int) << '\n';  // 4
    return 0;
}
```

---

# MODUL 2: OPERATOR

Operator = simbol yang melakukan operasi terhadap nilai (operand). Rangkuman lengkap per kategori:

## 2.1 Operator Aritmatika

| Operator | Fungsi | Contoh |
|---|---|---|
| `+` `-` `*` | tambah, kurang, kali | `7 * 3` → 21 |
| `/` | bagi (hati-hati integer division!) | `7 / 2` → 3 |
| `%` | sisa bagi (modulo) — hanya untuk integer | `7 % 2` → 1 |
| `+x`, `-x` | unary plus/minus | `-5` |

Kegunaan klasik `%`: menentukan ganjil/genap (`x % 2 == 0`), siklus waktu (jam 12-jam), mengambil digit terakhir (`x % 10`).

## 2.2 Operator Komparasi (Perbandingan)

| Operator | Arti | Contoh |
|---|---|---|
| `==` | sama dengan (bandingkan!) | `a == 5` |
| `!=` | tidak sama | `a != 5` |
| `<`, `>` | kurang dari, lebih dari | `a < 10` |
| `<=`, `>=` | kurang/lebih sama dengan | `a <= 10` |

⚠️ **Kesalahan paling umum pemula: memakai `=` (assignment) saat maksudnya `==` (perbandingan).** `if (a = 5)` justru mengisi a dengan 5 (dan selalu true). Compiler modern memberi warning; biasakan mengaktifkan `-Wall`.

Hasil komparasi bertipe `bool`: `true` (1) atau `false` (0).

## 2.3 Operator Logika

| Operator | Arti | Hasil true jika |
|---|---|---|
| `&&` | AND | kedua operand true |
| `\|\|` | OR | minimal satu true |
| `!` | NOT | membalik nilai |

```cpp
bool bolehNonton = (umur >= 17) && (punyaTiket == true);
bool libur = (hari == 6) || (hari == 7);
bool tidakHadir = !hadir;
```

**Short-circuit evaluation**: `&&` berhenti jika operand kiri sudah false; `||` berhenti jika kiri sudah true. Berguna untuk proteksi: `if (n != 0 && total / n > 10)` — pembagian aman karena dicek kedua.

## 2.4 Operator Assignment & Compound

```cpp
int x = 10;
x += 5;   // x = x + 5  → 15
x -= 3;   // 12
x *= 2;   // 24
x /= 4;   // 6
x %= 4;   // 2
```

Compound assignment (`+=`, `-=`, dst.) adalah singkatan "operasi lalu simpan ke variabel yang sama".

## 2.5 Increment & Decrement

```cpp
int i = 5;
i++;    // i menjadi 6 (post-increment)
++i;    // i menjadi 7 (pre-increment)
i--;    // 6 (post-decrement)
--i;    // 5 (pre-decrement)
```

Perbedaan pre vs post terasa saat dipakai dalam ekspresi:

```cpp
int a = 5;
int b = a++;   // b = 5  (pakai nilai lama, lalu a jadi 6)
int c = ++a;   // c = 7  (a dinaikkan dulu jadi 7, lalu dipakai)
```

Rekomendasi: gunakan bentuk standalone (`i++;` sendirian) agar tak membingungkan. Untuk loop, keduanya setara.

## 2.6 Ternary Operator (?:)

Versi satu-baris dari if-else dua cabang:

```cpp
// kondisi ? nilaiJikaTrue : nilaiJikaFalse
std::string status = (nilai >= 75) ? "Lulus" : "Tidak Lulus";

int maks = (a > b) ? a : b;   // idiom umum: mencari nilai terbesar
```

Gunakan untuk pilihan nilai sederhana; jangan disarang (nested) berlapis-lapis karena sulit dibaca.

## 2.7 Comma Operator

Memisahkan dua ekspresi dalam satu statement, dievaluasi kiri ke kanan, hasil akhir = ekspresi paling kanan. Sangat jarang dibutuhkan; yang sering dipakai adalah *comma sebagai pemisah argumen/variabel* (bukan comma operator). Contoh pemakaian sah: multi-update dalam loop `for (i = 0, j = 10; i < j; i++, j--)`.

## 2.8 Bitwise Operator

Bekerja pada representasi biner. Sering muncul di soal kompetisi & sistem embedded:

| Operator | Nama | Contoh (8-bit) |
|---|---|---|
| `&` | AND | `6 & 3` → 2 (110 & 011 = 010) |
| `\|` | OR | `6 \| 3` → 7 |
| `^` | XOR | `6 ^ 3` → 5 |
| `~` | NOT (invers bit) | `~6` → ...11111001 |
| `<<` | geser kiri (= ×2 tiap geser) | `1 << 3` → 8 |
| `>>` | geser kanan (= ÷2 tiap geser) | `12 >> 2` → 3 |

Contoh nyata: cek ganjil dengan `n & 1`, kalikan cepat dengan `n << 1`, flag/permission (menyimpan banyak status boolean dalam satu angka).

## 2.9 Casting Operator (Konversi Tipe)

Mengubah tipe data secara eksplisit:

```cpp
double a = 5.7;
int b = (int) a;              // gaya C lama: hasilnya 5 (dipotong, bukan dibulatkan)
int c = static_cast<int>(a);  // gaya C++ modern — PAKAI INI

int x = 5, y = 2;
double hasil = static_cast<double>(x) / y;   // 2.5 — trik wajib untuk pembagian desimal
```

Aturan penting:
- Konversi dari tipe besar ke kecil (double→int, long→int) berpotensi **kehilangan data**
- `static_cast<>` lebih aman dari cast gaya-C karena error konversi terdeteksi compiler
- Pembulatan manual: `static_cast<int>(a + 0.5)` untuk angka positif

---

# MODUL 3: KONTROL ALUR PROGRAM

Program secara default berjalan dari atas ke bawah. Kontrol alur = cara program mengambil keputusan (branching) dan mengulang (looping).

## 3.1 if Statement

```cpp
if (umur >= 17) {
    std::cout << "Boleh membuat SIM\n";
}
```

- Kondisi harus bernilai `bool` (atau angka: 0 = false, selain itu true)
- Jika body hanya satu statement, kurung kurawal boleh dihilangkan — **tapi selalu pakai `{}`** untuk menghindari bug klasik (menambah baris kedua yang tak sengaja ikut "di dalam if")

## 3.2 if-else dan if-else if

```cpp
if (nilai >= 80) {
    std::cout << "A\n";
} else if (nilai >= 70) {
    std::cout << "B\n";
} else if (nilai >= 60) {
    std::cout << "C\n";
} else {
    std::cout << "D\n";
}
```

Kondisi dicek dari atas ke bawah; **cabang pertama yang true yang dieksekusi, sisanya dilewati** — itulah kenapa urutan kondisi penting.

if bersarang (nested if) = if di dalam if. Boleh, tapi lebih dari 2 tingkat mulai sulit dibaca; pertimbangkan gabungkan dengan `&&` atau pecah jadi fungsi.

## 3.3 switch case

Alternatif rapi untuk membandingkan satu variabel dengan banyak nilai tetap:

```cpp
switch (pilihan) {
    case 1:
        std::cout << "Satu\n";
        break;
    case 2:
        std::cout << "Dua\n";
        break;
    default:
        std::cout << "Pilihan tidak valid\n";
        break;
}
```

Aturan penting:
- Hanya menerima tipe integer/char/enum (bukan string)
- **Lupa `break` = fallthrough**: eksekusi lanjut turun ke case berikutnya (ini bug yang sangat sering terjadi, tapi juga bisa dimanfaatkan sengaja untuk mengelompokkan case)
- `default` = tindakan bila tidak cocok dengan case manapun (seperti `else`)

Kapan pakai switch vs if? Nilai diskrit (menu 1/2/3, huruf menu) → switch; rentang nilai (nilai >= 80) atau kondisi kompleks → if.

## 3.4 Studi Kasus Mini: Calculator

Gabungan Modul 1–3 dalam satu program utuh:

```cpp
#include <iostream>

int main() {
    double a, b;
    char op;

    std::cout << "Kalkulator sederhana\n";
    std::cout << "Format: angka operator angka (contoh: 5 * 3)\n";
    std::cin >> a >> op >> b;

    switch (op) {
        case '+': std::cout << a + b << '\n'; break;
        case '-': std::cout << a - b << '\n'; break;
        case '*': std::cout << a * b << '\n'; break;
        case '/':
            if (b == 0)
                std::cout << "Error: pembagian nol\n";
            else
                std::cout << a / b << '\n';
            break;
        default:
            std::cout << "Operator tidak dikenal\n";
    }
    return 0;
}
```

Poin belajar dari studi kasus ini: baca input multi-nilai, validasi sebelum operasi (pembagian nol), dan switch untuk pilihan karakter.

## 3.5 While Loop

Mengulang **selama kondisi true**; kondisi dicek dulu sebelum badan loop:

```cpp
int i = 1;
while (i <= 5) {
    std::cout << i << ' ';
    ++i;              // WAJIB ada perubahan menuju kondisi false
}
// Output: 1 2 3 4 5
```

⚠️ **Infinite loop**: jika kondisi tidak pernah menjadi false, program berjalan selamanya. Penyebab paling sering: lupa increment.

## 3.6 Do-While Loop

Kondisi dicek **setelah** badan loop — jadi badan pasti dieksekusi minimal sekali:

```cpp
std::string jawab;
do {
    std::cout << "Masukkan 'y' untuk lanjut: ";
    std::cin >> jawab;
} while (jawab != "y");
```

Pola penggunaan khas: menu program (tampilkan menu dulu, baru cek apakah user ingin keluar) dan validasi input.

## 3.7 For Loop

Semua elemen loop (awal, kondisi, update) dalam satu baris — pilihan utama saat jumlah iterasi diketahui:

```cpp
for (int i = 1; i <= 5; ++i) {
    std::cout << i << ' ';
}
```

Anatomi: `for (inisialisasi; kondisi; update)`. Variabel `i` yang dideklarasikan di for hanya hidup di dalam loop (block scope).

For bersarang = perulangan dalam perulangan (total iterasi = hasil kali). Dasar dari latihan pola segitiga di Modul 4 dan array multidimensi di Modul 7:

```cpp
for (int baris = 1; baris <= 3; ++baris) {
    for (int kolom = 1; kolom <= 3; ++kolom) {
        std::cout << '(' << baris << ',' << kolom << ") ";
    }
    std::cout << '\n';
}
```

## 3.8 break dan continue

- **`break`** — keluar *seluruhnya* dari loop/switch saat ini
- **`continue`** — lewati sisa badan loop, langsung ke iterasi berikutnya

```cpp
// cetak angka 1-10, kecuali kelipatan 3; berhenti di angka 8
for (int i = 1; i <= 10; ++i) {
    if (i == 8) break;
    if (i % 3 == 0) continue;
    std::cout << i << ' ';    // Output: 1 2 4 5 7
}
```

---

# MODUL 4: LATIHAN DASAR (STUDI KASUS MINI)

Tiga latihan klasik untuk memperkuat Modul 1–3. Disajikan lengkap dengan analisis — cocok dijadikan format "soal + pembahasan" di website.

## 4.1 Deret Fibonacci

**Soal:** tampilkan N bilangan Fibonacci pertama (0, 1, 1, 2, 3, 5, 8, ...). Setiap angka = jumlah dua angka sebelumnya.

**Analisis:** butuh dua "memori" (dua angka terakhir) yang digeser setiap iterasi — pola yang nanti dipakai luas (dynamic programming).

```cpp
#include <iostream>

int main() {
    int n;
    std::cout << "Jumlah bilangan: ";
    std::cin >> n;

    long long a = 0, b = 1;
    for (int i = 0; i < n; ++i) {
        std::cout << a << ' ';
        long long berikut = a + b;   // hitung angka baru
        a = b;                       // geser: b naik jadi "a"
        b = berikut;                 // angka baru jadi "b"
    }
    std::cout << '\n';
    return 0;
}
```

**Catatan:** gunakan `long long` karena Fibonacci tumbuh sangat cepat (Fibonacci ke-92 sudah melebihi kapasitas `int`).

## 4.2 Segitiga Siku-Siku

**Soal:** untuk N = 4, cetak:

```
*
**
***
****
```

**Analisis:** baris ke-i berisi i buah `*`. Baris = loop luar, isi = loop dalam.

```cpp
#include <iostream>

int main() {
    int n;
    std::cout << "Tinggi: ";
    std::cin >> n;

    for (int i = 1; i <= n; ++i) {        // per baris
        for (int j = 1; j <= i; ++j) {    // isi baris ke-i
            std::cout << '*';
        }
        std::cout << '\n';                // ganti baris
    }
    return 0;
}
```

**Variasi untuk latihan mandiri:** segitiga terbalik, segitiga angka (`1`, `22`, `333`, ...), dan kotak persegi penuh.

## 4.3 Segitiga Sama Kaki (Piramida)

**Soal:** untuk N = 4, cetak piramida rata tengah:

```
   *
  ***
 *****
*******
```

**Analisis:** baris ke-i (mulai 1) berisi: `n - i` spasi, lalu `2*i - 1` bintang.

```cpp
#include <iostream>

int main() {
    int n;
    std::cout << "Tinggi: ";
    std::cin >> n;

    for (int i = 1; i <= n; ++i) {
        for (int j = 0; j < n - i; ++j) std::cout << ' ';   // spasi
        for (int k = 0; k < 2 * i - 1; ++k) std::cout << '*'; // bintang
        std::cout << '\n';
    }
    return 0;
}
```

**Pola berpikir yang dilatih di sini:** menerjemahkan gambar output menjadi rumus jumlah karakter per baris — keterampilan inti untuk soal-soal pola cetak.

---

# MODUL 5: FUNGSI

## 5.1 Pengenalan Fungsi

Fungsi = blok kode bernama yang melakukan tugas spesifik dan bisa dipanggil berulang. Manfaatnya: menghindari duplikasi kode, membuat program terstruktur (pecah-pecah masalah), dan mudah diuji.

Anatomi fungsi:

```cpp
tipeKembalian namaFungsi(parameter) {
    // body
    return nilai;   // jika tipeKembalian bukan void
}
```

```cpp
#include <iostream>

// deklarasi di atas main, dipanggil dari main
void sapa(std::string nama) {       // parameter: input masuk
    std::cout << "Halo, " << nama << "!\n";
}

int main() {
    sapa("Fahmi");                  // argumen: nilai yang dikirim
    sapa("Budi");
    return 0;
}
```

Istilah penting: **parameter** = variabel di definisi fungsi; **argumen** = nilai nyata yang dikirim saat pemanggilan.

## 5.2 Fungsi Built-in (Perpustakaan Standar)

C++ punya banyak fungsi siap pakai. Contoh dari `<cmath>` dan `<cstdlib>`:

```cpp
#include <cmath>
#include <cstdlib>
#include <iostream>

int main() {
    std::cout << sqrt(25) << '\n';    // 5    — akar kuadrat
    std::cout << pow(2, 10) << '\n';  // 1024 — pangkat
    std::cout << abs(-7) << '\n';     // 7    — nilai absolut
    std::cout << floor(3.7) << '\n';  // 3    — dibulatkan ke bawah
    std::cout << ceil(3.2) << '\n';   // 4    — dibulatkan ke atas
    std::cout << round(3.5) << '\n';  // 4    — dibulatkan normal
    std::cout << rand() << '\n';      // angka acak (pseudo-random)
    return 0;
}
```

Angka acak yang layak dipakai = `rand()` modulo rentang, dengan seed waktu agar tiap run berbeda:

```cpp
#include <cstdlib>
#include <ctime>

srand(time(0));               // seed sekali di awal program
int dadu = rand() % 6 + 1;    // 1 sampai 6
```

## 5.3 Fungsi dengan Kembalian (return)

```cpp
#include <iostream>

double luasLingkaran(double jari) {
    return 3.14159 * jari * jari;
}

int main() {
    double l = luasLingkaran(7.0);   // nilai kembalian "ditampung" di variabel
    std::cout << l << '\n';
    return 0;
}
```

Aturan: tipe nilai yang di-`return` harus cocok dengan tipe kembalian fungsi. `return` juga langsung mengakhiri eksekusi fungsi.

## 5.4 Fungsi void

`void` = fungsi **tanpa kembalian**, hanya melakukan aksi (mencetak, mengubah data lewat parameter, dsb.):

```cpp
void cetakGaris(int panjang) {
    for (int i = 0; i < panjang; ++i) std::cout << '-';
    std::cout << '\n';
}
```

Kapan void, kapan ber-return? Aturan praktis: jika hasilnya dibutuhkan pemanggil untuk dihitung lebih lanjut → ber-return; jika fungsi hanya "mengerjakan sesuatu" (cetak, simpan ke file) → void.

## 5.5 Studi Kasus: Luas & Keliling Persegi Panjang

```cpp
#include <iostream>

double luas(double p, double l)  { return p * l; }
double keliling(double p, double l) { return 2 * (p + l); }

int main() {
    double p, l;
    std::cout << "Panjang & lebar: ";
    std::cin >> p >> l;
    std::cout << "Luas     = " << luas(p, l) << '\n';
    std::cout << "Keliling = " << keliling(p, l) << '\n';
    return 0;
}
```

Perhatikan pola: program utama (`main`) tinggal berisi alur — input, panggil fungsi, cetak. Detail hitung disembunyikan di fungsi.

## 5.6 Prototipe Fungsi (Function Prototype)

C++ membaca file dari atas ke bawah — fungsi harus *dikenal* sebelum dipanggil. Solusi jika definisi berada di bawah `main`: deklarasikan **prototipe** (signature saja, tanpa body) di atas:

```cpp
#include <iostream>

double luasLingkaran(double jari);   // prototipe: tanda "ada fungsi ini"

int main() {
    std::cout << luasLingkaran(7) << '\n';   // sudah dikenal
    return 0;
}

double luasLingkaran(double jari) {          // definisi boleh di bawah
    return 3.14159 * jari * jari;
}
```

Ini fondasi pemisahan kode ke banyak file (Modul 11 & 12): prototipe ditaruh di file header `.h`, definisi di file `.cpp`.

## 5.7 Scope Variabel (Global, Lokal, Block)

| Scope | Deklarasi di | Hidup sampai | Terlihat oleh |
|---|---|---|---|
| **Lokal** | dalam fungsi | akhir fungsi | fungsi itu saja |
| **Block** | dalam `{}` (loop, if) | akhir block | block itu saja |
| **Global** | luar semua fungsi | sepanjang program | semua fungsi |

```cpp
int global = 100;              // global

void contoh() {
    int lokal = 5;             // lokal
    if (true) {
        int block = 1;         // block — hilang saat if selesai
    }
    // std::cout << block;     // ERROR: block tidak dikenal di sini
}
```

Aturan penting:
- Variabel lokal **dibuat & dihancurkan** setiap pemanggilan fungsi (nilainya tidak bertahan antar panggilan, kecuali diberi `static`)
- Jika lokal punya nama sama dengan global, **yang lokal menang** (shadowing)
- Minimalkan penggunaan global — bikin fungsi bergantung pada "keadaan tersembunyi", sulit di-debug

## 5.8 Default Argument

Parameter bisa punya nilai bawaan yang dipakai jika pemanggil tidak mengirim:

```cpp
void sapa(std::string nama, std::string salam = "Halo") {
    std::cout << salam << ", " << nama << "!\n";
}

sapa("Fahmi");            // "Halo, Fahmi!"
sapa("Fahmi", "Selamat pagi");   // "Selamat pagi, Fahmi!"
```

Aturan: parameter ber-default harus berada **di paling kanan** (setelahnya semua juga harus ber-default).

## 5.9 Function Overloading

Satu nama fungsi, beberapa versi dengan **signature berbeda** (jumlah/tipe parameter). Compiler memilih versi berdasarkan argumen:

```cpp
int    kuadrat(int x)    { return x * x; }
double kuadrat(double x) { return x * x; }

kuadrat(5);     // memanggil versi int
kuadrat(2.5);   // memanggil versi double
```

Bukan overloading: fungsi dengan nama sama tapi hanya beda **tipe kembalian** — itu error compile.

## 5.10 Fungsi Rekursif

Fungsi yang memanggil dirinya sendiri. Butuh dua hal wajib: **base case** (kondisi berhenti) dan **recursive case** (panggilan dirinya dengan masalah yang lebih kecil).

```cpp
// faktorial: 5! = 5*4*3*2*1 = 120
int faktorial(int n) {
    if (n <= 1) return 1;          // base case
    return n * faktorial(n - 1);   // recursive case
}
```

Alur `faktorial(4)`: `4 * faktorial(3)` → `3 * faktorial(2)` → `2 * faktorial(1)` → `1`, lalu hasil naik kembali: 1 → 2 → 6 → 24.

```cpp
// fibonacci rekursif (versi klasik)
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
```

Catatan penting:
- Lupa base case = **stack overflow** (panggilan menumpuk sampai habis memori stack)
- `fib` rekursif di atas sederhana tapi **sangat lambat** untuk n besar (menghitung ulang berkali-kali) — motivasi alami untuk belajar optimasi (memoization/DP) di level lanjutan
- Rekursif bagus untuk masalah ber-struktur pohon/bersarang (traversal, kombinasi); untuk deret sederhana, loop lebih efisien

---

# MODUL 6: POINTER & REFERENCE

Topik paling "menakutkan" bagi pemula C++, padahal intinya sederhana: **pointer = variabel yang menyimpan alamat memori variabel lain**.

## 6.1 Pointer

```cpp
int umur = 20;
int* ptr = &umur;      // ptr menyimpan ALAMAT umur

//  &  = operator "ambil alamat" (address-of)
//  *  = dua arti:
//        - saat deklarasi: int* ptr → "ini pointer ke int"
//        - saat pemakaian: *ptr → "ambil NILAI di alamat tsb" (dereference)

std::cout << umur << '\n';    // 20
std::cout << &umur << '\n';   // 0x7ffe... (alamat)
std::cout << ptr << '\n';     // alamat yang sama
std::cout << *ptr << '\n';    // 20 (isi yang ditunjuk)

*ptr = 25;                    // mengubah umur LEWAT pointer!
std::cout << umur << '\n';    // 25
```

Analogi: variabel = rumah; alamat (`&`) = alamat rumah; pointer = secarik kertas berisi alamat rumah; dereference (`*`) = pergi ke alamat itu dan melihat isinya — bahkan mengubah isinya.

**Null pointer & kesalahan umum:**

```cpp
int* p = nullptr;     // tidak menunjuk ke mana-mana (C++11)
// std::cout << *p;   // CRASH: dereference null → segmentation fault
```

- Segmentation fault = program mengakses memori yang bukan miliknya — penyebab klasik: dereference pointer null/wild
- Pointer liar: pointer yang dibuat tanpa inisialisasi menunjuk ke alamat acak. Selalu inisialisasi dengan nilai valid atau `nullptr`

## 6.2 Reference

Reference = **julukan (alias)** untuk variabel lain — satu memori, dua nama:

```cpp
int umur = 20;
int& alias = umur;    // alias SEKARANG umur (bukan salinan!)

alias = 25;
std::cout << umur << '\n';   // 25 — berubah!
```

Perbedaan pointer vs reference:

| Aspek | Pointer `int*` | Reference `int&` |
|---|---|---|
| Bisa ditugaskan ulang ke variabel lain | ✅ | ❌ (sekali dibuat, selalu ke variabel itu) |
| Bisa `nullptr` | ✅ | ❌ wajib terikat ke variabel |
| Perlu dereference `*` | ya | tidak, dipakai seperti variabel biasa |
| Analogi | alamat rumah di kertas | nama panggilan orang yang sama |

## 6.3 Fungsi dengan Pointer (Pass by Pointer)

Masalah yang diselesaikan: secara default C++ **menyalin** argumen ke parameter (pass by value) — perubahan di dalam fungsi tidak memengaruhi variabel aslinya:

```cpp
void ubahNilai(int x) { x = 100; }    // hanya salinan yang berubah!

int a = 5;
ubahNilai(a);
std::cout << a;   // tetap 5
```

Dengan pointer, fungsi menerima *alamat* sehingga bisa mengubah aslinya:

```cpp
void ubahNilai(int* x) { *x = 100; }

int a = 5;
ubahNilai(&a);        // kirim alamat
std::cout << a;       // 100 ✅
```

## 6.4 Fungsi dengan Reference (Pass by Reference)

Versi yang lebih bersih dan idiomatik C++:

```cpp
void tukar(int& a, int& b) {     // parameter adalah "alias" dari argumen
    int temp = a;
    a = b;
    b = temp;
}

int x = 1, y = 2;
tukar(x, y);
// x = 2, y = 1
```

- Tidak perlu `&` di pemanggilan, tidak perlu `*` di body — kode terlihat biasa, tapi benar-benar mengubah aslinya
- **Dua alasan pakai pass-by-reference**: (1) ingin mengubah aslinya; (2) menghindari penyalinan data besar demi performa — untuk kasus (2) gabungkan dengan `const`: `void cetak(const std::string& teks)`
- Aturan pemilihan modern: default pakai **pass by value** untuk tipe kecil (int, double); pakai **const reference** untuk data besar yang tidak diubah; **reference biasa** hanya jika memang ingin mengubah aslinya

---

# MODUL 7: ARRAY

## 7.1 Pendahuluan Array

Array = **kumpulan nilai bertipe sama** dalam satu nama, disimpan berderet di memori. Kenapa perlu? Bayangkan menyimpan 100 nilai ujian — alangkah ampuhnya daripada 100 variabel terpisah.

```cpp
int nilai[5];                    // array 5 int, isi belum ditentukan
int nilai2[5] = {80, 75, 90, 60, 100};   // inisialisasi lengkap
int nilai3[] = {80, 75, 90};     // ukuran menyimpulkan sendiri (3)
int nilai4[5] = {80, 75};        // sisanya otomatis 0
```

**Index mulai dari 0** — elemen pertama adalah `nilai2[0]`, terakhir `nilai2[4]` (ukuran − 1):

```cpp
std::cout << nilai2[0];   // 80
nilai2[3] = 95;           // ubah elemen index 3
```

⚠️ **Out-of-bounds**: mengakses `nilai2[5]` (di luar ukuran) **tidak ditolak compiler** — program membaca/menulis memori orang lain → perilaku acak/crash. C++ tidak memvalidasi index; kesadaran programmer adalah pengaman utamanya.

## 7.2 Array dari Standard Library (std::array)

Versi modern yang lebih aman:

```cpp
#include <array>

std::array<int, 5> nilai = {80, 75, 90, 60, 100};
std::cout << nilai.size() << '\n';     // 5 — tahu ukurannya sendiri!
std::cout << nilai.at(10);             // melempar exception bila out-of-bounds (aman)
```

Perbandingan: array built-in sisa warisan C (cepat, tapi tidak tahu ukurannya sendiri, rawan out-of-bounds); `std::array` ukuran tetap tapi punya `.size()` dan pengecekan. Untuk ukuran yang bisa berubah, pakai `std::vector` (Level berikutnya).

## 7.3 Looping Array

Pasangan abadi: array + for. Pola wajib hafal:

```cpp
#include <iostream>

int main() {
    int nilai[] = {80, 75, 90, 60, 100};
    int jumlah = sizeof(nilai) / sizeof(nilai[0]);   // hitung ukuran = total byte / byte per elemen

    int total = 0;
    for (int i = 0; i < jumlah; ++i) {   // i < jumlah, BUKAN i <= jumlah
        total += nilai[i];
    }
    std::cout << "Rata-rata: " << static_cast<double>(total) / jumlah << '\n';

    // range-based for (C++11) — lebih ringkas, tanpa index
    for (int n : nilai) {
        std::cout << n << ' ';
    }
    return 0;
}
```

Off-by-one error (loop sampai `i <= jumlah`) adalah bug array nomor satu.

## 7.4 Latihan Array

Soal latihan standar level ini (pola yang sama dipakai di mana-mana):

```cpp
// 1. Mencari nilai tertinggi
int maks = nilai[0];
for (int i = 1; i < jumlah; ++i)
    if (nilai[i] > maks) maks = nilai[i];

// 2. Mencari posisi sebuah nilai (linear search manual)
int cari = 90, posisi = -1;                 // -1 = tidak ditemukan
for (int i = 0; i < jumlah; ++i)
    if (nilai[i] == cari) { posisi = i; break; }

// 3. Menghitung frekuensi (misal berapa yang >= 75)
int lulus = 0;
for (int i = 0; i < jumlah; ++i)
    if (nilai[i] >= 75) ++lulus;
```

## 7.5 Array Multidimensi — Built-in

Array 2 dimensi = tabel (baris × kolom). Deklarasi `[baris][kolom]`:

```cpp
int matriks[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};

std::cout << matriks[1][2];   // 6 — baris 1 (kedua), kolom 2 (ketiga)
```

Penyimpanan di memori tetap berderet (row-major): 1,2,3,4,5,6.

## 7.6 Array Multidimensi — Standard Library

```cpp
#include <array>

std::array<std::array<int, 3>, 2> m = {{
    {1, 2, 3},
    {4, 5, 6}
}};

for (const auto& baris : m)          // nested range-based for
    for (int x : baris)
        std::cout << x << ' ';
```

Kode agak verbose, tapi dapat `.size()` per dimensi. Untuk 2D dinamis, level lanjutan pakai `std::vector<std::vector<int>>`.

## 7.7 Sort Array (std::sort)

```cpp
#include <algorithm>
#include <array>
#include <iostream>

int main() {
    std::array<int, 5> nilai = {80, 75, 90, 60, 100};

    std::sort(nilai.begin(), nilai.end());          // ascending (kecil→besar)
    // std::sort(nilai.begin(), nilai.end(), std::greater<int>());  // descending

    for (int n : nilai) std::cout << n << ' ';   // 60 75 80 90 100
    return 0;
}
```

- `std::sort` berada di header `<algorithm>`, berbasis algoritma intro-sort yang sangat cepat (O(n log n))
- `begin()`/`end()` = iterator awal dan akhir — konsep yang akan sering dipakai di STL

## 7.8 Search Array (std::find & binary search)

```cpp
#include <algorithm>

auto it = std::find(nilai.begin(), nilai.end(), 90);
if (it != nilai.end())
    std::cout << "Ditemukan di index " << (it - nilai.begin()) << '\n';
else
    std::cout << "Tidak ada\n";
```

- `std::find` = linear search O(n) — bekerja pada data apa pun
- **`std::binary_search` / lower_bound**: O(log n), tetapi **syaratnya data sudah terurut** — contoh nyata trade-off algoritma yang akan dibahas dalam di bab DSA: mencari nama di kamus (langsung ke tengah, buang setengah) vs mencari di tumpukan kertas acak

---

# MODUL 8: STRING

## 8.1 Pengenalan String

Dua jenis string di C++:
1. **`std::string`** (dari `<string>`) — gaya modern, otomatis, fleksibel. **Pakai ini.**
2. C-style string (`char teks[] = "halo";`) — warisan C, berbasis array char berakhir `'\0'`. Cukup kenali, karena banyak materi lama memakainya.

```cpp
#include <iostream>
#include <string>

int main() {
    std::string nama = "Fahmi";
    nama = nama + " Putra";            // bisa digabung dengan + (concatenation)
    std::cout << nama.length() << '\n';  // 11 — jumlah karakter
    std::cout << nama[0] << '\n';        // F — akses per karakter, index mulai 0
    return 0;
}
```

## 8.2 Operasi pada String

```cpp
std::string s = "Pemrograman C++";

s.length();        // atau s.size() — panjang
s + "!");
s.append(" versi 2");    // sama dengan +=
s.insert(0, ">> ");      // sisipkan di posisi 0
s.erase(0, 3);           // hapus 3 karakter mulai posisi 0
s.clear();               // kosongkan
```

## 8.3 Komparasi String

Jangan pakai `==` pada C-style string (membandingkan alamat, bukan isi) — tapi pada `std::string`, operator perbandingan bekerja benar:

```cpp
std::string a = "abc", b = "abd";
a == b;    // false — dibandingkan karakter per karakter
a < b;     // true — urutan kamus (lexicographic): 'c' < 'd'
```

Perbandingan tanpa peduli besar-kecil huruf tidak ada di standar — teknik umum: konversi dulu semua ke huruf kecil dengan `tolower()` per karakter.

## 8.4 Substring

```cpp
std::string s = "Pemrograman";
std::string potong = s.substr(0, 7);   // "Pemrogr" — mulai index 0, ambil 7 karakter
std::string belakang = s.substr(7);    // "aman" — mulai index 7 sampai habis
```

## 8.5 Mencari & Mengganti (Substitusi)

```cpp
std::string s = "saya suka C++";
size_t pos = s.find("suka");          // posisi pertama kemunculan → 5
if (pos != std::string::npos) {       // npos = "tidak ditemukan"
    s.replace(pos, 4, "cinta");       // ganti 4 karakter mulai pos 5
}
// s sekarang: "saya cinta C++"
```

Pola wajib: hasil `find()` harus dicek terhadap `std::string::npos` sebelum dipakai.

## 8.6 GetLine: Membaca Input Baris Penuh

Masalah: `cin >> nama` berhenti di spasi — input "Budi Santoso" hanya mengambil "Budi". Solusinya `getline`:

```cpp
#include <iostream>
#include <string>

int main() {
    std::string nama;
    std::cout << "Nama lengkap: ";
    std::getline(std::cin, nama);      // membaca satu baris penuh, termasuk spasi
    std::cout << "Halo, " << nama << '\n';
    return 0;
}
```

⚠️ **Trap klasik mencampur `cin >>` dan `getline`**: `cin >> angka;` meninggalkan karakter newline `\n` di buffer, sehingga `getline` berikutnya langsung membaca sisa baris kosong itu. Solusi: buang buffer dengan `std::cin.ignore();` sebelum getline.

```cpp
int umur;
std::cout << "Umur: ";
std::cin >> umur;
std::cin.ignore();                     // buang sisa '\n' di buffer

std::string hobi;
std::cout << "Hobi: ";
std::getline(std::cin, hobi);          // aman
```

---

# MODUL 9: TIPE DATA BUATAN SENDIRI (STRUCT, UNION, ENUM)

## 9.1 Struct

Struct = menggabungkan beberapa **variabel yang berhubungan** menjadi satu tipe baru. Contoh: data mahasiswa punya nama, NIM, nilai — daripada tiga array terpisah yang rentan tidak sinkron, bundel dalam satu "kartu data":

```cpp
#include <iostream>
#include <string>

struct Mahasiswa {                 // definisi tipe baru
    std::string nama;
    std::string nim;
    double ipk;
};

int main() {
    Mahasiswa m1;                          // deklarasi variabel bertipe struct
    m1.nama = "Fahmi";                     // akses anggota dengan titik (.)
    m1.nim  = "230101";
    m1.ipk  = 3.75;

    Mahasiswa m2 = {"Budi", "230102", 3.20};   // inisialisasi berurutan

    std::cout << m1.nama << " — IPK " << m1.ipk << '\n';
    return 0;
}
```

Struct + array = database mini:

```cpp
Mahasiswa kelas[3] = {
    {"Fahmi", "230101", 3.75},
    {"Budi",  "230102", 3.20},
    {"Citra", "230103", 3.90}
};

for (int i = 0; i < 3; ++i)
    std::cout << kelas[i].nama << '\n';
```

## 9.2 Nesting Struct

Struct di dalam struct — memodelkan data hierarkis:

```cpp
struct Tanggal {
    int hari;
    int bulan;
    int tahun;
};

struct Mahasiswa {
    std::string nama;
    Tanggal lahir;          // nested struct
};

Mahasiswa m;
m.nama = "Fahmi";
m.lahir.hari = 15;          // akses bertingkat dengan titik berturut
m.lahir.tahun = 2005;
```

## 9.3 Union

Union mirip struct, tapi **semua anggota berbagi satu lokasi memori** — hanya satu anggota yang valid pada satu waktu, ukuran = anggota terbesar:

```cpp
union Nilai {
    int angka;
    char huruf;
};

Nilai n;
n.angka = 65;
std::cout << n.angka << '\n';    // 65
n.huruf = 'B';                   // menimpa memori yang sama!
std::cout << n.angka << '\n';    // tidak lagi 65 — angka tak valid sekarang
```

Kapan dipakai: hemat memori saat satu objek hanya memakai salah satu dari beberapa bentuk data (misal nilai ujian berupa angka ATAU huruf). Di pemrograman modern, kebutuhan ini lebih sering dijawab dengan `std::variant` — union cukup dipahami konsepnya.

## 9.4 Enum

Enum = tipe yang nilainya **terbatas pada daftar konstanta bernama** — membuat kode selain angka ajaib (magic number):

```cpp
enum Hari { SENIN, SELASA, RABU, KAMIS, JUMAT, SABTU, MINGGU };
// nilai sebenarnya: 0,1,2,3,4,5,6 (otomatis)

Hari hariIni = RABU;

if (hariIni == SABTU || hariIni == MINGGU)
    std::cout << "Akhir pekan\n";
```

Tanpa enum, kode akan penuh `if (x == 6)` — enam itu apa? Dengan enum, `MINGGU` — terbaca sendiri. Bisa juga atur nilai awal: `enum Hari { SENIN = 1, SELASA, ... };` (SELASA jadi 2, dst.).

Enum class (C++11) — versi yang lebih aman (nilai tidak bocor ke scope luar, tidak tercampur dengan int):

```cpp
enum class Status { LULUS, GAGAL };
Status s = Status::LULUS;    // wajib menulis Status::
```

---

# MODUL 10: FILE I/O

Program selama ini menyimpan data hanya di memori — hilang begitu program ditutup. File eksternal membuat data **persisten**. Semua lewat header `<fstream>`:

| Kelas | Fungsi | Mode default |
|---|---|---|
| `ofstream` | menulis ke file (output) | overwrite (mulai dari awal) |
| `ifstream` | membaca file (input) | — |
| `fstream` | keduanya | sesuai parameter mode |

## 10.1 Menulis File (ofstream)

```cpp
#include <fstream>
#include <iostream>

int main() {
    std::ofstream file("catatan.txt");     // buka file; dibuat jika belum ada

    if (!file) {                           // WAJIB cek berhasil dibuka
        std::cout << "Gagal membuka file\n";
        return 1;
    }

    file << "Halo, ini baris pertama\n";
    file << "Baris kedua\n";
    file.close();                          // tutup; sebenarnya auto saat destructor
    return 0;
}
```

⚠️ Dengan mode default, file yang sudah ada **ditimpa dari awal**. Untuk menambah di akhir, buka dengan mode `std::ios::app`:

```cpp
std::ofstream file("log.txt", std::ios::app);
```

## 10.2 Membaca File (ifstream)

```cpp
#include <fstream>
#include <iostream>
#include <string>

int main() {
    std::ifstream file("catatan.txt");

    if (!file) {
        std::cout << "File tidak ditemukan\n";
        return 1;
    }

    std::string baris;
    while (std::getline(file, baris)) {    // baca per baris sampai habis
        std::cout << baris << '\n';
    }
    return 0;
}
```

Pola `while (getline(file, baris))` adalah idiom standar membaca seluruh file per baris. Alternatif per token (dipisah spasi): `while (file >> kata)`.

## 10.3 Menulis Binary File

File teks = data disimpan sebagai karakter yang bisa dibaca manusia. **Binary** = data ditulis persis seperti representasi di memori — lebih padat/cepat, tapi tak terbaca manusia. Mode: `std::ios::binary`.

```cpp
#include <fstream>

struct Data {
    int id;
    double nilai;
};

int main() {
    Data d = {1, 87.5};

    std::ofstream out("data.bin", std::ios::binary);
    out.write(reinterpret_cast<char*>(&d), sizeof(d));   // tulis memori mentah
    out.close();
    return 0;
}
```

`reinterpret_cast<char*>` = "perlakukan alamat struct ini sebagai alamat karakter" — caranya menulis blok memori mentah ke file.

## 10.4 Membaca Binary File

```cpp
#include <fstream>

Data d;
std::ifstream in("data.bin", std::ios::binary);
in.read(reinterpret_cast<char*>(&d), sizeof(d));
// d.id dan d.nilai kembali berisi nilai aslinya
```

Syarat mutlak: struct yang ditulis dan dibaca harus punya layout yang sama (compiler/platform yang sama). Ini dipakai nyata untuk menyimpan state program, save file game, database engine, dsb.

## 10.5 Latihan: I/O File Binary

Mini studi kasus menyimpan daftar nilai ujian ke binary file dan membacanya kembali:

```cpp
#include <fstream>
#include <iostream>
#include <vector>

struct NilaiUjian { int id; double skor; };

int main() {
    std::vector<NilaiUjian> data = { {1, 80}, {2, 90}, {3, 75} };

    // tulis semua elemen sekaligus
    std::ofstream out("nilai.bin", std::ios::binary);
    for (const auto& n : data)
        out.write(reinterpret_cast<const char*>(&n), sizeof(n));
    out.close();

    // baca kembali
    std::ifstream in("nilai.bin", std::ios::binary);
    NilaiUjian n;
    while (in.read(reinterpret_cast<char*>(&n), sizeof(n)))
        std::cout << "ID " << n.id << ": " << n.skor << '\n';
    return 0;
}
```

---

# MODUL 11: PROJECT STUDI KASUS — APLIKASI CRUD

CRUD = **Create, Read, Update, Delete** — empat operasi dasar hampir semua aplikasi data (contact manager, to-do list, inventaris). Studi kasus: **aplikasi daftar tugas (to-do)** berbasis console, dibangun bertahap 3 bagian + versi multi-file.

## 11.1 Part 1 — Menu & Struktur Data

```cpp
#include <iostream>
#include <string>
#include <vector>

struct Tugas {
    std::string judul;
    bool selesai;
};

void tampilkanMenu() {
    std::cout << "\n=== TO-DO LIST ===\n"
              << "1. Tambah tugas\n"
              << "2. Lihat tugas\n"
              << "3. Tandai selesai\n"
              << "4. Hapus tugas\n"
              << "0. Keluar\n"
              << "Pilih: ";
}

int main() {
    std::vector<Tugas> daftar;      // "database" sementara di memori
    int pilihan;

    do {
        tampilkanMenu();
        if (!(std::cin >> pilihan)) break;   // input gagal (misal Ctrl+D/EOF) → keluar
        std::cin.ignore();

        switch (pilihan) {
            case 1: case 2: case 3: case 4:
                std::cout << "(fitur menyusul di bagian berikutnya)\n";
                break;
            case 0: std::cout << "Sampai jumpa!\n"; break;
            default: std::cout << "Pilihan tidak valid\n";
        }
    } while (pilihan != 0);

    return 0;
}
```

Pola penting di sini: **loop menu do-while + switch**, dan pemisahan tampilan (`tampilkanMenu`) dari logika.

## 11.2 Part 2 — Create and Read

```cpp
// CREATE
void tambahTugas(std::vector<Tugas>& daftar) {
    std::string judul;
    std::cout << "Judul tugas: ";
    std::getline(std::cin, judul);
    daftar.push_back({judul, false});
}

// READ
void lihatTugas(const std::vector<Tugas>& daftar) {
    if (daftar.empty()) {
        std::cout << "Belum ada tugas.\n";
        return;
    }
    for (size_t i = 0; i < daftar.size(); ++i) {
        std::cout << i + 1 << ". [" << (daftar[i].selesai ? "x" : " ") << "] "
                  << daftar[i].judul << '\n';
    }
}
```

Materi yang tergabung: struct (Modul 9), vector (pengganti array yang ukurannya dinamis), pass by reference (`std::vector<Tugas>&`) agar perubahan memengaruhi data asli, dan `const` untuk fungsi yang hanya membaca.

## 11.3 Part 3 — Update and Delete

```cpp
// UPDATE
void tandaiSelesai(std::vector<Tugas>& daftar) {
    lihatTugas(daftar);
    int nomor;
    std::cout << "Nomor tugas yang selesai: ";
    std::cin >> nomor;

    if (nomor >= 1 && nomor <= static_cast<int>(daftar.size()))   // VALIDASI selalu!
        daftar[nomor - 1].selesai = true;    // nomor user mulai 1, index mulai 0
    else
        std::cout << "Nomor tidak ada.\n";
}

// DELETE
void hapusTugas(std::vector<Tugas>& daftar) {
    lihatTugas(daftar);
    int nomor;
    std::cout << "Nomor tugas yang dihapus: ";
    std::cin >> nomor;

    if (nomor >= 1 && nomor <= static_cast<int>(daftar.size()))
        daftar.erase(daftar.begin() + (nomor - 1));
    else
        std::cout << "Nomor tidak ada.\n";
}
```

Konsep baru: `erase` menghapus elemen lewat iterator (`begin() + posisi`). Kesalahan umum: lupa mengonversi "nomor urut user (1..n)" menjadi "index array (0..n−1)".

**Pengayaan (integrasi Modul 10):** simpan `daftar` ke file teks/binary saat keluar, dan muat ulang saat program dibuka — hasilnya data benar-benar persisten.

## 11.4 Latihan Multi-File (Project CRUD)

Program multi-file = praktik proyek nyata. Struktur standar:

```
todo/
├── main.cpp        ← alur program (menu)
├── tugas.h         ← struct Tugas + prototipe semua fungsi
└── tugas.cpp       ← definisi fungsi (tambah, lihat, hapus, ...)
```

**tugas.h** — deklarasi (APA saja yang tersedia):

```cpp
#ifndef TUGAS_H          // include guard: cegah header dimasukkan 2x
#define TUGAS_H

#include <string>
#include <vector>

struct Tugas {
    std::string judul;
    bool selesai;
};

void tambahTugas(std::vector<Tugas>& daftar);
void lihatTugas(const std::vector<Tugas>& daftar);

#endif
```

**tugas.cpp** — implementasi (BAGAIMANA dilakukan):

```cpp
#include "tugas.h"
#include <iostream>

void tambahTugas(std::vector<Tugas>& daftar) { /* isi fungsi */ }
void lihatTugas(const std::vector<Tugas>& daftar) { /* isi fungsi */ }
```

**main.cpp**:

```cpp
#include "tugas.h"
#include <iostream>

int main() {
    std::vector<Tugas> daftar;
    lihatTugas(daftar);
    return 0;
}
```

Compile multi-file: `g++ main.cpp tugas.cpp -o todo` (semua `.cpp` dicantumkan; file `.h` tidak — ia disalin via `#include`). Pemisahan `.h`/`.cpp` ini adalah kontrak yang nantinya memungkinkan lintas proyek dan lintas file, dan menjadi dasar memahami library pihak ketiga.

---

# MODUL 12: PREPROCESSOR & ORGANISASI KODE

## 12.1 Pendahuluan Preprocessor

Preprocessor berjalan **sebelum compiler** — memproses semua baris berawalan `#` sebagai perintah "penyuntingan teks" pada source code. Tiga peran utamanya: menyertakan file (`include`), membuat konstanta/macro (`define`), dan kompilasi kondisional (`if/ifdef`).

## 12.2 #define dan #undef (Macro)

```cpp
#define PI 3.14159          // macro object: setiap PI diganti 3.14159 saat preprocessing
#define UKURAN_ARRAY 100

double luas = PI * r * r;   // setelah preprocessing: 3.14159 * r * r
#undef PI                   // hapus definisi macro PI mulai baris ini
```

⚠️ Macro `#define` **tidak punya tipe dan tidak tahu scope** — compiler tidak bisa memeriksanya. Konvensi modern: gunakan `const` atau `constexpr` untuk konstanta:

```cpp
const double pi = 3.14159;              // punya tipe, punya scope, aman
```

Macro function (jarang perlu, tapi harus dikenali saat membaca kode lama):

```cpp
#define KUADRAT(x) ((x) * (x))
KUADRAT(5)        // → ((5) * (5))
```

## 12.3 Preprocessing Directive if/else

```cpp
#if defined(DEBUG)
    std::cout << "[mode debug]\n";
#else
    std::cout << "mode rilis\n";
#endif
```

## 12.4 #include

Dua bentuk, makna beda:

| Bentuk | Dicari di | Untuk |
|---|---|---|
| `#include <iostream>` | folder library sistem | header standar/eksternal |
| `#include "tugas.h"` | folder proyek dulu | header buatan sendiri |

Setiap `#include` menyalin seluruh isi file header — itulah mengapa perlu include guard.

## 12.5 #ifdef, #ifndef, #pragma

**Include guard** (Modul 11) bekerja persis dengan `ifndef`:

```cpp
#ifndef TUGAS_H       // jika TUGAS_H belum didefinisikan
#define TUGAS_H       // tandai sebagai sudah
// ... isi header ...
#endif                // kali kedua di-include: blok ini kosong, tidak ada duplikat
```

Versi modern (C++11+): satu baris `#pragma once` di paling atas header — setara dan lebih praktis.

Penggunaan lain: kompilasi kondisional lintas platform (`#ifdef _WIN32`), atau mengganti blok debug/rilis.

## 12.6 Namespace

Namespace = **ruang nama** untuk mengelompokkan kode dan mencegah tabrakan nama. Nama yang sama di namespace berbeda tidak bentrok:

```cpp
#include <iostream>

namespace matematika {
    const double pi = 3.14159;
    double kuadrat(double x) { return x * x; }
}

namespace game {
    const double pi = 3.0;    // aman: beda namespace
}

int main() {
    std::cout << matematika::kuadrat(5) << '\n';   // akses dengan ::
    std::cout << game::pi << '\n';
    return 0;
}
```

- `std::` pada `std::cout` sebenarnya namespace: Standard Library berada di namespace `std`
- `using namespace std;` = "serahkan seluruh isi std" — praktis untuk belajar, tapi di file besar berisiko konflik nama; alternatif terbatas yang lebih aman: `using std::cout;`
- Namespace bisa bersarang, dan sama dengan kebiasaan proyek profesional mengorganisasi kode

## 12.7 typedef

`typedef` (dan versi modern `using`) membuat **alias tipe**:

```cpp
typedef unsigned int uint;               // gaya lama
using DaftarNilai = std::vector<int>;    // gaya modern (C++11) — lebih terbaca

DaftarNilai nilai = {80, 90};
```

Manfaat nyata: menyembunyikan tipe panjang (`std::array<std::array<int,3>,2>` → `Matriks3x2`) dan membuat maksud kode lebih jelas.

---

# MODUL 13: TOPIK LANJUTAN DASAR (TEMPLATE, AUTO, EXCEPTION)

## 13.1 Template Fungsi

Masalah: fungsi `maks(int, int)` tidak bisa dipakai untuk `double`. Solusi copy-paste versi double = duplikasi. **Template** = menulis fungsi sekali untuk semua tipe:

```cpp
#include <iostream>

template <typename T>
T maks(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << maks(3, 7) << '\n';        // T = int  (disimpulkan otomatis)
    std::cout << maks(2.5, 1.8) << '\n';    // T = double
    std::cout << maks('a', 'z') << '\n';    // T = char
    return 0;
}
```

- `T` = parameter tipe; compiler *membuat* versi fungsi yang sesuai saat kompilasi (zero-cost)
- Template adalah fondasi seluruh STL: `std::vector<int>`, `std::sort`, dst. adalah template
- Bisa eksplisit: `maks<double>(3, 7.5);`
- Syarat implisit: tipe yang dipakai harus mendukung operasi di dalam template (di atas: harus bisa dibandingkan dengan `>`)

## 13.2 Auto (Type Inference)

`auto` = compiler **menyimpulkan tipe** dari nilai inisialisasi (C++11):

```cpp
auto umur = 20;                  // int
auto harga = 12.5;               // double
auto nama = std::string("Fahmi");// std::string
auto it = nilai.begin();         // tipe panjang iterator — tanpa auto harus ditulis manual!

for (auto& x : nilai) x *= 2;    // pasangan lazim dengan range-based for
```

Kapan berguna? Saat tipe panjang/sulit ditulis (iterator, nested template). Prinsip: `auto` untuk kenyamanan, bukan pengganti pemahaman tipe — programmer tetap wajib tahu tipe sebenarnya.

## 13.3 Error Handling (Exception)

Selama ini error ditangani dengan if (misal cek pembagian nol). **Exception** = mekanisme pelaporan error yang bisa dilempar dari fungsi dalam, lalu ditangkap di tempat lain:

```cpp
#include <iostream>
#include <stdexcept>

double bagi(double a, double b) {
    if (b == 0)
        throw std::invalid_argument("Pembagi tidak boleh nol");  // lempar error
    return a / b;
}

int main() {
    try {                                   // blok yang diawasi
        std::cout << bagi(10, 0) << '\n';
    }
    catch (const std::invalid_argument& e) {   // tangkap & tangani
        std::cout << "Error: " << e.what() << '\n';
    }
    std::cout << "Program tetap berlanjut\n";  // tidak crash
    return 0;
}
```

Alur: `throw` menghentikan eksekusi normal → mencari `catch` terdekat yang cocok → blok catch menangani → program lanjut. Jika tidak ada catch yang menangkap = program berhenti (crash).

Poin penting:
- Gunakan tipe exception standar: `std::invalid_argument`, `std::out_of_range`, `std::runtime_error` (header `<stdexcept>`)
- `catch (...)` menangkap semua jenis exception
- Aturan praktis: exception untuk **kasus luar biasa** (file hilang, input tak valid dari luar), bukan untuk alur normal — cek `if` lebih murah untuk kondisi yang bisa diprediksi
- Ini menjawab pertanyaan desain program: di mana letak penanganan error? `throw` di fungsi deteksi, `catch` di tingkat yang tahu cara menanganinya (biasanya `main` atau fungsi menu)

## 13.4 Penutup: Peta Jalan Setelah Modul Ini

Kamu kini menguasai inti C++ dasar. Rute lanjutan yang disarankan untuk website belajar (Level 3–4):

1. **OOP** — class, constructor/destructor, encapsulation, inheritance, polymorphism, virtual function *(prioritas 1 — wajib)*
2. **STL penuh** — `vector`, `map`, `set`, `stack`, `queue`, iterator & algoritma `<algorithm>` *(prioritas 2)*
3. **Manajemen memori modern** — `new`/`delete`, smart pointer (`unique_ptr`, `shared_ptr`), RAII
4. **Struktur Data** — linked list, stack, queue, tree, hash table, graph *(implementasi sendiri dari nol)*
5. **Algoritma** — sorting (bubble, insertion, merge, quick), searching, Big-O analysis
6. **Modern C++ (C++17/20)** — lambda, structured binding, `optional`, `variant`
7. **Praktik kompetitif** — HackerRank → LeetCode → Codeforces

> Sumber rekomendasi: learncpp.com (OOP & STL), GeeksforGeeks DSA + Open Data Structures (struktur data), VisuAlgo (visualisasi).

---

## LAMPIRAN: KESALAHAN UMUM PEMULA C++ (CHEAT SHEET DEBUGGING)

| Gejala | Penyebab paling umum | Solusi |
|---|---|---|
| `expected ';'` | lupa titik koma | lihat baris sebelum error |
| `'cout' was not declared` | lupa `#include <iostream>` atau `std::` | tambahkan include / pakai `std::cout` |
| `undefined reference to ...` | fungsi dideklarasikan tapi tidak diimplementasikan/linker | implementasikan atau sertakan `.cpp` saat compile |
| Program langsung menutup | tidak ada jeda di akhir | jalankan lewat terminal, bukan double-click |
| Loop tidak berhenti | kondisi tidak pernah false | cek variabel penambah (`++i`) |
| Hasil bagi selalu 0 / bulat | integer division | konversi salah satu operand ke double |
| `segmentation fault` | dereference pointer null/out-of-bounds array | cek pointer (`nullptr`), cek batas index |
| Nilai tidak berubah setelah dipanggil fungsi | pass by value | pakai parameter reference `&` |
| `getline` terlewati setelah `cin >>` | sisa `\n` di buffer | panggil `cin.ignore()` |
| Output acak saat akses array | index di luar batas | loop sampai `size - 1`, gunakan `.at()` |

**Selesai — Modul 0–13. Materi Level Dasar website siap dijadikan konten.**
