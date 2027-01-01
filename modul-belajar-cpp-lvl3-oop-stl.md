# MODUL BELAJAR C++ LEVEL 3 — OOP & STANDARD TEMPLATE LIBRARY (STL)

> **Laporan materi belajar C++ berbahasa Indonesia — Level 3**
> Disusun sebagai data konten untuk website belajar C++ (Milik Fahmi)
> Kelanjutan dari: "Modul Belajar C++ Lengkap — Dasar hingga Pra-Menengah" (Modul 0–13)
> Referensi utama: learncpp.com (Bab 14, 15, 21, 24, 25, 16, 17, 19, 22, 26, 27), GeeksforGeeks STL, diverifikasi dengan kompilasi g++ -std=c++17 -Wall
> Cakupan: Modul 14–22. Materi Struktur Data & Algoritma menyusul di Level 4.

---

## DAFTAR ISI

- Modul 14: Pengenalan Class & OOP
- Modul 15: Constructor, Destructor & Object Lifecycle
- Modul 16: Class Lanjutan (Header File, Static, Friend, Class Template)
- Modul 17: Operator Overloading
- Modul 18: Inheritance & Polymorphism
- Modul 19: Vector & Dynamic Arrays
- Modul 20: STL Containers (Map, Set, Stack, Queue)
- Modul 21: Dynamic Memory & Smart Pointers
- Modul 22: Template & Exception (Pendalaman)

---

# MODUL 14: PENGENALAN CLASS & OOP

## 14.1 Dari Struct ke Class: Loncatan Paradigma

Di Modul 9 kamu sudah mengenal struct — kumpulan data yang berhubungan. Struct punya kelemahan: **data terbuka untuk siapa saja** dan tidak punya "perilaku". Akibatnya, aturan bisnis (misal "IPK tidak boleh lebih dari 4.0") tersebar di mana-mana dan mudah dilanggar.

**OOP (Object-Oriented Programming)** menjawabnya: gabungkan **data (atribut)** dan **fungsi yang mengoperasikan data itu (method/behavior)** dalam satu paket bernama **class**, lalu kendalikan siapa yang boleh mengakses apa.

Tiga pilar OOP yang akan kamu kuasai di Level ini:

| Pilar | Arti | Modul |
|---|---|---|
| **Encapsulation** | data disembunyikan, akses lewat "pintu resmi" | Modul 14 |
| **Inheritance** | class baru mewarisi class yang sudah ada | Modul 18 |
| **Polymorphism** | satu perintah, perilaku berbeda tergantung object | Modul 18 |

## 14.2 Definisi Class dan Member Function

```cpp
#include <iostream>
#include <string>

class Mahasiswa {
// bagian private: data yang disembunyikan dari luar
private:
    std::string nama;
    double ipk;

// bagian public: "pintu resmi" untuk mengakses class
public:
    void setData(std::string n, double i) {
        nama = n;
        ipk  = i;
    }

    void tampilkan() {
        std::cout << "Nama: " << nama << " | IPK: " << ipk << '\n';
    }
};

int main() {
    Mahasiswa m;          // membuat object (instance) dari class
    m.setData("Fahmi", 3.75);
    m.tampilkan();
    // m.nama = "Hacker";  // ERROR: nama adalah private, tak bisa diakses dari luar
    return 0;
}
```

Vocabulary penting:
- **class** = cetak biru (blueprint); **object/instance** = hasil jadi dari cetak biru itu
- **member variable / field** = data di dalam class (`nama`, `ipk`)
- **member function / method** = fungsi di dalam class (`setData`, `tampilkan`)
- `m.setData(...)` = memanggil method **pada object m** — method itu membaca variabel milik m sendiri

## 14.3 Access Specifiers: public dan private

- `private:` — hanya bisa diakses dari **dalam class itu sendiri**. Konvensi: **semua member variable dibuat private**.
- `public:` — bisa diakses dari luar. Berisi method-method yang jadi antarmuka class.
- Di dalam `class`, member **default-nya private**; di `struct`, default-nya public. Itulah satu-satunya perbedaan `struct` dan `class` di C++ — pakai `struct` untuk kumpulan data terbuka, `class` saat ada perilaku & perlindungan.

## 14.4 Encapsulation: Getter dan Setter

Karena data private, luar mengaksesnya lewat **getter** (ambil nilai) dan **setter** (ubah nilai) — dan di sinilah letak kekuatannya: setter bisa **memvalidasi**:

```cpp
#include <iostream>
#include <string>

class Mahasiswa {
private:
    std::string nama;
    double ipk;

public:
    void setNama(std::string n) { nama = n; }
    std::string getNama() const { return nama; }      // const method (lihat 14.5)

    void setIpk(double i) {
        if (i >= 0.0 && i <= 4.0)                     // validasi di satu tempat!
            ipk = i;
        else
            std::cout << "IPK tidak valid (0.0 - 4.0)\n";
    }
    double getIpk() const { return ipk; }
};

int main() {
    Mahasiswa m;
    m.setNama("Fahmi");
    m.setIpk(5.5);        // ditolak oleh validasi
    m.setIpk(3.75);       // diterima
    std::cout << m.getNama() << ": " << m.getIpk() << '\n';
    return 0;
}
```

Pertanyaan yang wajar muncul: "kenapa ribet pakai getter/setter kalau cuma balikin nilai?" Jawabannya: **kendali**. Kalau besok aturan berubah (misal IPK boleh 5.0 di sistem kampus berbeda, atau perlu log tiap perubahan), kamu cukup ubah di setter — tidak perlu buru-buru semua kode yang menyentuh data itu.

## 14.5 const Member Function

Method yang **tidak mengubah** member variable mana pun sebaiknya ditandai `const`:

```cpp
double getIpk() const { return ipk; }   // janji: method ini tidak mengubah object
```

Manfaatnya: object `const` hanya boleh memanggil method `const`, dan compiler ikut menjaga janji itu (kalau kamu tak sengaja mengubah data di getter, compiler yang mencegat). Kebiasaan menandai `const` di method baca adalah ciri kode C++ yang rapi.

## 14.6 Studi Kasus Mini: Akun Bank

Studi kasus klasik yang memperlihatkan mengapa encapsulation penting — **saldo tidak boleh diubah sembarangan, hanya lewat setor/tarik**:

```cpp
#include <iostream>
#include <string>

class AkunBank {
private:
    std::string pemilik;
    double saldo;

public:
    AkunBank(std::string nama, double saldoAwal)
        : pemilik(nama), saldo(saldoAwal) {}    // constructor (dibahas Modul 15)

    void setor(double jumlah) {
        if (jumlah > 0) saldo += jumlah;
    }

    bool tarik(double jumlah) {
        if (jumlah > 0 && jumlah <= saldo) {
            saldo -= jumlah;
            return true;
        }
        return false;
    }

    double getSaldo() const { return saldo; }
};

int main() {
    AkunBank akun("Fahmi", 100000);
    akun.setor(50000);
    if (!akun.tarik(200000))
        std::cout << "Saldo tidak cukup!\n";
    std::cout << "Saldo: " << akun.getSaldo() << '\n';   // 150000
    return 0;
}
```

Perhatikan: tidak ada cara untuk melakukan `akun.saldo = -999999;` — bug semacam itu **tidak mungkin terjadi** karena data disembunyikan. Inilah encapsulation bekerja dalam praktik.

---

# MODUL 15: CONSTRUCTOR, DESTRUCTOR & OBJECT LIFECYCLE

## 15.1 Constructor: Fungsi "Lahir" Object

Constructor = method istimewa yang **otomatis dipanggil saat object dibuat**. Tugasnya: memastikan object lahir dalam keadaan valid. Cirinya: **namanya sama dengan nama class, tanpa tipe kembalian**.

```cpp
#include <iostream>
#include <string>

class Titik {
private:
    int x, y;

public:
    Titik(int px, int py) {      // constructor berparameter
        x = px;
        y = py;
    }
    int getX() const { return x; }
    int getY() const { return y; }
};

int main() {
    Titik t(3, 5);               // constructor dipanggil otomatis
    std::cout << t.getX() << ',' << t.getY() << '\n';   // 3,5
    return 0;
}
```

Object sekarang **tidak mungkin ada tanpa x dan y terisi** — berbeda dengan struct, yang bisa lahir kosong.

## 15.2 Member Initializer List

Cara penulisan constructor yang lebih idiomatik (dan untuk tipe non-trivial lebih efisien): inisialisasi langsung setelah `:` sebelum body:

```cpp
class Titik {
private:
    int x, y;
public:
    Titik(int px, int py) : x(px), y(py) {}   // : x(px), y(py) = initializer list
};
```

Aturan: **urutan inisialisasi mengikuti urutan deklarasi member**, bukan urutan di list — jadi selalu samakan urutan keduanya untuk menghindari kebingungan.

## 15.3 Default Constructor

Constructor tanpa parameter — dipanggil saat object dibuat tanpa argumen:

```cpp
class Pesan {
private:
    std::string isi;
public:
    Pesan() : isi("(kosong)") {}        // default constructor
    Pesan(std::string s) : isi(s) {}    // overload constructor — boleh, sama seperti fungsi
};

Pesan a;             // default constructor
Pesan b("Halo");     // versi berparameter
```

⚠️ **Jebakan klasik**: jika kamu mendefinisikan constructor berparameter, compiler **tidak lagi** membuat default constructor otomatis. `Pesan a;` jadi error. Solusi: definisikan default constructor sendiri, atau tulis `Pesan() = default;` (C++11).

## 15.4 Delegating Constructor

Constructor boleh memanggil constructor lain — menghindari duplikasi logika inisialisasi:

```cpp
class Lampu {
private:
    int kecerahan;
public:
    Lampu(int k) : kecerahan(k) {}
    Lampu() : Lampu(50) {}              // delegasi: nilai default 50
};
```

## 15.5 Copy Constructor

Constructor yang membuat object baru **dari object lain yang sudah ada**. Signature khasnya: parameter `const T&`:

```cpp
#include <iostream>
#include <string>

class Pesan {
private:
    std::string isi;
public:
    Pesan(std::string s) : isi(s) {}

    Pesan(const Pesan& lain) : isi(lain.isi + " (salinan)") {   // copy constructor
        std::cout << "Object disalin!\n";
    }

    std::string getIsi() const { return isi; }
};

int main() {
    Pesan a("Halo");
    Pesan b = a;               // copy constructor dipanggil
    std::cout << b.getIsi() << '\n';   // Halo (salinan)
    return 0;
}
```

Jika tidak ditulis, compiler membuatnya otomatis (menyalin semua member satu per satu — *shallow copy*). Kenapa penting menulis sendiri? Saat class memegang **memori dinamis** (pointer), salinan otomatis akan menyalin alamatnya, bukan isinya — dua object menunjuk memori yang sama → bencana saat dihapus (dibahas di Modul 21).

Copy constructor dipanggil saat: (1) inisialisasi `Pesan b = a;`, (2) pass by value ke fungsi, (3) return by value. (Inilah kenapa pass by `const&` lebih hemat.)

## 15.6 Destructor: Fungsi "Meninggal" Object

Destructor = method istimewa yang **otomatis dipanggil saat object hancur** (keluar scope, atau di-`delete`). Nama: `~NamaClass`, tanpa parameter, tanpa kembalian.

```cpp
#include <iostream>

class Pelacak {
public:
    Pelacak()  { std::cout << "Object lahir\n"; }
    ~Pelacak() { std::cout << "Object hancur\n"; }
};

void contoh() {
    Pelacak p;             // lahir
    std::cout << "Sedang bekerja\n";
}                          // scope selesai → destructor otomatis

int main() {
    contoh();
    std::cout << "main selesai\n";
    return 0;
}
// Output:
// Object lahir
// Sedang bekerja
// Object hancur
// main selesai
```

Urutan hancur: **kebalikan dari urutan lahir** (object terakhir dibuat, hancur duluan — seperti tumpukan piring).

Destructor sehari-hari jarang ditulis untuk class sederhana, tapi **wajib** saat class memegang resource (memori `new`, file, koneksi) — tempat merapikannya. Ini prinsip bernama **RAII**: *Resource Acquisition Is Initialization* — "ambil resource saat lahir, lepaskan saat hancur", sehingga resource tidak pernah bocor meski ada error di tengah jalan.

## 15.7 The `this` Pointer

Di dalam method, `this` = pointer ke object pemanggil. Sering tak perlu ditulis (anggota disebut namanya saja), tapi berguna saat nama bertabrakan atau butuh object-nya sendiri:

```cpp
class Siswa {
private:
    std::string nama;
public:
    void setNama(std::string nama) {
        this->nama = nama;    // this->nama = member; nama = parameter (bukan member)
    }
};
```

Tanpa `this->`, assignment `nama = nama;` mengisi parameter dengan dirinya sendiri — member tak tersentuh. Ini bug klasik pemula, dan `this->` adalah penyelesainnya.

## 15.8 Object Lifecycle: Ringkasan Siklus Hidup

```
Deklarasi object  →  constructor dipanggil
    dipakai...    →  method dipanggil sesuai kebutuhan
Keluar scope      →  destructor dipanggil (otomatis, kebalikan urutan pembuatan)
```

Tabel kapan constructor mana dipanggil:

| Kejadian | Yang dipanggil |
|---|---|
| `AkunBank a("Fahmi", 100000);` | constructor berparameter |
| `AkunBank a;` | default constructor |
| `AkunBank b = a;` | copy constructor |
| object keluar scope / `delete` | destructor |

---

# MODUL 16: CLASS LANJUTAN (HEADER FILE, STATIC, FRIEND, CLASS TEMPLATE)

## 16.1 Class dalam Header File

Saat class dipakai di banyak file, pisahkan seperti CRUD multi-file di Modul 11: **deklarasi class di `.h`, implementasi method di `.cpp`**. Di luar class, penamaan method pakai *scope resolution operator* `::`:

**mhs.h**
```cpp
#ifndef MHS_H
#define MHS_H

#include <string>

class Mahasiswa {
private:
    std::string nama;
    double ipk;

public:
    Mahasiswa(std::string n, double i);     // prototipe saja
    void tampilkan() const;
};

#endif
```

**mhs.cpp**
```cpp
#include "mhs.h"
#include <iostream>

// NamaClass::namaMethod — "method ini milik class ini"
Mahasiswa::Mahasiswa(std::string n, double i) : nama(n), ipk(i) {}

void Mahasiswa::tampilkan() const {
    std::cout << nama << " — " << ipk << '\n';
}
```

**main.cpp**
```cpp
#include "mhs.h"

int main() {
    Mahasiswa m("Fahmi", 3.75);
    m.tampilkan();
    return 0;
}
```

Compile: `g++ main.cpp mhs.cpp -o program`. Aturan praktis: deklarasi class dan method boleh di header, tapi **definisi yang panjang taruh di `.cpp`** agar header tetap bersih dan cepat dikompilasi.

## 16.2 Static Member: Milik Class, Bukan Milik Object

`static` pada member berarti data itu **dibagi semua object** dari class tersebut — "properti class", bukan properti tiap object:

```cpp
#include <iostream>
#include <string>

class Mahasiswa {
private:
    std::string nama;
    static int jumlahSiswa;         // satu untuk SEMUA object

public:
    Mahasiswa(std::string n) : nama(n) { ++jumlahSiswa; }
    ~Mahasiswa() { --jumlahSiswa; }

    static int getJumlah() { return jumlahSiswa; }   // static member function
};

int Mahasiswa::jumlahSiswa = 0;     // WAJIB: definisi di luar class (satu kali)

int main() {
    Mahasiswa a("A"), b("B"), c("C");
    std::cout << Mahasiswa::getJumlah() << '\n';    // 3 — dipanggil via class
    return 0;
}
```

Pola pemakaian nyata: penghitung object, konstanta bersama, konfigurasi global yang dijamin satu-satunya. Catatan: static member function **tidak punya `this`** — ia tidak beroperasi pada object tertentu.

## 16.3 Friend Function: "Teman" yang Boleh Melihat Privasi

`friend` = fungsi/ class luar yang diberi izin khusus mengakses member private. Dipakai untuk kasus di mana operasi "bukan milik satu object" (contoh klasik: operator overloading yang operand kirinya bukan object class kita — Modul 17):

```cpp
#include <iostream>

class Kotak {
private:
    double panjang;
public:
    Kotak(double p) : panjang(p) {}

    friend double luasTotal(const Kotak& a, const Kotak& b);   // deklarasi friend
};

double luasTotal(const Kotak& a, const Kotak& b) {    // fungsi biasa, di luar class
    return a.panjang + b.panjang;    // boleh akses private karena friend!
}

int main() {
    Kotak k1(3.0), k2(4.0);
    std::cout << luasTotal(k1, k2) << '\n';   // 7
    return 0;
}
```

Kaidah: friend melonggarkan encapsulation — pakai hemat dan dengan alasan jelas, bukan jalan pintas.

## 16.4 Class Template

Di Modul 13 kamu kenal template fungsi. Template juga bisa dipasang pada class — inti dari STL (Modul 19–20): `std::vector<int>` itu class template yang diisi tipe `int`:

```cpp
#include <iostream>

template <typename T>
class Kotak {
private:
    T isi;
public:
    Kotak(T i) : isi(i) {}
    T getIsi() const { return isi; }
};

int main() {
    Kotak<int>    k1(42);
    Kotak<std::string> k2("data");
    std::cout << k1.getIsi() << '\n';       // 42
    std::cout << k2.getIsi() << '\n';       // data
    return 0;
}
```

Template class di pekerjaan nyata ditulis **seluruhnya di header** (definisi harus terlihat compiler saat instansiasi) — itu bedanya dengan class biasa.

## 16.5 Composition: Class di dalam Class

Composition = object milik class lain sebagai member (kamu sudah kenal versi struct-nya, "nesting struct", di Modul 9). Ini relasi **"has-a"** — Mahasiswa *punya* TanggalLahir; berbeda dengan inheritance (Modul 18) yang relasinya "is-a":

```cpp
#include <iostream>
#include <string>

class Tanggal {
private:
    int hari, bulan, tahun;
public:
    Tanggal(int h, int b, int t) : hari(h), bulan(b), tahun(t) {}
    int getTahun() const { return tahun; }
};

class Mahasiswa {
private:
    std::string nama;
    Tanggal lahir;                     // composition: Mahasiswa HAS-A Tanggal
public:
    Mahasiswa(std::string n, int h, int b, int t)
        : nama(n), lahir(h, b, t) {}   // member object diinisialisasi di list
    int usiaSaat(int tahunSekarang) const {
        return tahunSekarang - lahir.getTahun();
    }
};

int main() {
    Mahasiswa m("Fahmi", 15, 6, 2005);
    std::cout << "Usia 2026: " << m.usiaSaat(2026) << '\n';   // 21
    return 0;
}
```

Pemilihan relasi adalah keputusan desain inti OOP: **"punya" → composition; "adalah jenis dari" → inheritance**. Salah pilih (misal membuat `Mobil extends Mesin`) adalah kesalahan desain yang paling sering terjadi.

---

# MODUL 17: OPERATOR OVERLOADING

## 17.1 Konsep

Operator overloading = memberi **arti operator bawaan** (`+`, `==`, `<<`, `++`, `[]`) untuk tipe buatanmu sendiri. Tujuannya: kode memakai class terasa seperti tipe bawaan — `pecahan1 + pecahan2` jauh lebih terbaca daripada `pecahan1.tambah(pecahan2)`.

Aturan main: boleh men-*overload* hampir semua operator, **tidak boleh menciptakan operator baru**, dan **arti baru harus masuk akal** (semantiknya konsisten: `+` sebaiknya "menambah/menggabungkan", bukan menghapus).

## 17.2 Studi Kasus Utuh: Class Pecahan

```cpp
#include <iostream>

class Pecahan {
private:
    int pembilang;   // atas
    int penyebut;    // bawah

public:
    Pecahan(int p, int q) : pembilang(p), penyebut(q) {}

    // operator + : versi member function
    Pecahan operator+(const Pecahan& lain) const {
        return Pecahan(pembilang * lain.penyebut + lain.pembilang * penyebut,
                       penyebut * lain.penyebut);
    }

    // operator == : perbandingan
    bool operator==(const Pecahan& lain) const {
        return pembilang * lain.penyebut == lain.pembilang * penyebut;
    }

    void tampilkan() const {
        std::cout << pembilang << '/' << penyebut << '\n';
    }
};

int main() {
    Pecahan a(1, 2), b(1, 4);
    Pecahan c = a + b;            // sama seperti a.operator+(b)
    c.tampilkan();                // 6/8

    if (c == Pecahan(3, 4))
        std::cout << "6/8 sama dengan 3/4\n";   // true — nilai yang sama
    return 0;
}
```

Pola yang perlu dilihat: parameter dan kembalian `const&` (hindari salinan), method ditandai `const` karena operasi tidak mengubah `this`.

## 17.3 Operator << untuk Mencetak (Perlu Friend)

`std::cout << pecahan` punya masalah: operand kiri (`cout`) bertipe `ostream`, bukan `Pecahan` — jadi operator ini **tidak bisa ditulis sebagai member** class Pecahan. Solusinya: fungsi bebas + `friend`:

```cpp
#include <iostream>

class Pecahan {
private:
    int atas, bawah;
public:
    Pecahan(int a, int b) : atas(a), bawah(b) {}

    friend std::ostream& operator<<(std::ostream& out, const Pecahan& p);
};

// out dikembalikan sebagai reference agar bisa di-chain: cout << a << b
std::ostream& operator<<(std::ostream& out, const Pecahan& p) {
    out << p.atas << '/' << p.bawah;
    return out;
}

int main() {
    Pecahan p(3, 4);
    std::cout << "Nilai: " << p << " dan " << Pecahan(1, 2) << '\n';
    return 0;
}
```

Pola `operator<<` ini **wajib hafal** — setiap class yang layak dicetak memakai bentuk yang persis sama.

## 17.4 Operator Lain yang Sering Di-overload

```cpp
// operator unary - : menegatifkan
Pecahan operator-() const { return Pecahan(-atas, bawah); }

// operator ++ : increment (prefix)
Pecahan& operator++() { ++atas; return *this; }        // kembalikan diri sendiri lewat this

// operator [] : subscript (akses seperti array) — untuk class "mirip kontainer"
// operator ++(int) : versi postfix — parameter int hanyalah penanda
Pecahan operator++(int) { Pecahan tmp = *this; ++atas; return tmp; }
```

Idiom yang berulang: operator yang mengembalikan `*this` (via `this` pointer — Modul 15) memungkinkan chaining (`cout << a << b`, `a = b = c`).

## 17.5 Shallow vs Deep Copy (Alasan Penting Overload Assignment)

Compiler-generated copy/assignment menyalin **member demi member** (shallow copy). Untuk class yang memegang pointer ke memori dinamis, itu menyalin *alamat* — dua object menunjuk satu memori yang sama:

```cpp
// shallow copy (bahaya): pointer disalin, memori asli TIDAK diduplikasi
// a.ptr dan b.ptr menunjuk satu buffer yang sama → dobel delete = crash

// deep copy: alokasi buffer baru lalu salin ISINYA — harus ditulis sendiri
// di copy constructor dan operator=
```

Solusi modern lebih bijak: jangan pegang pointer mentah — pakai `std::vector` atau smart pointer (Modul 21) sehingga penyalinan otomatis benar. Overload `operator=` sendiri hanya perlu saat memang mengelola memori mentah.

---

# MODUL 18: INHERITANCE & POLYMORPHISM

## 18.1 Konsep "Is-A"

Inheritance = class baru (**derived/child**) mewarisi member class yang sudah ada (**base/parent**). Relasi yang benar adalah "is-a": `Kucing` adalah `Hewan`; `Manajer` adalah `Karyawan`. Manfaatnya: kode umum ditulis sekali di parent, khusus di child.

## 18.2 Inheritance Dasar

```cpp
#include <iostream>
#include <string>

class Hewan {                          // base class
protected:                             // protected: terlihat oleh derived, tersembunyi dari luar
    std::string nama;

public:
    Hewan(std::string n) : nama(n) {}
    void makan() const { std::cout << nama << " sedang makan\n"; }
};

class Kucing : public Hewan {          // derived class: "Kucing adalah Hewan"
public:
    Kucing(std::string n) : Hewan(n) {}    // panggil constructor parent di initializer list

    void mengeong() const {            // tambahan perilaku khusus
        std::cout << nama << " mengeong: Meong!\n";   // nama terlihat karena protected
    }
};

int main() {
    Kucing k("Belang");
    k.makan();       // diwarisi dari Hewan — gratis!
    k.mengeong();    // milik Kucing sendiri
    return 0;
}
```

Tiga access specifier dalam konteks inheritance:

| Specifier | Terlihat oleh | Termasuk derived? |
|---|---|---|
| `private` | class itu sendiri | ❌ (tersembunyi dari derived) |
| `protected` | class itu + derived | ✅ |
| `public` | semua | ✅ |

## 18.3 Urutan Konstruksi & Constructor Derived

Saat object derived dibuat: **constructor parent jalan dulu, baru constructor child**. Destructor berlaku sebaliknya. Child wajib "menyerahkan" data parent ke constructor parent:

```cpp
Kucing(std::string n) : Hewan(n) {}    // ✅ benar
// Jika tidak ditulis: compiler memanggil default constructor parent —
// dan jika parent tidak punya default constructor, ERROR compile.
```

## 18.4 Overriding: Menimpa Perilaku

Derived boleh **mendefinisikan ulang** method parent (dengan signature sama). Tanpa `virtual`, pemanggilan lewat pointer parent **tetap memakai versi parent** — di sinilah polymorphism belum terjadi:

```cpp
#include <iostream>
#include <string>

class Hewan {
protected:
    std::string nama;
public:
    Hewan(std::string n) : nama(n) {}

    void suara() const { std::cout << nama << " mengeluarkan suara\n"; }   // non-virtual
};

class Kucing : public Hewan {
public:
    Kucing(std::string n) : Hewan(n) {}
    void suara() const { std::cout << nama << ": Meong!\n"; }              // hiding, bukan polymorphism
};

int main() {
    Kucing k("Belang");
    k.suara();                       // versi Kucing (pemanggilan langsung)
    Hewan& h = k;                    // reference bertipe Hewan, menunjuk object Kucing
    h.suara();                       // ❌ versi HEWAN! — method dipilih saat compile
    return 0;
}
```

Output `h.suara()` adalah "mengeluarkan suara" — bukan yang diharapkan. Ini bukan bug, ini perilaku *static binding*: compiler memilih method **berdasarkan tipe variabel**, bukan object aslinya.

## 18.5 Virtual Function: Jantung Polymorphism

Tambahkan `virtual` pada method parent — pemilihan method berpindah ke **runtime** (*dynamic binding*): yang dipakai adalah versi milik **object aslinya**:

```cpp
#include <iostream>
#include <string>
#include <memory>      // untuk unique_ptr (dibahas Modul 21)

class Hewan {
protected:
    std::string nama;
public:
    Hewan(std::string n) : nama(n) {}
    virtual ~Hewan() = default;              // virtual destructor — LIHAT 18.6!

    virtual void suara() const { std::cout << nama << " bersuara\n"; }
};

class Kucing : public Hewan {
public:
    Kucing(std::string n) : Hewan(n) {}
    void suara() const override { std::cout << nama << ": Meong!\n"; }   // override = cek compiler
};

class Anjing : public Hewan {
public:
    Anjing(std::string n) : Hewan(n) {}
    void suara() const override { std::cout << nama << ": Guk!\n"; }
};

int main() {
    std::unique_ptr<Hewan> h1 = std::make_unique<Kucing>("Belang");
    std::unique_ptr<Hewan> h2 = std::make_unique<Anjing>("Dobi");

    h1->suara();    // Meong! — method dipilih sesuai OBJECT aslinya
    h2->suara();    // Guk!
    return 0;
}
```

Ini **polymorphism**: satu perintah `h->suara()`, hasilnya sesuai jenis object sebenarnya. Secara teknis di belakangnya ada *virtual table* (tabel pemetaan method per class). Konsekuensi biaya: ada sedikit overhead — tapi manfaat desainnya jauh lebih besar untuk aplikasi nyata.

Kata kunci `override` (C++11) pada method child adalah pengaman: compiler menegur jika ternyata signature tidak persis sama dengan parent (typo nama, beda parameter, lupa `const`). **Selalu tulis `override`.**

## 18.6 Virtual Destructor — Wajib untuk Class Parent Polymorphic

Saat menghapus object child lewat pointer parent, tanpa `virtual` destructor hanya **destructor parent** yang dijalankan — resource milik child bocor:

```cpp
class Hewan {
public:
    virtual ~Hewan() {}     // destructor virtual → delete lewat pointer parent AMAN
};
```

Aturan penulisan kode profesional: **class yang punya virtual function wajib punya virtual destructor.**

## 18.7 Pure Virtual & Abstract Class

Kadang parent hanya ingin **mewajibkan** anak punya method tertentu, tanpa punya implementasi sendiri. Method tanpa isi (`= 0`) disebut *pure virtual*; class yang memilikinya jadi **abstract class** — tidak bisa dibuat object-nya:

```cpp
#include <iostream>
#include <memory>
#include <string>

class Bentuk {                              // abstract class
public:
    virtual double luas() const = 0;        // pure virtual: WAJIB dioverride anak
    virtual ~Bentuk() = default;

    void tampilkan() const {                // method normal tetap boleh ada
        std::cout << "Luas: " << luas() << '\n';
    }
};

class Persegi : public Bentuk {
private:
    double sisi;
public:
    Persegi(double s) : sisi(s) {}
    double luas() const override { return sisi * sisi; }
};

class Lingkaran : public Bentuk {
private:
    double r;
public:
    Lingkaran(double radius) : r(radius) {}
    double luas() const override { return 3.14159 * r * r; }
};

int main() {
    // Bentuk b;                  // ERROR: abstract class tidak bisa diinstansiasi
    Persegi p(4.0);
    Lingkaran c(7.0);
    p.tampilkan();              // 16
    c.tampilkan();              // 153.9...
    return 0;
}
```

Polenya kini makin terasa: `tampilkan()` di parent memanggil `luas()` yang belum diketahui isinya — dan tetap bekerja untuk semua anak yang datang kemudian. Pola "program umum + perilaku khusus per child" inilah alasan OOP diciptakan.

## 18.8 Object Slicing (Jebakan!)

Meng-copy object child ke variabel bertipe parent **memotong bagian child-nya**:

```cpp
Kucing k("A");
Hewan h = k;    // slicing! h hanya memuat bagian "Hewan" milik k — bagian Kucing hilang
```

Karena itu, polymorphism **harus lewat pointer atau reference** (`Hewan& h = k;`, `Hewan* h = &k;`), bukan copy. Pakai container of pointers/smart pointers (Modul 21) untuk koleksi beraneka jenis.

## 18.9 Studi Kasus Mini: Payroll Karyawan

Menyatukan inheritance + polymorphism dalam program utuh:

```cpp
#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Karyawan {                                  // abstract: basis semua tipe karyawan
protected:
    std::string nama;
public:
    Karyawan(std::string n) : nama(n) {}
    virtual ~Karyawan() = default;
    virtual double hitungGaji() const = 0;        // tiap jenis menghitung beda
    virtual void info() const {
        std::cout << nama << " — gaji: " << hitungGaji() << '\n';
    }
};

class Staf : public Karyawan {
private:
    double gajiBulanan;
public:
    Staf(std::string n, double g) : Karyawan(n), gajiBulanan(g) {}
    double hitungGaji() const override { return gajiBulanan; }
};

class Freelance : public Karyawan {
private:
    double tarifJam;
    int    jamKerja;
public:
    Freelance(std::string n, double t, int j) : Karyawan(n), tarifJam(t), jamKerja(j) {}
    double hitungGaji() const override { return tarifJam * jamKerja; }
};

int main() {
    std::vector<std::unique_ptr<Karyawan>> tim;
    tim.push_back(std::make_unique<Staf>("Fahmi", 5000000));
    tim.push_back(std::make_unique<Freelance>("Budi", 75000, 40));

    double total = 0;
    for (const auto& k : tim) {       // satu loop, perilaku berbeda — polymorphism!
        k->info();
        total += k->hitungGaji();
    }
    std::cout << "Total payroll: " << total << '\n';
    return 0;
}
```

Perhatikan daya tariknya: menambah jenis karyawan baru (misal `Magang`) **tidak menyentuh loop main sama sekali** — cukup buat class baru dengan override. Inilah kode yang tumbuh tanpa membusuk.

---

# MODUL 19: VECTOR & DYNAMIC ARRAYS

## 19.1 Kenapa Vector adalah "Array yang Benar"

`std::vector` (header `<vector>`) = array yang **ukurannya bisa tumbuh sendiri** dan **tahu ukurannya sendiri**. Semua program nyata memakai vector, bukan array mentah. Selisihnya dengan array dasar (Modul 7):

| Aspek | Array mentah | `std::vector` |
|---|---|---|
| Ukuran | tetap sejak deklarasi | dinamis (tumbuh/menyusut) |
| Tahu ukuran sendiri | ❌ (hitung manual) | ✅ `.size()` |
| Out-of-bounds | tidak terdeteksi (crash acak) | `.at()` melempar exception |
| Pass ke fungsi | ribet (pointer+ukuran) | tinggal `const vector<int>&` |

## 19.2 Operasi Dasar

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> nilai = {80, 75, 90};   // bisa langsung diisi initializer list

    nilai.push_back(100);                    // tambah di belakang
    nilai.push_back(60);

    std::cout << nilai.size() << '\n';       // 5
    std::cout << nilai[0] << '\n';           // 80  (cepat, TIDAK dicek batas)
    std::cout << nilai.at(0) << '\n';        // 80  (lebih lambat, TERCEK batas → aman)

    nilai[1] = 77;                           // ubah elemen
    nilai.pop_back();                        // hapus elemen terakhir
    std::cout << nilai.back() << '\n';       // 90  (elemen terakhir sekarang)
    std::cout << nilai.front() << '\n';      // 80  (elemen pertama)

    std::cout << (nilai.empty() ? "kosong" : "ada isi") << '\n';
    return 0;
}
```

Konvensi penulisan kode aman: pakai `[]` di loop ketika index sudah dijamin benar; pakai `.at()` saat index berasal dari input user/eksternal.

## 19.3 Looping Vector

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {10, 20, 30};

    // 1. range-based for — pilihan utama
    for (int x : v) std::cout << x << ' ';
    std::cout << '\n';

    // 2. dengan index — saat butuh posisi
    for (size_t i = 0; i < v.size(); ++i)    // size() bertipe unsigned → pakai size_t
        std::cout << i << '=' << v[i] << ' ';
    std::cout << '\n';

    // 3. ubah isi: pakai reference (&), bukan salinan!
    for (int& x : v) x *= 2;

    // 4. baca saja besar: const reference
    for (const int& x : v) std::cout << x << ' ';
    std::cout << '\n';
    return 0;
}
```

Kesalahan umum: `for (int x : v) x = 5;` — mengubah **salinan**, vector asli tak tersentuh. Ingin mengubah asli → pakai `int&`.

## 19.4 Size vs Capacity (Cara Vector Bertumbuh)

`capacity()` = kapasitas memori yang sudah dialokasi; `size()` = elemen terpakai. Saat `push_back` melewati capacity, vector **memindahkan seluruh isi ke blok memori baru** yang lebih besar — itu mahal kalau terjadi berulang-ulang:

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v;
    v.reserve(1000);              // siapkan kapasitas sekaligus (optimasi)
    for (int i = 0; i < 1000; ++i) v.push_back(i);
    std::cout << v.size() << " elemen, capacity " << v.capacity() << '\n';
    return 0;
}
```

`v.resize(n)` juga menambah/mengurangi size langsung (elemen baru diisi default) — bedakan dengan `reserve` yang hanya menyiapkan memori.

## 19.5 Insert, Erase & Kelemahan Vector

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {1, 2, 3, 4, 5};

    v.insert(v.begin() + 2, 99);     // sisipkan 99 di index 2 → {1,2,99,3,4,5}
    v.erase(v.begin() + 1);          // hapus index 1 → {1,99,3,4,5}

    for (int x : v) std::cout << x << ' ';
    std::cout << '\n';
    return 0;
}
```

⚠️ Kelemahan struktural: sisip/hapus **di tengah** mahal (semua elemen setelahnya digeser — O(n)). Kalau aplikasimu banyak sisip/hapus di tengah, pertimbangkan `std::list` (linked list — datang di Level 4). Sisip di belakang (`push_back`) selalu cepat — itu kasus 90% pemakaian.

## 19.6 Vector of Objects & Refactor CRUD

Vector menggantikan array dalam CRUD Modul 11 — sekarang dengan class (Modul 14):

```cpp
#include <iostream>
#include <string>
#include <vector>

class Tugas {
private:
    std::string judul;
    bool selesai;
public:
    Tugas(std::string j) : judul(j), selesai(false) {}
    void tandaiSelesai() { selesai = true; }
    friend std::ostream& operator<<(std::ostream& out, const Tugas& t) {
        return out << '[' << (t.selesai ? "x" : " ") << "] " << t.judul;
    }
};

int main() {
    std::vector<Tugas> daftar;               // "database" — tumbuh tanpa batas ukuran awal
    daftar.push_back(Tugas("Belajar OOP"));
    daftar.push_back(Tugas("Bikin website"));
    daftar[0].tandaiSelesai();

    for (size_t i = 0; i < daftar.size(); ++i)
        std::cout << i + 1 << ". " << daftar[i] << '\n';
    return 0;
}
```

Bandingkan dengan versi CRUD Level Dasar: tanpa batas kapasitas, tanpa salin data antar array, class menjamin status `selesai` hanya berubah lewat method resmi.

## 19.7 Vector 2D

```cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> matriks = {
        {1, 2, 3},
        {4, 5, 6}
    };
    for (const auto& baris : matriks) {
        for (int x : baris) std::cout << x << ' ';
        std::cout << '\n';
    }
    return 0;
}
```

---

# MODUL 20: STL CONTAINERS (MAP, SET, STACK, QUEUE)

`std::vector` menyimpan deretan — tapi banyak masalah nyata lebih cocok di wadah lain. STL (Standard Template Library) menyediakannya siap pakai. Kuncinya: **pilih container sesuai cara akses datamu**.

## 20.1 std::map — Kamus / Pasangan Kunci-Nilai

`std::map` (header `<map>`) menyimpan pasangan **key → value**, terurut berdasar key, akses/insert O(log n):

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> stok;        // nama barang → jumlah

    stok["pensil"] = 100;                   // tambah/ubah
    stok["buku"]   = 50;
    ++stok["buku"];                         // ubah lewat kunci: 51

    std::cout << stok["buku"] << '\n';      // akses lewat kunci

    if (stok.count("pensil"))               // cek kunci ada atau tidak
        std::cout << "pensil tersedia\n";

    // iterasi: otomatis TERURUT alfabetis berdasar key
    for (const auto& [kunci, nilai] : stok)          // structured binding (C++17)
        std::cout << kunci << ": " << nilai << '\n';

    stok.erase("pensil");                   // hapus berdasar kunci
    return 0;
}
```

⚠️ Satu jebakan: `stok["pensil"]` saat kunci **belum ada** — map **membuatnya otomatis dengan nilai 0**. Untuk sekadar "cek tanpa menambah", pakai `.count()` atau `.find()`.

Contoh dunia nyata: kamus kata, penghitung frekuensi kata (text mining sederhana), tabel skor pemain.

## 20.2 std::set — Kumpulan Nilai Unik

`std::set` (header `<set>`) = kumpulan yang **otomatis terurut dan tanpa duplikat**:

```cpp
#include <iostream>
#include <set>

int main() {
    std::set<int> angka = {5, 1, 3, 1, 5};
    // hasil: hanya {1, 3, 5} — duplikat dibuang, terurut otomatis

    angka.insert(4);
    angka.insert(4);                       // diabaikan — sudah ada

    if (angka.count(3)) std::cout << "ada\n";

    for (int x : angka) std::cout << x << ' ';    // 1 3 4 5
    std::cout << '\n';
    return 0;
}
```

Pemakaian nyata: daftar ID yang sudah diproses, daftar "kata terlarang", menghilangkan duplikat dari data.

## 20.3 std::stack — Tumpukan LIFO

`std::stack` (header `<stack>`) = tumpukan: **terakhir masuk, pertama keluar** (Last-In-First-Out) — seperti tumpukan piring:

```cpp
#include <iostream>
#include <stack>

int main() {
    std::stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);

    std::cout << s.top() << '\n';    // 3  — lihat paling atas (jangan lupa: top, bukan back!)
    s.pop();                          // hapus paling atas (tidak mengembalikan nilai!)
    std::cout << s.top() << '\n';    // 2
    std::cout << s.size() << '\n';    // 2
    return 0;
}
```

⚠️ Dua jebakan: `.pop()` **tidak mengembalikan nilai** (lihat dulu pakai `.top()`, baru pop), dan jangan pop/top pada stack kosong (undefined behavior — cek `.empty()` dulu). Aplikasi nyata: undo/redo, pemanggilan fungsi (call stack), validasi kurung.

## 20.4 std::queue — Antrian FIFO

`std::queue` (header `<queue>`) = antrian: **pertama masuk, pertama keluar** (First-In-First-Out) — seperti antrean tiket:

```cpp
#include <iostream>
#include <queue>
#include <string>

int main() {
    std::queue<std::string> antrian;
    antrian.push("Fahmi");
    antrian.push("Budi");
    antrian.push("Citra");

    while (!antrian.empty()) {
        std::cout << "Melayani: " << antrian.front() << '\n';   // lihat depan
        antrian.pop();                                          // keluarkan depan
    }
    // Urutan: Fahmi → Budi → Citra (sesuai urutan masuk)
    return 0;
}
```

Versi khusus: `std::priority_queue` — antrian yang selalu mengeluarkan elemen **terbesar/prioritas tertinggi** dulu (dipakai di algoritma Dijkstra — Level 4).

## 20.5 Peta Pemilihan Container (Sangat Penting!)

| Kebutuhan | Container |
|---|---|
| Deretan, akses by index, tambah di belakang | `std::vector` ⭐ default |
| Kunci → nilai (cari by kunci) | `std::map` / `std::unordered_map` |
| Kumpulan unik, cek keanggotaan cepat | `std::set` / `std::unordered_set` |
| Tumpukan (terakhir masuk, keluar dulu) | `std::stack` |
| Antrian (urut masuk-keluar) | `std::queue` |
| Sisip/hapus di tengah sangat sering | `std::list` (Level 4) |

Aturan praktis profesional: **mulai dari vector**, pindah hanya kalau profil aksesnya memang beda.

## 20.6 iterators Sekilas

Semua container bisa dijelajahi lewat *iterator* — "penunjuk posisi" dalam container, dasar dari `sort`, `find`, `erase`:

```cpp
#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> v = {5, 2, 8, 1};

    auto it = std::find(v.begin(), v.end(), 8);      // cari 8 → iterator ke posisinya
    if (it != v.end())
        std::cout << "ketemu di index " << (it - v.begin()) << '\n';

    std::sort(v.begin(), v.end());                   // urutkan seluruh vector
    for (int x : v) std::cout << x << ' ';           // 1 2 5 8
    std::cout << '\n';
    return 0;
}
```

`v.begin()` = posisi awal; `v.end()` = posisi **setelah elemen terakhir** (penanda habis, bukan elemen valid). Pola `it != v.end()` adalah cara universal cek "ketemu atau tidak".

---

# MODUL 21: DYNAMIC MEMORY & SMART POINTERS

## 21.1 Stack vs Heap

Hingga Modul ini, variabel hidup di **stack**: dibuat/dihancurkan otomatis mengikuti scope, cepat, tapi ukurannya harus diketahui saat compile. **Heap** = area memori yang dialokasi saat program berjalan (runtime) — ukurannya bisa ditentukan user, tapi **wajib dibersihkan programmer**:

```cpp
int arr[100];        // stack: ukuran tetap 100, otomatis dibersihkan
int n;               // ukuran dari user:
std::cin >> n;
int* data = new int[n];     // heap: ukuran runtime, WAJIB di-delete
delete[] data;              // jika lupa → MEMORY LEAK
```

## 21.2 new / delete dan Jebakannya

```cpp
int* p = new int(42);        // alokasi satu int di heap, berisi 42
delete p;                    // lepas — lupa = memory leak

int* arr = new int[10];      // alokasi array
delete[] arr;                // array pakai delete[] (bukan delete!)
```

Empat bencana klasik pointer mentah:

1. **Memory leak** — lupa delete; program besar yang lama jalan makan memori terus
2. **Double delete** — `delete p` dua kali → crash
3. **Dangling pointer** — memakai pointer setelah di-delete → perilaku acak
4. **Exception bocor** — `delete` terlewat karena ada `throw` di tengah jalan

## 21.3 RAII dan Smart Pointers: Solusi Modern

Prinsip RAII (Modul 15) diaplikasikan ke memori: bungkus pointer mentah dalam object kecil yang otomatis `delete` di destructornya. C++ menyediakan mereka siap pakai di header `<memory>` — **smart pointer**. Aturan modern: **di kode baru, hampir tidak perlu `new`/`delete` mentah.**

## 21.4 std::unique_ptr — Pemilik Tunggal

`unique_ptr` = **satu-satunya pemilik** memori itu; otomatis delete saat keluar scope; tidak bisa disalin (kepemilikikan dipindah dengan `std::move`):

```cpp
#include <iostream>
#include <memory>

class Bentuk {
public:
    virtual double luas() const = 0;
    virtual ~Bentuk() = default;
};

class Persegi : public Bentuk {
private:
    double sisi;
public:
    Persegi(double s) : sisi(s) {}
    double luas() const override { return sisi * sisi; }
};

int main() {
    std::unique_ptr<Persegi> p = std::make_unique<Persegi>(5.0);   // cara membuat yang benar
    std::cout << p->luas() << '\n';     // 25 — dipakai seperti pointer biasa (->)

    // keluar main → destructor unique_ptr otomatis delete. Tidak ada leak, tidak ada lupa.
    return 0;
}
```

`make_unique` lebih aman daripada `new` karena menghindari kebocoran saat exception di tengah ekspresi.

## 21.5 std::shared_ptr — Kepemilikan Bersama

`shared_ptr` = memori dipakai **beberapa pemilik**; dihitung (*reference counting*); memori di-delete saat pemilik terakhir hilang:

```cpp
#include <iostream>
#include <memory>

int main() {
    auto a = std::make_shared<int>(42);
    std::cout << a.use_count() << '\n';    // 1

    auto b = a;                            // salin → dua pemilik
    std::cout << a.use_count() << '\n';    // 2

    b.reset();                             // b berhenti memegang
    std::cout << a.use_count() << '\n';    // 1
    std::cout << *a << '\n';               // 42 — masih hidup
    return 0;
}                                          // a hancur → pemilik terakhir → memori dibebaskan
```

Gunakan hanya saat kepemilikan memang dibagi. Sebaliknya lebih sering salah dipakai (ketergantungan siklik → bocor; itu tugas `weak_ptr`). Default pilihanmu: **`unique_ptr`**.

## 21.6 Polymorphism + Smart Pointer (Kombinasi Level 3 yang Utuh)

```cpp
#include <iostream>
#include <memory>
#include <vector>

class Karyawan {                                  // abstract (Modul 18)
protected:
    std::string nama;
public:
    Karyawan(std::string n) : nama(n) {}
    virtual ~Karyawan() = default;
    virtual double gaji() const = 0;
    virtual void info() const { std::cout << nama << ": " << gaji() << '\n'; }
};

class Staf : public Karyawan {
private:
    double gajiBulanan;
public:
    Staf(std::string n, double g) : Karyawan(n), gajiBulanan(g) {}
    double gaji() const override { return gajiBulanan; }
};

int main() {
    std::vector<std::unique_ptr<Karyawan>> tim;    // koleksi polymorphic tanpa leak
    tim.push_back(std::make_unique<Staf>("Fahmi", 5000000));
    tim.push_back(std::make_unique<Staf>("Budi", 4500000));

    for (const auto& k : tim) k->info();
    return 0;
}   // semua object otomatis di-delete saat vector hancur — zero effort
```

Pola `vector<unique_ptr<BaseClass>>` inilah cara profesional mengelola koleksi object beraneka jenis. Perhatikan juga `virtual` destructor (Modul 18) bekerja sama dengan smart pointer di sini.

## 21.7 Ringkasan Aturan Memori Modern C++

1. Tidak perlu ukuran runtime? **Jangan pakai heap** — pakai variabel/vector biasa
2. Perlu memori dinamis → `std::make_unique` / `std::make_shared`
3. Perlu array dinamis → `std::vector`, bukan `new int[n]`
4. `new`/`delete` mentah hanya di dalam kode "mesin" (seperti implementasi container) — bukan di kode aplikasi

---

# MODUL 22: TEMPLATE & EXCEPTION (PENDALAMAN)

## 22.1 Function Template Multi-Tipe

Melanjutkan Modul 13 — template dengan dua parameter tipe yang bisa berbeda:

```cpp
#include <iostream>

template <typename T, typename U>
void cetakPasangan(const T& pertama, const U& kedua) {
    std::cout << pertama << " | " << kedua << '\n';
}

int main() {
    cetakPasangan(42, "tahun");          // T=int, U=const char*
    cetakPasangan(3.14, 'x');            // T=double, U=char
    cetakPasangan(std::string("id"), 7); // beda tipe, tetap satu template
    return 0;
}
```

## 22.2 Non-Type Template Parameter

Parameter template tidak harus tipe — bisa juga **nilai**:

```cpp
#include <iostream>
#include <array>

template <typename T, int UKURAN>
class Buffer {
private:
    T data[UKURAN];
public:
    constexpr int size() const { return UKURAN; }
};

int main() {
    Buffer<int, 10> b1;
    Buffer<char, 64> b2;
    std::cout << b1.size() << ' ' << b2.size() << '\n';   // 10 64
    return 0;
}
```

Ini persis pola di balik `std::array<int, 5>` yang kamu pakai di Modul 7.

## 22.3 Studi Kasus: Stack<T> Buatan Sendiri

Membuat container sendiri dari nol = latihan terbaik sebelum masuk Struktur Data (Level 4). Ini menggabungkan class template + vector + exception:

```cpp
#include <iostream>
#include <stdexcept>
#include <vector>

template <typename T>
class Stack {
private:
    std::vector<T> data;
public:
    void push(const T& nilai) { data.push_back(nilai); }

    void pop() {
        if (data.empty())                                   // validasi sebelum aksi
            throw std::runtime_error("pop pada stack kosong");
        data.pop_back();
    }

    T top() const {
        if (data.empty())
            throw std::runtime_error("top pada stack kosong");
        return data.back();
    }

    bool empty() const { return data.empty(); }
    size_t size() const { return data.size(); }
};

int main() {
    try {
        Stack<int> s;
        s.push(1); s.push(2);
        std::cout << s.top() << '\n';    // 2
        s.pop();
        std::cout << s.top() << '\n';    // 1
        s.pop();
        s.pop();                          // KOSONG → melempar exception
    }
    catch (const std::runtime_error& e) {
        std::cout << "Tertangkap: " << e.what() << '\n';
    }
    return 0;
}
```

Bandingkan dengan `std::stack` bawaan (Modul 20): perilakunya sama, tapi versi ini **menjaga dirinya sendiri** — memakai stack kosong tidak lagi undefined behavior, melainkan error yang tertangani rapi.

## 22.4 Standar Exception & Hirarkinya

Semua exception standar berada di `<stdexcept>` dan saling mewarisi (inheritance dipakai nyata!). Yang paling sering dipakai:

| Exception | Kapan dilempar |
|---|---|
| `std::invalid_argument` | argumen yang diterima tidak valid |
| `std::out_of_range` | akses di luar batas (misal `.at()` vector) |
| `std::runtime_error` | error yang baru terlihat saat runtime |
| `std::logic_error` | bug logika program |
| `std::bad_alloc` | alokasi memori gagal |

Karena saling mewarisi, `catch (const std::exception& e)` **menangkap semuanya** — pola penanganan bertingkat:

```cpp
#include <iostream>
#include <stdexcept>

int main() {
    try {
        throw std::out_of_range("index melebihi batas");
    }
    catch (const std::out_of_range& e) {        // spesifik — dicocokkan lebih dulu
        std::cout << "Range error: " << e.what() << '\n';
    }
    catch (const std::exception& e) {            // umum — penangkap sisa
        std::cout << "Error umum: " << e.what() << '\n';
    }
    return 0;
}
```

Aturan urutan: **catch yang paling spesifik di atas**. `e.what()` = pesan errornya.

## 22.5 Custom Exception Class

Untuk domain aplikasimu, buat exception sendiri dengan mewarisi `std::exception` — pakai inheritance yang baru dipelajari:

```cpp
#include <iostream>
#include <stdexcept>
#include <string>

class SaldoTidakCukupException : public std::exception {
private:
    std::string pesan;
public:
    SaldoTidakCukupException(std::string p) : pesan(p) {}
    const char* what() const noexcept override { return pesan.c_str(); }
};

class AkunBank {
private:
    double saldo = 0;
public:
    void tarik(double jumlah) {
        if (jumlah > saldo)
            throw SaldoTidakCukupException("Saldo kurang " +
                std::to_string(jumlah - saldo));
        saldo -= jumlah;
    }
    void isi(double s) { saldo = s; }
};

int main() {
    AkunBank akun;
    akun.isi(100000);
    try {
        akun.tarik(500000);
    }
    catch (const SaldoTidakCukupException& e) {
        std::cout << "Gagal tarik: " << e.what() << '\n';
    }
    return 0;
}
```

Catatan teknis: `noexcept` pada `what()` = janji "fungsi ini tidak melempar" — wajib di override-nya. Perbandingan dengan versi `bool tarik()` di Modul 14: exception dipilih saat errornya jarang tapi harus membawa keterangan.

## 22.6 Stack Unwinding & noexcept (Pemahaman Penting)

Saat `throw` terjadi, C++ **membongkar tumpukan** (*stack unwinding*): semua object lokal di antara titik throw dan catch dihancurkan (destructor dipanggil otomatis) sampai ditemukan catch yang cocok. Karena itulah RAII bekerja sempurna dengan exception — resource tetap dibersihkan meski terjadi error di tengah jalan.

`noexcept` juga bisa dipakai pada fungsi biasa sebagai janji "tidak melempar" — membantu optimasi, dan melanggar janjinya (throw di dalamnya) otomatis menghentikan program.

## 22.7 Peta Jalan ke Level 4

Setelah level ini, fondasi C++ kamu terbilang matang. Level 4 akan membongkar "mesin di balik" STL:

1. **Big-O** — bahasa untuk mengukur efisiensi (mengapa map O(log n), vector push O(1))
2. **Linked List** — struktur di balik `std::list`; latihan pointer pertama yang serius
3. **Implementasi Stack & Queue sendiri** — kamu sudah mulai di Modul 22.3!
4. **Sorting & Searching** — algoritma di balik `std::sort` dan `std::find`
5. **Tree & Hash Table** — mesin di balik `std::map` (BST/Red-Black) dan `unordered_map`
6. **Graph & algoritma graf** — BFS/DFS/Dijkstra (butuh priority_queue dari Modul 20)

> Sumber Level 4: GeeksforGeeks DSA, Open Data Structures, VisuAlgo (visualisasi animasi).

---

## LAMPIRAN: KESALAHAN UMUM OOP & STL PEMULA (CHEAT SHEET)

| Gejala | Penyebab paling umum | Solusi |
|---|---|---|
| `unused variable 'this'` / member tak terubah | `nama = nama;` di setter (parameter menimpa member) | pakai `this->nama = nama;` |
| Method dipanggil dari object `const` → error | method baca belum ditandai `const` | tandai `const` di method yang tidak mengubah data |
| `undefined reference` saat compile multi-file | lupa mencantumkan `.cpp` | `g++ main.cpp mhs.cpp -o program` |
| Semua object class berubah nilainya bersamaan | tak sengaja pakai `static` pada member variable | hapus `static` (data harus per-object) |
| `cout << obj` tidak bisa | belum ada `operator<<` | tambahkan `friend std::ostream& operator<<` |
| Polymorphism "tidak jalan" (versi parent yang dipanggil) | lupa `virtual` di method parent, atau pakai object (bukan pointer/reference) | tambahkan `virtual` + akses via pointer/reference |
| Memori bocor / crash saat delete | pointer mentah + shallow copy | pakai `make_unique` / `make_shared`, virtual destructor |
| `vector[i]` menghasilkan nilai acak | index out-of-bounds (tidak dicek) | cek batas loop, atau pakai `.at()` |
| Map tumbuh sendiri saat sekadar cek | `map[kunci]` membuat entry baru jika belum ada | cek dengan `.count()` / `.find()` dulu |
| Crash saat pop stack/queue kosong | memanggil `pop`/`top`/`front` pada wadah kosong | cek `.empty()` dulu |
| `for (int x : v) x = 5;` tidak mengubah vector | mengubah salinan, bukan aslinya | pakai reference: `for (int& x : v)` |
| `catch` tidak menangkap apa-apa | urutan catch salah / catch referensi tidak pakai `&` | spesifik dulu di atas, catch pakai `const T&` |

**Selesai — Modul 14–22. Materi Level 3 (OOP & STL) siap dijadikan konten website.**
