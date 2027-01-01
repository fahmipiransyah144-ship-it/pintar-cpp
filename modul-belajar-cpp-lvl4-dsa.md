# MODUL BELAJAR C++ LEVEL 4 — STRUKTUR DATA & ALGORITMA

> **Laporan materi belajar C++ berbahasa Indonesia — Level 4 (Final)**
> Disusun sebagai data konten untuk website belajar C++ (Milik Fahmi)
> Kelanjutan dari: Level Dasar (Modul 0–13) dan Level 3 OOP & STL (Modul 14–22)
> Referensi utama: GeeksforGeeks DSA, Open Data Structures (opendatastructures.org), VisuAlgo — semua kode diverifikasi dengan kompilasi g++ -std=c++17 -Wall
> Cakupan: Modul 23–30. Setelah level ini, kurikulum inti selesai — sisanya bank soal & data pendukung sistem.

---

## DAFTAR ISI

- Modul 23: Big-O & Analisis Algoritma
- Modul 24: Linked List
- Modul 25: Stack & Queue Buatan Sendiri
- Modul 26: Algoritma Sorting
- Modul 27: Algoritma Searching
- Modul 28: Tree & Binary Search Tree
- Modul 29: Hash Table & Graph
- Modul 30: Project Akhir — Aplikasi Inventaris (OOP + DSA)

---

# MODUL 23: BIG-O & ANALISIS ALGORITMA

## 23.1 Kenapa Perlu Mengukur Efisiensi

Dua program yang menghasilkan output sama bisa berbeda ribuan kali lebih cepat. **Big-O** adalah bahasa untuk menyatakan bagaimana waktu eksekusi bertumbuh ketika ukuran input (n) bertambah — bukan berapa detik di komputer tertentu, melainkan *bentuk pertumbuhannya*.

Intuisinya: kalau data 10x lebih banyak,
- algoritma O(n) bekerja ~10x lebih lama
- algoritma O(n²) bekerja ~100x lebih lama ⚠️
- algoritma O(log n) hanya bertambah sedikit

## 23.2 Melihat Big-O dari Kode: Aturan Praktis

```cpp
// O(1) — konstan: jumlah operasi TIDAK tergantung n
int akses(int arr[], int i) { return arr[i]; }

// O(n) — linear: menyentuh setiap elemen sekali
int jumlah(int arr[], int n) {
    int total = 0;
    for (int i = 0; i < n; ++i) total += arr[i];
    return total;
}

// O(n²) — kuadrat: loop bersarang penuh
void pasangan(int arr[], int n) {
    for (int i = 0; i < n; ++i)
        for (int j = 0; j < n; ++j)
            std::cout << arr[i] << ',' << arr[j] << '\n';
}

// O(log n) — logaritmik: setiap langkah memangkas ruang pencarian setengah
// (contoh: binary search — Modul 27)

// O(n log n) — batas terbaik untuk sorting berbasis perbandingan
// (contoh: merge sort — Modul 26)
```

Aturan menyusun Big-O:
1. **Ambil istilah terbesar saja** — `3n² + 5n + 100` → O(n²)
2. **Buang konstanta** — `2n` → O(n)
3. **Loop bertumpuk dikalikan**, loop berurutan dijumlahkan lalu diambil terbesar

## 23.3 Tabel Kompleksitas Wajib Hafal

| Big-O | Nama | Contoh | n = 1.000.000 |
|---|---|---|---|
| O(1) | konstan | akses array `arr[i]`, push_back vector | langsung |
| O(log n) | logaritmik | binary search | ~20 langkah |
| O(n) | linear | linear search, menjumlah array | 1.000.000 langkah |
| O(n log n) | linear-logaritmik | merge sort, std::sort | ~20 juta langkah |
| O(n²) | kuadrat | bubble sort, loop bersarang | 10¹² langkah ❌ |
| O(2ⁿ) | eksponensial | brute force subset | dilarang keras untuk n besar |

Angka kolom kanan inilah intuisinya: dari n = 1 juta, selisih O(n log n) vs O(n²) adalah selisih "sekejap" vs "berjam-jam".

## 23.4 Big-O STL: Menghubungkan Level Ini dengan Modul 19–20

Sekarang kamu bisa membaca "kenapa" di balik struktur data:

| Operasi | vector | map/set | unordered_map |
|---|---|---|---|
| akses by index | O(1) ✅ | — | — |
| cari nilai/kunci | O(n) | O(log n) | O(1) rata-rata |
| insert belakang | O(1) amortized ✅ | O(log n) | O(1) rata-rata |
| insert tengah | O(n) ❌ | O(log n) | — |

- "Amortized O(1)" = kadang mahal (saat realokasi), tapi dihitung rata-rata per operasi masih konstan
- Ini penjelasan teknis dari tabel pemilihan container di Modul 20: **pilih struktur = pilih profil Big-O yang cocok dengan pola aksesmu**

## 23.5 Praktik: Mengukur dengan Chrono

Cara ilmiah membandingkan algoritma: ukur waktu nyata dengan `<chrono>`:

```cpp
#include <chrono>
#include <iostream>

int main() {
    auto mulai = std::chrono::high_resolution_clock::now();

    long long total = 0;
    for (long long i = 0; i < 100000000LL; ++i) total += i;   // O(n)

    auto selesai = std::chrono::high_resolution_clock::now();
    auto durasi = std::chrono::duration_cast<std::chrono::milliseconds>(selesai - mulai);
    std::cout << "Waktu: " << durasi.count() << " ms, total: " << total << '\n';
    return 0;
}
```

Latihan terbaik: bandingkan bubble sort vs std::sort pada 100.000 angka acak — selisihnya akan membuat konsep Big-O tidak lagi abstrak.

## 23.6 Kesalahan Umum Analisis

1. **Menghitung loop saja** — fungsi di dalam loop juga dihitung: loop O(n) yang tiap iterasi memanggil fungsi O(n) = O(n²)
2. **Lupa akses container di dalam loop** — `v.erase(...)` di dalam loop O(n) menghasilkan O(n²)
3. **Mengira O(n) selalu lebih cepat dari O(n log n)** — untuk n kecil, konstanta tersembunyi bisa membuat O(n log n) lebih cepat; Big-O tentang pertumbuhan besar, bukan perbandingan mikro

---

# MODUL 24: LINKED LIST

## 24.1 Konsep: Deretan Node yang Tertaut

Array/vector menyimpan data **berderet** di memori — sisip di tengah mahal karena semua digeser. **Linked list** menyimpan data dalam **node** yang tersebar, dan setiap node menunjuk node berikutnya:

```
head → [10|•] → [20|•] → [30|nullptr]
```

Kelebihan: sisip/hapus di posisi mana pun **O(1)** sekali posisinya diketahui (tanpa menggeser apa pun). Kelemahan: tidak bisa akses by index (harus berjalan dari head — O(n)), dan memori lebih boros (tiap node membawa pointer). Ini latihan pointer pertama yang serius — dan "mesin" di balik `std::list`.

## 24.2 Implementasi Singly Linked List

```cpp
#include <iostream>

struct Node {
    int data;
    Node* next;
    Node(int d) : data(d), next(nullptr) {}     // node lahir tanpa terhubung ke mana pun
};

class LinkedList {
private:
    Node* head = nullptr;

public:
    ~LinkedList() {                             // destructor: bebaskan semua node
        Node* cur = head;
        while (cur != nullptr) {
            Node* berikutnya = cur->next;
            delete cur;
            cur = berikutnya;
        }
    }

    void pushFront(int d) {                     // sisip di depan — O(1)
        Node* baru = new Node(d);
        baru->next = head;
        head = baru;
    }

    void pushBack(int d) {                      // sisip di belakang — O(n) tanpa tail
        Node* baru = new Node(d);
        if (head == nullptr) { head = baru; return; }
        Node* cur = head;
        while (cur->next != nullptr) cur = cur->next;   // jalan sampai terakhir
        cur->next = baru;
    }

    bool remove(int d) {                        // hapus node bernilai d
        if (head == nullptr) return false;
        if (head->data == d) {                  // kasus khusus: hapus head
            Node* lama = head;
            head = head->next;
            delete lama;
            return true;
        }
        Node* cur = head;
        while (cur->next != nullptr && cur->next->data != d)
            cur = cur->next;
        if (cur->next == nullptr) return false; // tidak ditemukan
        Node* target = cur->next;
        cur->next = target->next;               // lewati target
        delete target;
        return true;
    }

    bool cari(int d) const {
        for (Node* cur = head; cur != nullptr; cur = cur->next)
            if (cur->data == d) return true;
        return false;
    }

    void tampilkan() const {
        for (Node* cur = head; cur != nullptr; cur = cur->next)
            std::cout << cur->data << " -> ";
        std::cout << "nullptr\n";
    }
};

int main() {
    LinkedList list;
    list.pushFront(20);
    list.pushFront(10);
    list.pushBack(30);
    list.tampilkan();          // 10 -> 20 -> 30 -> nullptr

    list.remove(20);
    list.tampilkan();          // 10 -> 30 -> nullptr

    std::cout << (list.cari(30) ? "ketemu" : "tidak ada") << '\n';
    return 0;
}
```

## 24.3 Membaca Pola Pointer-nya

Tiga pola di atas berulang di seluruh materi DSA:

1. **Traversal**: `for (Node* cur = head; cur != nullptr; cur = cur->next)` — jangan pakai `cur->next` di kondisi, atau node terakhir terlewat
2. **Sisip**: susun tautan baru **sebelum** memutus tautan lama (`baru->next = head; head = baru;`)
3. **Hapus butuh "sebelumnya"**: pada singly list, untuk menghapus node kita berdiri di node **sebelumnya** dan "melompati" target (`cur->next = target->next`)

## 24.4 Jebakan Memory di Linked List

- **Lupa delete saat hapus node** → memory leak per operasi (program jadi kelaparan memori perlahan-lahan)
- **Lupa destructor class** → semua node bocor saat object list mati
- **Hapus node yang sedang di-iterasi** → `cur` menunjuk memori mati. Simpan dulu: `Node* berikutnya = cur->next;` baru `delete cur;` (persis seperti di destructor atas)
- **Cek `head == nullptr`** — operasi list selalu punya dua kasus: list kosong dan tidak; lupa salah satunya = segfault

## 24.5 Doubly Linked List (Sekilas)

Node-nya punya pointer dua arah (`prev` dan `next`), sehingga bisa traversal mundur dan hapus O(1) tanpa mencari node sebelumnya — dengan harga satu pointer ekstra per node:

```cpp
struct NodeD {
    int data;
    NodeD* prev;
    NodeD* next;
    NodeD(int d) : data(d), prev(nullptr), next(nullptr) {}
};
```

`std::list` di STL adalah doubly linked list — sekarang kamu tahu persis apa yang dilakukan `push_back`-nya: menautkan node baru antara tail dan nullptr.

## 24.6 Kapan Pakai Linked List vs Vector

| Kebutuhan | Pilihan |
|---|---|
| Akses acak by index sering | vector |
| Sisip/hapus di tengah sering, akses berurutan | linked list |
| Ukuran tumbuh tanpa batas | keduanya bisa |
| Hemat memori & cache-friendly | vector (data berderet) |

Praktik nyata: vector menang di 90% kasus karena "berderet di memori" = sangat cepat di CPU modern (cache locality) — keunggulan yang tidak terlihat di teori Big-O tapi terasa nyata di benchmark.

---

# MODUL 25: STACK & QUEUE BUATAN SENDIRI

Di Modul 20 kamu memakai `std::stack` dan `std::queue` siap pakai. Sekarang kita bangun mesinnya sendiri — latihan klasik untuk menguji pemahaman linked list + encapsulation, dan persis cara menghadapi soal interview.

## 25.1 Stack dengan Linked List (LIFO)

Stack hanya perlu mengoperasikan **head**: push = sisip depan, pop = hapus depan — semuanya O(1):

```cpp
#include <iostream>
#include <stdexcept>

class Stack {
private:
    struct Node {              // struct dalam class: detail internal yang disembunyikan
        int data;
        Node* next;
        Node(int d) : data(d), next(nullptr) {}
    };
    Node* topNode = nullptr;
    int jumlah = 0;

public:
    ~Stack() {
        while (!empty()) pop();    // RAII: bersih-bersih lewat operasi sendiri
    }

    void push(int d) {
        Node* baru = new Node(d);
        baru->next = topNode;
        topNode = baru;
        ++jumlah;
    }

    int pop() {                                // keluarkan + kembalikan nilai
        if (topNode == nullptr)
            throw std::runtime_error("pop pada stack kosong");
        Node* lama = topNode;
        int nilai = lama->data;
        topNode = topNode->next;
        delete lama;
        --jumlah;
        return nilai;
    }

    int top() const {
        if (topNode == nullptr)
            throw std::runtime_error("top pada stack kosong");
        return topNode->data;
    }

    bool empty() const { return topNode == nullptr; }
    int size() const { return jumlah; }
};

int main() {
    Stack s;
    s.push(10);
    s.push(20);
    s.push(30);

    while (!s.empty())
        std::cout << s.pop() << ' ';     // 30 20 10 — terakhir masuk, pertama keluar
    std::cout << '\n';
    return 0;
}
```

Detail desain yang berbeda dari `std::stack`: di sini `pop()` mengembalikan nilai (lebih intuitif untuk belajar); STL memisahkannya (`top()` lalu `pop()`) karena alasan pengecualian aman.

## 25.2 Queue dengan Linked List (FIFO)

Queue butuh **dua ujung**: masuk di belakang (tail), keluar di depan (head). Simpan dua pointer, semua operasi tetap O(1):

```cpp
#include <iostream>
#include <stdexcept>

class Queue {
private:
    struct Node {
        int data;
        Node* next;
        Node(int d) : data(d), next(nullptr) {}
    };
    Node* head = nullptr;      // keluar dari sini
    Node* tail = nullptr;      // masuk di sini
    int jumlah = 0;

public:
    ~Queue() {
        while (head != nullptr) {
            Node* berikutnya = head->next;
            delete head;
            head = berikutnya;
        }
    }

    void enqueue(int d) {
        Node* baru = new Node(d);
        if (tail == nullptr)         // antrian kosong: head & tail sama-sama node baru
            head = tail = baru;
        else {
            tail->next = baru;
            tail = baru;
        }
        ++jumlah;
    }

    int dequeue() {
        if (head == nullptr)
            throw std::runtime_error("dequeue pada antrian kosong");
        Node* lama = head;
        int nilai = lama->data;
        head = head->next;
        if (head == nullptr) tail = nullptr;    // habis: tail juga harus direset!
        delete lama;
        --jumlah;
        return nilai;
    }

    bool empty() const { return head == nullptr; }
    int size() const { return jumlah; }
};

int main() {
    Queue q;
    q.enqueue(1);
    q.enqueue(2);
    q.enqueue(3);

    while (!q.empty())
        std::cout << q.dequeue() << ' ';    // 1 2 3 — sesuai urutan masuk
    std::cout << '\n';
    return 0;
}
```

⚠️ **Jebakan terkenal**: saat antrian habis (`head` jadi nullptr), **jangan lupa reset `tail = nullptr`** — kalau tidak, `tail` menunjuk memori mati dan enqueue berikutnya merusak segalanya. Bug ini di forum interview terkenal karena jahat.

## 25.3 Latihan Klasik: Validasi Kurung (Pemakaian Stack yang Nyata)

Soal populer di wawancara & kompetisi: cek apakah kurung dalam ekspresi seimbang:

```cpp
#include <iostream>
#include <stack>
#include <string>

bool seimbang(const std::string& s) {
    std::stack<char> tumpukan;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            tumpukan.push(c);                       // kurung buka: tunggu pasangannya
        } else if (c == ')' || c == ']' || c == '}') {
            if (tumpukan.empty()) return false;     // penutup tanpa pembuka
            char buka = tumpukan.top();
            tumpukan.pop();
            if ((c == ')' && buka != '(') ||
                (c == ']' && buka != '[') ||
                (c == '}' && buka != '{'))
                return false;                        // jenis tidak cocok
        }
    }
    return tumpukan.empty();    // masih ada pembuka tertinggal = tidak seimbang
}

int main() {
    std::cout << (seimbang("{[()]}") ? "seimbang" : "tidak") << '\n';     // seimbang
    std::cout << (seimbang("{[(]}") ? "seimbang" : "tidak") << '\n';      // tidak
    std::cout << (seimbang("((") ? "seimbang" : "tidak") << '\n';         // tidak
    return 0;
}
```

Pola berpikirnya: **stack = memori "yang menunggu pasangan"**, dengan urutan penyelesaian terbalik dari urutan muncul. Ide ini muncul lagi di parsing, undo, dan traversal tree.

---

# MODUL 26: ALGORITMA SORTING

Sorting = mengurutkan data. Empat algoritma sederhana (O(n²)) dan dua modern (O(n log n)) — memahami keduanya membuatmu menghargai kenapa `std::sort` begitu cepat.

## 26.1 Bubble Sort

Menukar pasangan bertetangga yang salah urut — elemen terbesar "menggelembung" naik ke akhir:

```cpp
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; ++i) {
        bool tertukar = false;
        for (int j = 0; j < n - 1 - i; ++j) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);     // tukar bertetangga
                tertukar = true;
            }
        }
        if (!tertukar) break;    // sudah terurut — berhenti lebih awal (optimasi)
    }
}
```

Kompleksitas: O(n²) terburuk; O(n) bila data sudah terurut (berkat penanda `tertukar`). Edukatif, tapi lambat untuk data besar.

## 26.2 Selection Sort

Mencari elemen terkecil, taruh di depan; ulangi untuk sisa:

```cpp
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; ++i) {
        int terkecil = i;
        for (int j = i + 1; j < n; ++j)
            if (arr[j] < arr[terkecil]) terkecil = j;
        std::swap(arr[i], arr[terkecil]);
    }
}
```

Keunggulan: jumlah penukaran paling sedikit (maksimal n−1). Tetap O(n²).

## 26.3 Insertion Sort

Menyisipkan elemen ke posisi yang benar dalam bagian yang sudah terurut — **seperti menyusun kartu di tangan**:

```cpp
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; ++i) {
        int kunci = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > kunci) {
            arr[j + 1] = arr[j];    // geser ke kanan
            --j;
        }
        arr[j + 1] = kunci;          // sisipkan
    }
}
```

Terbaik di keluarga O(n²): untuk data hampir terurut, kecepatannya nyaris O(n). Karena itu `std::sort` memakai insertion sort untuk potongan kecil.

## 26.4 Merge Sort (O(n log n) — Divide & Conquer)

Pecah array jadi dua, urutkan masing-masing, gabungkan hasilnya:

```cpp
void merge(int arr[], int kiri, int tengah, int kanan) {
    int n1 = tengah - kiri + 1;
    int n2 = kanan - tengah;

    int L[1000], R[1000];                 // buffer sementara (sederhana untuk belajar)
    for (int i = 0; i < n1; ++i) L[i] = arr[kiri + i];
    for (int j = 0; j < n2; ++j) R[j] = arr[tengah + 1 + j];

    int i = 0, j = 0, k = kiri;
    while (i < n1 && j < n2)              // gabungkan: ambil yang lebih kecil
        arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    while (i < n1) arr[k++] = L[i++];     // sisa kiri
    while (j < n2) arr[k++] = R[j++];     // sisa kanan
}

void mergeSort(int arr[], int kiri, int kanan) {
    if (kiri >= kanan) return;            // base case: satu elemen sudah terurut
    int tengah = kiri + (kanan - kiri) / 2;
    mergeSort(arr, kiri, tengah);         // urutkan kiri
    mergeSort(arr, tengah + 1, kanan);    // urutkan kanan
    merge(arr, kiri, tengah, kanan);      // gabungkan
}
```

Analisis Big-O dengan rekursi (Master Theorem secara intuisi): pembagian menghasilkan **log n** tinggi rekursi; tiap tingkat menggabungkan total **n** elemen → **O(n log n)** selalu, terburuk maupun terbaik. Harganya: butuh memori tambahan O(n) untuk buffer merge.

⚠️ Buffer `L[1000]` di atas adalah penyederhanaan edukatif; implementasi produksi mengalokasi sesuai ukuran. Untuk data > 1000, pecah dulu atau pakai `std::vector`.

## 26.5 Quick Sort (O(n log n) rata-rata)

Pilih *pivot*, taruh yang lebih kecil di kiri, lebih besar di kanan, ulangi untuk kedua sisi:

```cpp
int partisi(int arr[], int rendah, int tinggi) {
    int pivot = arr[tinggi];              // pivot = elemen terakhir
    int i = rendah - 1;
    for (int j = rendah; j < tinggi; ++j) {
        if (arr[j] < pivot) {
            ++i;
            std::swap(arr[i], arr[j]);
        }
    }
    std::swap(arr[i + 1], arr[tinggi]);   // pivot ke posisi finalnya
    return i + 1;
}

void quickSort(int arr[], int rendah, int tinggi) {
    if (rendah >= tinggi) return;
    int p = partisi(arr, rendah, tinggi);
    quickSort(arr, rendah, p - 1);        // sisi kiri pivot
    quickSort(arr, p + 1, tinggi);        // sisi kanan pivot
}
```

Rata-rata O(n log n), **terburuk O(n²)** (terjadi bila pivot selalu buruk, misal array sudah terurut dan pivot di ujung). Mitigasi nyata: pivot acak atau elemen tengah. Keunggulan praktis: bekerja *in-place* (tanpa buffer besar) dan sangat cepat di kenyataan.

## 26.6 Perbandingan & std::sort

| Algoritma | Terburuk | Terbaik | Memori | Stabil? |
|---|---|---|---|---|
| Bubble | O(n²) | O(n) | O(1) | ✅ |
| Selection | O(n²) | O(n²) | O(1) | ❌ |
| Insertion | O(n²) | O(n) | O(1) | ✅ |
| Merge | O(n log n) ✅ | O(n log n) | O(n) | ✅ |
| Quick | O(n²) | O(n log n) | O(log n) | ❌ |
| **std::sort** | O(n log n) | — | — | ❌ |

`std::sort` = intro-sort: kombinasi quicksort + heapsort + insertion sort, mengambil yang terbaik dari masing-masing. **Aturan praktis tetap: pakai `std::sort` di kode nyata** — implementasi sendiri untuk belajar dan untuk kasus spesial (misal: data hampir terurut → insertion sort).

Istilah **stabil** = elemen bernilai sama mempertahankan urutan aslinya (penting saat mengurutkan dua kolom berturut-turut, misal nama lalu nilai).

## 26.7 Program Perbandingan Nyata (Mari Buktikan Big-O)

```cpp
#include <algorithm>
#include <chrono>
#include <iostream>
#include <random>
#include <vector>

int main() {
    const int N = 100000;
    std::vector<int> data(N);
    std::mt19937 rng(42);
    std::uniform_int_distribution<int> dist(0, N);
    for (int& x : data) x = dist(rng);

    std::vector<int> salinan = data;    // data sama untuk kedua algoritma

    // bubble sort
    auto mulai = std::chrono::high_resolution_clock::now();
    for (int i = 0; i < N - 1; ++i)
        for (int j = 0; j < N - 1 - i; ++j)
            if (salinan[j] > salinan[j + 1])
                std::swap(salinan[j], salinan[j + 1]);
    auto selesai = std::chrono::high_resolution_clock::now();
    std::cout << "Bubble   : "
              << std::chrono::duration_cast<std::chrono::milliseconds>(selesai - mulai).count()
              << " ms\n";

    // std::sort
    mulai = std::chrono::high_resolution_clock::now();
    std::sort(data.begin(), data.end());
    selesai = std::chrono::high_resolution_clock::now();
    std::cout << "std::sort: "
              << std::chrono::duration_cast<std::chrono::milliseconds>(selesai - mulai).count()
              << " ms\n";
    return 0;
}
```

Pada n = 100.000, selisihnya biasanya **detik vs beberapa milidetik** — bukti nyata selisih O(n²) vs O(n log n).

---

# MODUL 27: ALGORITMA SEARCHING

## 27.1 Linear Search — O(n)

Cek satu per satu dari awal. Bekerja pada data apa pun (terurut atau tidak):

```cpp
int linearSearch(const int arr[], int n, int target) {
    for (int i = 0; i < n; ++i)
        if (arr[i] == target) return i;    // kembalikan posisi pertama
    return -1;                              // konvensi: -1 = tidak ditemukan
}
```

## 27.2 Binary Search — O(log n)

**Syarat mutlak: data sudah terurut.** Ide: cek tengah; kalau target lebih kecil, buang setengah kanan — dan seterusnya, seperti mencari kata di kamus:

```cpp
#include <iostream>

int binarySearch(const int arr[], int n, int target) {
    int kiri = 0, kanan = n - 1;
    while (kiri <= kanan) {
        int tengah = kiri + (kanan - kiri) / 2;    // hindari overflow, jangan (kiri+kanan)/2 mentah
        if (arr[tengah] == target) return tengah;
        if (arr[tengah] < target) kiri = tengah + 1;    // target di kanan
        else                      kanan = tengah - 1;   // target di kiri
    }
    return -1;
}

int main() {
    int data[] = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};
    int n = 10;
    std::cout << binarySearch(data, n, 23) << '\n';    // 5
    std::cout << binarySearch(data, n, 40) << '\n';    // -1
    return 0;
}
```

⚠️ Dua jebakan klasik:
1. `(kiri + kanan) / 2` mentah bisa **overflow** untuk array raksasa — tulis `kiri + (kanan - kiri) / 2` (ini bug berumur 20 tahun yang pernah bocor di implementasi Java!)
2. Lupa syarat terurut — binary search pada data acak memberi hasil **salah yang diam** (bukan crash): jenis bug paling licik

Perbandingan pada n = 1 miliar: linear = 1 miliar langkah; binary = **30 langkah**. Itu kekuatan logaritma.

## 27.3 Versi STL: lower_bound dan binary_search

```cpp
#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v = {2, 5, 8, 12, 16, 23, 38, 56, 72, 91};

    bool ada = std::binary_search(v.begin(), v.end(), 23);      // true/false saja
    std::cout << (ada ? "ketemu" : "tidak") << '\n';

    // lower_bound: iterator ke posisi pertama >= target (untuk INSERT tetap terurut)
    auto it = std::lower_bound(v.begin(), v.end(), 20);
    std::cout << (it - v.begin()) << '\n';    // 5 → 20 sebaiknya disisip di index 5
    std::cout << *it << '\n';                 // 23 — elemen pertama yang >= 20
    return 0;
}
```

`lower_bound` sangat penting di soal kompetitif: ia memberi tahu **di mana sisip agar tetap terurut** tanpa benar-benar menyisipkan dulu.

## 27.4 Trade-off Sorting + Searching

Pola desain yang sering muncul: **urutkan sekali (O(n log n)), lalu banyak pencarian (O(log n) per query)**. Kalau hanya mencari 1–2 kali, linear search O(n) lebih murah (tak perlu sorting). Kapan berhenti mengurutkan adalah keputusan algoritma, bukan kebiasaan.

| Situasi | Strategi |
|---|---|
| Cari sekali di data acak | linear search O(n) |
| Cari berkali-kali | sort sekali + binary search |
| Data terus bertambah + cari sering | `std::set`/`std::map` (tree, Modul 28) — selalu terurut otomatis |
| Cari by kunci string/dunia nyata | hash table (Modul 29) |

---

# MODUL 28: TREE & BINARY SEARCH TREE

## 28.1 Konsep Tree

Tree = struktur data **hierarkis** (bukan linear): satu *root*, node-node beranak, ujungnya disebut *leaf*. Istilah: parent, child, sibling, depth/tinggi. Tree memodelkan dunia nyata: struktur folder, organisasi perusahaan, DOM HTML, peta jalur.

## 28.2 Binary Search Tree: Urutan dalam Bentuk Pohon

**Binary tree** = tiap node maksimal 2 anak (kiri, kanan). **BST** = binary tree dengan aturan emas:

> **Semua nilai di subtree kiri < node < semua nilai di subtree kanan**

Aturan inilah yang membuat pencarian jadi O(log n) — setiap turun satu level, setengah ruang terbuang, persis binary search tetapi mampu *bertumbuh*.

## 28.3 Implementasi BST (Insert, Search, Traversal)

```cpp
#include <iostream>

struct Node {
    int data;
    Node* kiri;
    Node* kanan;
    Node(int d) : data(d), kiri(nullptr), kanan(nullptr) {}
};

class BST {
private:
    Node* root = nullptr;

    Node* insertHelper(Node* node, int d) {          // rekursif (Modul 5 kembali muncul!)
        if (node == nullptr) return new Node(d);     // posisi kosong = tempatnya
        if (d < node->data)
            node->kiri  = insertHelper(node->kiri, d);
        else if (d > node->data)
            node->kanan = insertHelper(node->kanan, d);
        // jika sama: abaikan (set tidak menyimpan duplikat)
        return node;
    }

    bool cariHelper(Node* node, int d) const {
        if (node == nullptr) return false;           // mentok ujung = tidak ada
        if (d == node->data) return true;
        return (d < node->data) ? cariHelper(node->kiri, d)
                                : cariHelper(node->kanan, d);
    }

    void inorderHelper(Node* node) const {           // kiri → node → kanan
        if (node == nullptr) return;
        inorderHelper(node->kiri);
        std::cout << node->data << ' ';
        inorderHelper(node->kanan);
    }

    Node* hapusHelper(Node* node, int d) {           // penghapusan: kasus paling sulit
        if (node == nullptr) return nullptr;
        if (d < node->data) {
            node->kiri = hapusHelper(node->kiri, d);
        } else if (d > node->data) {
            node->kanan = hapusHelper(node->kanan, d);
        } else {
            // ketemu! tiga kasus:
            if (node->kiri == nullptr && node->kanan == nullptr) {   // 1. daun
                delete node;
                return nullptr;
            }
            if (node->kiri == nullptr || node->kanan == nullptr) {   // 2. satu anak
                Node* anak = (node->kiri != nullptr) ? node->kiri : node->kanan;
                delete node;
                return anak;
            }
            // 3. dua anak: ganti dengan nilai terkecil di subtree kanan (successor)
            Node* successor = node->kanan;
            while (successor->kiri != nullptr) successor = successor->kiri;
            node->data = successor->data;
            node->kanan = hapusHelper(node->kanan, successor->data);
        }
        return node;
    }

public:
    void insert(int d)   { root = insertHelper(root, d); }
    bool cari(int d) const { return cariHelper(root, d); }
    void hapus(int d)    { root = hapusHelper(root, d); }

    void inorder() const {                          // traversal inorder BST = TERURUT!
        inorderHelper(root);
        std::cout << '\n';
    }

    ~BST() { hapusSemua(root); }
private:
    void hapusSemua(Node* node) {                   // postorder: anak dulu, baru parent
        if (node == nullptr) return;
        hapusSemua(node->kiri);
        hapusSemua(node->kanan);
        delete node;
    }
};

int main() {
    BST tree;
    tree.insert(50);
    tree.insert(30);
    tree.insert(70);
    tree.insert(20);
    tree.insert(40);
    tree.insert(60);
    tree.insert(80);

    tree.inorder();                    // 20 30 40 50 60 70 80 — otomatis terurut!
    std::cout << (tree.cari(40) ? "40 ada" : "40 tidak ada") << '\n';

    tree.hapus(30);                    // node dengan dua anak — kasus tersulit
    tree.inorder();                    // 20 40 50 60 70 80
    return 0;
}
```

Tiga traversal inti (urutan mengunjungi node):
| Traversal | Urutan | Hasil untuk BST |
|---|---|---|
| **Inorder** | kiri → node → kanan | nilai **terurut naik** ⭐ |
| Preorder | node → kiri → kanan | dipakai untuk menyalin/menyimpan tree |
| Postorder | kiri → kanan → node | dipakai untuk menghapus tree (dipakai di destructor atas!) |

## 28.4 Masalah Degenerasi & Solusinya

Insert data yang sudah terurut (1, 2, 3, 4, 5...) membuat BST melurus jadi "linked list menyamar" — tinggi n, semua operasi degradasi ke O(n). Solusi industri: **self-balancing tree** (AVL tree, Red-Black tree) yang memutar node agar tinggi tetap log n — dan inilah jawaban soal "apa mesin di balik `std::map`?" Red-Black tree. Kamu tidak perlu implementasinya di level ini; pahami masalah dan ide rotasinya.

## 28.5 BST vs Map: Kapan Pakai Mana

Di kode nyata kamu **hampir selalu pakai `std::map`/`std::set`** (Modul 20) — implementasi BST sendiri untuk belajar, soal interview, dan kasus yang butuh struktur tree kustom (misal menyimpan data berbeda di tiap node, atau menghitung subtree).

---

# MODUL 29: HASH TABLE & GRAPH

## 29.1 Hash Table: Pencarian O(1)

Ide jenius yang sederhana: **simpan data pada index hasil perhitungan langsung dari kuncinya** (fungsi hash), bukan mencari satu per satu. Kamu sudah memakai mesinnya di Modul 20 (`unordered_map`).

```
kunci 42 → hash(42) = 42 % 10 = index 2 → simpan di bucket 2
```

## 29.2 Implementasi Hash Table (Chaining)

Ada dua jalur penanganan tabrakan (dua kunci menghasilkan slot sama): *open addressing* dan *chaining*. Chaining paling mudah dipahami — tiap bucket berisi daftar:

```cpp
#include <iostream>
#include <list>
#include <optional>
#include <string>
#include <vector>

class HashTable {
private:
    static const int UKURAN = 10;
    std::vector<std::list<std::pair<int, std::string>>> tabel;   // chaining

    int hash(int kunci) const { return kunci % UKURAN; }         // fungsi hash sederhana

public:
    HashTable() : tabel(UKURAN) {}

    void insert(int kunci, const std::string& nilai) {
        auto& bucket = tabel[hash(kunci)];
        for (auto& [k, v] : bucket)
            if (k == kunci) { v = nilai; return; }    // kunci sudah ada → timpa
        bucket.push_back({kunci, nilai});
    }

    std::optional<std::string> cari(int kunci) const {
        const auto& bucket = tabel[hash(kunci)];
        for (const auto& [k, v] : bucket)
            if (k == kunci) return v;
        return std::nullopt;                           // "tidak ada" secara eksplisit
    }

    void hapus(int kunci) {
        auto& bucket = tabel[hash(kunci)];
        for (auto it = bucket.begin(); it != bucket.end(); ++it)
            if (it->first == kunci) { bucket.erase(it); return; }
    }
};

int main() {
    HashTable ht;
    ht.insert(101, "Fahmi");
    ht.insert(202, "Budi");
    ht.insert(101, "Fahmi Putra");    // timpa nilai lama

    if (auto hasil = ht.cari(101))    // optional punya nilai? (idiom C++17)
        std::cout << "Ketemu: " << *hasil << '\n';

    ht.hapus(202);
    if (!ht.cari(202))
        std::cout << "202 sudah dihapus\n";
    return 0;
}
```

Konsep penting di baliknya:
- **Tabrakan (collision)**: `101 % 10` dan `201 % 10` sama-sama bucket 1 → chaining menampung keduanya. Kalau bucket tumbuh terlalu panjang, performa merosot mendekati O(n) — diukur dengan *load factor* (jumlah elemen ÷ jumlah bucket); real-world hash table **resize otomatis** saat load factor melewati batas (misal 0.75)
- **Fungsi hash yang baik** = meratakan data secara merata dan deterministik. `k % UKURAN` cukup untuk belajar; untuk string dipakai `std::hash<std::string>` (metode polinomial rolling)
- `std::optional` (C++17) — cara elegan mengembalikan "mungkin tidak ada" tanpa sentinel -1/nullptr

**map vs unordered_map**: `std::map` = Red-Black tree → O(log n) + data **selalu terurut** saat di-iterasi; `std::unordered_map` = hash table → O(1) rata-rata + urutan iterasi tidak bisa diandalkan. Butuh urutan → map; butuh kecepatan maksimal → unordered_map.

## 29.3 Graph: Model Apa Saja yang Tersambung

Graph = kumpulan **vertex (node)** dan **edge (jalur)** — model untuk: peta jalan, jaringan sosial, tautan web, jadwal kelas. Bisa *directed* (berarah, seperti tautan web) atau *undirected* (dua arah, seperti jalan raya), berbobot atau tidak.

Cara menyimpan di kode (dua opsi):
- **Adjacency list**: `vector<vector<int>>` — tiap vertex punya daftar tetangga. Hemat memori, pilihan default
- **Adjacency matrix**: matriks n×n boolean — cek "ada jalur?" O(1), tapi boros memori untuk graph jarang jalur

## 29.4 BFS & DFS: Dua Cara Menjelajahi Graph

**BFS (Breadth-First Search)** — jelajah melebar per lapisan, pakai **queue** (Modul 25 kembali!). **DFS (Depth-First Search)** — menyelam sedalam mungkin dulu, pakai **rekursi/stack**:

```cpp
#include <iostream>
#include <queue>
#include <vector>

class Graph {
private:
    int jumlahVertex;
    std::vector<std::vector<int>> adj;    // adjacency list

public:
    Graph(int n) : jumlahVertex(n), adj(n) {}

    void tambahJalur(int a, int b) {       // undirected: dua arah
        adj[a].push_back(b);
        adj[b].push_back(a);
    }

    void BFS(int mulai) const {            // jelajah melebar — pakai queue
        std::vector<bool> dikunjungi(jumlahVertex, false);
        std::queue<int> antrian;

        dikunjungi[mulai] = true;
        antrian.push(mulai);

        while (!antrian.empty()) {
            int v = antrian.front();
            antrian.pop();
            std::cout << v << ' ';
            for (int tetangga : adj[v])
                if (!dikunjungi[tetangga]) {
                    dikunjungi[tetangga] = true;
                    antrian.push(tetangga);
                }
        }
        std::cout << '\n';
    }

    void DFSHelper(int v, std::vector<bool>& dikunjungi) const {   // rekursif
        dikunjungi[v] = true;
        std::cout << v << ' ';
        for (int tetangga : adj[v])
            if (!dikunjungi[tetangga])
                DFSHelper(tetangga, dikunjungi);
    }

    void DFS(int mulai) const {
        std::vector<bool> dikunjungi(jumlahVertex, false);
        DFSHelper(mulai, dikunjungi);
        std::cout << '\n';
    }
};

int main() {
    Graph g(7);
    g.tambahJalur(0, 1);
    g.tambahJalur(0, 2);
    g.tambahJalur(1, 3);
    g.tambahJalur(1, 4);
    g.tambahJalur(2, 5);
    g.tambahJalur(2, 6);

    std::cout << "BFS dari 0: ";  g.BFS(0);   // 0 1 2 3 4 5 6 (per lapisan)
    std::cout << "DFS dari 0: ";  g.DFS(0);   // 0 1 3 4 2 5 6 (menyelam dulu)
    return 0;
}
```

Wajib perhatikan: struktur data Modul 25 **mengendalikan arah penjelajahan** — queue → BFS, stack/rekursi → DFS. (Output DFS tepatnya bisa berbeda antar urutan tambah jalur — itu normal.)

Kegunaan nyata: BFS = **jalur terpendek** (jumlah edge) di graph tak berbobot — navigasi, networking; DFS = deteksi siklus, pengelompokan komponen, puzzle/backtracking (mencari semua kemungkinan).

Level berikutnya (kompetitif/profesional): Dijkstra (jalur terpendek berbobot — pakai `priority_queue`), Kruskal/Prim (minimum spanning tree). Fondasinya sudah semua ada di tanganmu.

---

# MODUL 30: PROJECT AKHIR — APLIKASI INVENTARIS (OOP + DSA)

Semua materi Level 1–4 disatukan dalam satu program utuh: **aplikasi inventaris barang berbasis console**. Fitur: tambah, cari **binary search**, urutkan **merge sort**, hapus, laporan — dengan OOP (class + encapsulation), exception (validasi), dan analisis Big-O.

## 30.1 Desain

```
┌─ class Barang ────── class Inventaris ────────────┐
│ - kode (int)        - vector<Barang> data         │
│ - nama, stok        - cariKode() → binary search  │
│ - operator<<        - urutkan()  → merge sort     │
│ - operator<         - tambah/hapus (cek duplikat) │
└───────────────────── exception InventarisError ───┘
```

Keputusan algoritmik yang disengaja: data **selalu dijaga terurut** setiap kali diubah, sehingga pencarian selalu O(log n) tanpa sort ulang per pencarian.

## 30.2 Kode Lengkap

```cpp
#include <algorithm>
#include <iostream>
#include <stdexcept>
#include <string>
#include <vector>

// ====== EXCEPTION KUSTOM (Modul 22) ======
class InventarisError : public std::runtime_error {
public:
    explicit InventarisError(const std::string& pesan)
        : std::runtime_error(pesan) {}
};

// ====== CLASS DATA (Modul 14-17) ======
class Barang {
private:
    int kode;
    std::string nama;
    int stok;

public:
    Barang(int k, std::string n, int s) : kode(k), nama(n), stok(s) {}

    int getKode() const { return kode; }
    const std::string& getNama() const { return nama; }
    int getStok() const { return stok; }

    bool operator<(const Barang& lain) const { return kode < lain.kode; }   // untuk sorting

    friend std::ostream& operator<<(std::ostream& out, const Barang& b) {
        return out << '[' << b.kode << "] " << b.nama << " — stok: " << b.stok;
    }
};

// ====== CLASS LOGIKA (Modul 19 + 26 + 27) ======
class Inventaris {
private:
    std::vector<Barang> data;    // SELALU terurut berdasarkan kode

    // --- merge sort (Modul 26), versi vector yang bersih ---
    static void merge(std::vector<Barang>& v, int kiri, int tengah, int kanan) {
        std::vector<Barang> kiriBagi(v.begin() + kiri, v.begin() + tengah + 1);
        std::vector<Barang> kananBagi(v.begin() + tengah + 1, v.begin() + kanan + 1);
        size_t i = 0, j = 0;
        size_t k = static_cast<size_t>(kiri);
        while (i < kiriBagi.size() && j < kananBagi.size())
            v[k++] = (kananBagi[j] < kiriBagi[i]) ? kananBagi[j++] : kiriBagi[i++];
        while (i < kiriBagi.size())  v[k++] = kiriBagi[i++];
        while (j < kananBagi.size()) v[k++] = kananBagi[j++];
    }

    static void mergeSort(std::vector<Barang>& v, int kiri, int kanan) {
        if (kiri >= kanan) return;
        int tengah = kiri + (kanan - kiri) / 2;
        mergeSort(v, kiri, tengah);
        mergeSort(v, tengah + 1, kanan);
        merge(v, kiri, tengah, kanan);
    }

    // --- binary search (Modul 27) — data pasti terurut ---
    int cariPosisi(int kode) const {
        int kiri = 0, kanan = static_cast<int>(data.size()) - 1;
        while (kiri <= kanan) {
            int tengah = kiri + (kanan - kiri) / 2;
            if (data[static_cast<size_t>(tengah)].getKode() == kode) return tengah;
            if (data[static_cast<size_t>(tengah)].getKode() < kode) kiri = tengah + 1;
            else kanan = tengah - 1;
        }
        return -1;
    }

public:
    void tambah(const Barang& b) {
        if (cariPosisi(b.getKode()) != -1)
            throw InventarisError("kode " + std::to_string(b.getKode()) + " sudah ada");
        // sisip di posisi yang benar agar tetap terurut (lower_bound — Modul 27)
        auto pos = std::lower_bound(data.begin(), data.end(), b);
        data.insert(pos, b);                    // O(n) per insert — trade-off sadar
    }

    void hapus(int kode) {
        int pos = cariPosisi(kode);
        if (pos == -1)
            throw InventarisError("kode " + std::to_string(kode) + " tidak ditemukan");
        data.erase(data.begin() + pos);
    }

    const Barang* cari(int kode) const {        // pointer (bisa nullptr) karena read-only
        int pos = cariPosisi(kode);
        return (pos == -1) ? nullptr : &data[static_cast<size_t>(pos)];
    }

    void urutkanNama() {                        // versi sort lanjutan pakai std::sort
        std::sort(data.begin(), data.end(),
                  [](const Barang& a, const Barang& b) {
                      return a.getNama() < b.getNama();
                  });                            // lambda (C++11): fungsi tanpa nama
    }

    void urutkanKode() { mergeSort(data, 0, static_cast<int>(data.size()) - 1); }

    void laporan() const {
        if (data.empty()) { std::cout << "(inventaris kosong)\n"; return; }
        for (const auto& b : data) std::cout << b << '\n';
        std::cout << "Total " << data.size() << " jenis barang\n";
    }
};

// ====== UI (Modul 11 — pola menu CRUD) ======
int main() {
    Inventaris inv;

    try {
        inv.tambah(Barang(103, "Pensil", 100));
        inv.tambah(Barang(101, "Buku", 50));
        inv.tambah(Barang(102, "Penggaris", 30));
        // inv.tambah(Barang(101, "Duplikat", 1));   // akan lempar exception

        std::cout << "=== LAPORAN (terurut kode) ===\n";
        inv.laporan();

        if (const Barang* b = inv.cari(102))
            std::cout << "Cari 102 → " << *b << '\n';
        if (inv.cari(999) == nullptr)
            std::cout << "Cari 999 → tidak ada\n";

        inv.hapus(101);
        inv.urutkanNama();
        std::cout << "\n=== SETELAH HAPUS 101 & URUT NAMA ===\n";
        inv.laporan();
    }
    catch (const InventarisError& e) {
        std::cout << "Error inventaris: " << e.what() << '\n';
    }
    catch (const std::exception& e) {           // penangkap terakhir
        std::cout << "Error tak terduga: " << e.what() << '\n';
    }
    return 0;
}
```

## 30.3 Analisis & Pengembangan (Materi untuk "Diskusi" di Website)

Analisis Big-O versi ini (membiasakan membaca desain, bukan hanya kode):

| Operasi | Kompleksitas | Catatan |
|---|---|---|
| cari | O(log n) | binary search, data selalu terurut |
| tambah | O(n) | find posisi O(log n) + geser vector O(n) |
| hapus | O(n) | cari O(log n) + geser |
| urutkan (dari acak) | O(n log n) | merge sort |

Tantangan pengembangan (jadi soal latihan di website):
1. Ganti penyimpanan ke `std::map<int, Barang>` — cari/tambah jadi O(log n) tanpa geser; apakah semua operasi jadi lebih baik? (Bandingkan!)
2. Tambah fitur ubah stok, dan batasi stok tidak boleh negatif (exception)
3. Simpan/muat inventaris ke file (Modul 10) agar persisten
4. Naikkan ke GUI/web dengan `unordered_map` untuk lookup O(1) (Modul 29)

## 30.4 Pencapaian & Perjalananmu

Kalau sampai di sini, kamu telah menempuh:

```
Level Dasar (0-13)   : sintaks, alur, fungsi, pointer, array, string, file
Level 3 (14-22)      : class, encapsulation, polymorphism, STL, smart pointer
Level 4 (23-30)      : Big-O, linked list, stack/queue, sorting, searching,
                       tree, hash table, graph, project integrasi
```

Pintu berikutnya terbuka: kompetisi pemrograman (Codeforces/LeetCode), pengembangan game (Unreal/SDL), sistem besar (backend, embedded), atau C++ Modern lanjutan (concurrency, move semantics). Fondasinya sudah di tanganmu — selanjutnya adalah jam terbang. 🚀

---

## LAMPIRAN: KESALAHAN UMUM DSA PEMULA (CHEAT SHEET)

| Gejala | Penyebab paling umum | Solusi |
|---|---|---|
| Segfault saat traverse linked list | kondisi `cur->next != nullptr` melupakan node terakhir | loop `cur != nullptr`, akses `cur->next` di dalam body |
| Memory leak di linked list/tree | hapus node tanpa `delete`, atau class tanpa destructor | simpan `next` dulu, `delete cur`, lanjut; tulis destructor |
| Node hilang setelah insert | memutus tautan sebelum menyusun yang baru | susun tautan baru dulu (`baru->next = head`) |
| Program crash setelah queue habis | `tail` tidak direset saat `head` jadi nullptr | reset `tail = nullptr` bersamaan |
| Binary search hasil salah tanpa crash | data tidak terurut / formula overflow | pastikan terurut; pakai `kiri + (kanan-kiri)/2` |
| Merge sort menghasilkan duplikat/hilang | indeks merge salah (`tengah` tidak tepat di batas) | `tengah = kiri + (kanan-kiri)/2`; uji dengan n ganjil/genap |
| BST jadi lambat dengan data terurut | degenerasi jadi linear | pahami self-balancing (AVL/Red-Black); pakai `std::map` |
| Hash table makin lambat | load factor tinggi, tabrakan menumpuk | resize otomatis saat load factor > 0.75 |
| BFS/DFS tidak mengunjungi semua node | lupa tandai `dikunjungi` saat push (BFS) → node dobel antrian | tandai saat **push**, bukan saat pop |
| Bubble sort "tidak berubah tapi lambat" | tanpa early-exit pada data terurut | tambahkan flag `tertukar` |

**SELESAI — Modul 23–30. Kurikulum inti C++ (Level Dasar → 3 → 4) tuntas.**
