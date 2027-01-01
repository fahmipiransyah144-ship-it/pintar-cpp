# CHEATSHEET C++ — REFERENSI SINTAKS CEPAT

> Referensi satu-halaman per topik untuk website belajar C++ (Fahmi).
> Disusun mengikuti struktur modul Level Dasar → Level 4. Bisa dijadikan halaman "Cheat Sheet" yang dibuka kapan saja saat ngoding.

## 🟢 Dasar

### Hello World & I/O
```cpp
#include <iostream>
int main() {
    std::cout << "Hello" << 2026 << '\n';   // output
    std::cin >> x;                          // input (berhenti di spasi)
    std::getline(std::cin, s);              // baca satu baris penuh
    return 0;
}
```

### Tipe Data
```cpp
int x = 5;            // bilangan bulat (±2.1 miliar)
long long x = 9e18;   // besar
double d = 3.14;      // desimal (utamakan double)
char c = 'A';         // satu karakter (kutip satu)
bool b = true;        // logika
auto y = x;           // tipe disimpulkan compiler (C++11)
```

### Operator Kunci
```cpp
+ - * / %        // % hanya integer; 5/2=2 (integer!), 5.0/2=2.5
== != < <= > >=  // perbandingan (jangan tertukar dengan =)
&& || !          // AND, OR, NOT
a += 5; i++; --i // compound & increment
kondisi ? a : b  // ternary
x & y; x << 2    // bitwise & geser
static_cast<double>(x)  // konversi tipe (cara modern)
```

### Kontrol Alur
```cpp
if (a > 5) { ... } else if (...) { ... } else { ... }
switch (x) { case 1: ...; break; default: ...; }
while (kondisi) { ... }
do { ... } while (kondisi);          // pasti jalan 1x
for (int i = 0; i < n; ++i) { ... }
break;  continue;
```

### Fungsi
```cpp
int kuadrat(int x) { return x * x; }
void cetak(std::string s);           // void = tanpa kembalian
int faktorial(int n) {               // rekursi
    if (n <= 1) return 1;            // base case WAJIB
    return n * faktorial(n - 1);
}
void tukar(int& a, int& b);          // pass by reference
```

### Pointer & Reference
```cpp
int a = 5;
int* p = &a;     // p = alamat a
*p = 10;         // ubah isi lewat pointer → a = 10
int& alias = a;  // julukan a
p = nullptr;     // tidak menunjuk ke mana-mana
```

### Array & Vector
```cpp
int arr[5] = {1,2,3,4,5};            // index 0..4
std::vector<int> v = {1, 2, 3};
v.push_back(4);  v.pop_back();
v.size();  v.empty();  v.front();  v.back();
v.at(i);         // akses tercek batas (lempar exception)
v.insert(v.begin()+1, 99);  v.erase(v.begin()+1);
v.reserve(1000);              // siapkan kapasitas
for (int x : v) ...           // range-based
for (int& x : v) x *= 2;      // ubah asli (pakai &!)
std::vector<std::vector<int>> grid(n, std::vector<int>(m));
```

### String
```cpp
std::string s = "halo";
s.length();  s.size();
s + " dunia";  s += "!";
s.substr(2, 3);                    // mulai index 2, ambil 3
s.find("lo");                      // index atau string::npos
s.replace(pos, len, "x");
s[i];                              // akses per karakter
if (s.find("x") != std::string::npos) { ... }
```

### Struct, Enum, File
```cpp
struct Mahasiswa { std::string nama; double ipk; };
Mahasiswa m{"Fahmi", 3.75};
m.nama;                            // akses anggota

enum Hari { SENIN, SELASA };       // 0, 1, ...
enum class Status { LULUS };       // aman: Status::LULUS

#include <fstream>
std::ofstream out("data.txt", std::ios::app);   // tulis (app = tambah)
std::ifstream in("data.txt");
std::string baris;
while (std::getline(in, baris)) { ... }
```

## 🟡 OOP & STL

### Class
```cpp
class Lingkaran {
private:
    double r;
public:
    Lingkaran(double r) : r(r) {}       // constructor + initializer list
    ~Lingkaran();                       // destructor
    double luas() const { return 3.14159 * r * r; }   // const method
    void setR(double nr) { if (nr > 0) r = nr; }
};
Lingkaran l(7);
```

### OOP Lanjutan
```cpp
class Hewan {
public:
    virtual void suara() const { ... }      // virtual = polymorphism
    virtual ~Hewan() = default;             // WAJIB virtual destructor
};
class Kucing : public Hewan {
public:
    void suara() const override { ... }     // selalu tulis override
};
class Bentuk {                              // abstract class
public:
    virtual double luas() const = 0;        // pure virtual
};
Hewan* h = new Kucing();                    // dipilih saat runtime
```

### Template & Exception
```cpp
template <typename T> T maks(T a, T b) { return a > b ? a : b; }
template <typename T> class Kotak { T isi; ... };
Kotak<int> k;

#include <stdexcept>
throw std::invalid_argument("salah");
try { ... } catch (const std::exception& e) { e.what(); }
// catch spesifik di ATAS catch umum (const std::exception&)
```

### Smart Pointers
```cpp
auto p = std::make_unique<Barang>(args);    // pemilik tunggal
auto s = std::make_shared<Barang>(args);    // pemilik bersih (use_count)
p->metode();   // dipakai seperti pointer
// Aturan modern: hampir tidak perlu new/delete mentah
```

### STL Containers
```cpp
std::map<std::string,int> m;
m["kunci"] = 1;                     // buat entry jika belum ada!
if (m.count("k")) ...               // cek TANPA membuat entry
for (const auto& [k, v] : m) ...    // terurut by kunci

std::set<int> s;  s.insert(3);  s.count(3);   // unik & terurut

std::stack<int> st; st.push(x); st.top(); st.pop();   // LIFO
std::queue<int> q; q.push(x); q.front(); q.pop();     // FIFO

std::sort(v.begin(), v.end());
std::find(v.begin(), v.end(), nilai);
std::lower_bound(v.begin(), v.end(), x);   // posisi sisip terurut
```

## 🔵 DSA

### Linked List
```cpp
struct Node { int data; Node* next; Node(int d) : data(d), next(nullptr) {} };
Node* baru = new Node(x); baru->next = head; head = baru;   // pushFront
for (Node* cur = head; cur != nullptr; cur = cur->next) ...  // traversal
// hapus: berdiri di node SEBELUMNYA, simpan next dulu, delete
```

### Stack & Queue Manual
```cpp
// Stack: push = sisip depan, pop = hapus depan (O(1), cukup head)
// Queue: enqueue di TAIL, dequeue di HEAD (simpan 2 pointer!)
// ⚠️ queue habis → head = nullptr → WAJIB tail = nullptr juga
```

### Sorting & Searching
```cpp
// bubble/selection/insertion: O(n²) — pahami konsepnya
// merge/quick: O(n log n) — divide & conquer
// std::sort: pakai ini di kode nyata
int tengah = kiri + (kanan - kiri) / 2;    // binary search; HINDARI (kiri+kanan)/2
```

### BST
```cpp
struct Node { int data; Node *kiri, *kanan; };
// aturan: kiri < node < kanan
// insert/cari/hapus: rekursif, O(log n) jika seimbang
// inorder (kiri-node-kanan) = terurut
// hapus node 2 anak: ganti dengan successor (terkecil subtree kanan)
```

### Hash Table & Graph
```cpp
// hash: index = kunci % UKURAN; collision → chaining (bucket = list)
// load factor tinggi → resize

std::vector<std::vector<int>> adj(n);      // adjacency list
adj[a].push_back(b); adj[b].push_back(a);  // undirected
// BFS: queue + tandai dikunjungi SAAT PUSH
// DFS: rekursi + tandai saat masuk
```

## 📊 Tabel Ringkas Big-O

| Struktur | Akses | Cari | Insert |
|---|---|---|---|
| vector | O(1) | O(n) | O(1) belakang / O(n) tengah |
| map/set | — | O(log n) | O(log n) |
| unordered_map | — | O(1) avg | O(1) avg |
| stack/queue | O(1) top/front | — | O(1) |
| linked list | O(n) | O(n) | O(1) di head |
| BST seimbang | — | O(log n) | O(log n) |
| BST degenerate | — | O(n) ⚠️ | O(n) |

## 🐞 Debug Cepat

| Gejala | Cek pertama |
|---|---|
| `expected ';'` | baris sebelum error |
| `'cout' not declared` | `#include <iostream>` / `std::` |
| `undefined reference` | lupa sertakan `.cpp` saat compile |
| Segfault | pointer null? index out-of-bounds? |
| Loop tak berhenti | ada `++i`? |
| Nilai tak berubah | pass by reference? |
| hasil bagi 0/2.0 aneh | integer division → cast ke double |
| getline terlewati | `cin.ignore()` setelah `cin >>` |
| polymorphism tak jalan | `virtual` + akses via pointer/reference |
| BFS dobel | tandai visited saat push |
