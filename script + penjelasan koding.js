
        //  Jelaskan Kodingan ini apa 
        document.addEventListener('DOMContentLoaded', function() { // Menunggu seluruh elemen HTML dimuat terlebih dahulu sebelum menjalankan skrip. Mencegah error karena mencoba mengakses elemen yang belum ada di halaman.
            
            //  Jelaskan Kodingan ini apa 
            const display = document.getElementById('display'); // Mengambil elemen <input> dengan id="display". Digunakan untuk menampilkan angka dan hasil kalkulasi.
            const statusImage = document.getElementById('statusImage'); // Mengambil elemen <img> dengan id="statusImage". Digunakan untuk menampilkan gambar status kalkulator (normal, sukses, error).
            const buttons = document.querySelectorAll('.btn-calc'); // Mengambil semua elemen dengan kelas btn-calc (semua tombol kalkulator). Digunakan untuk menambahkan event listener agar tombol bisa ditekan dan men-trigger aksi tertentu.

            //  Jelaskan Kodingan ini apa 
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator'; //URL gambar untuk status default/normal kalkulator, misalnya ketika kalkulator baru dibuka atau belum ada operasi.
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!'; // URL gambar untuk status sukses, ditampilkan saat perhitungan berhasil.
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!'; // URL gambar untuk status error, ditampilkan saat ada kesalahan input atau perhitungan gagal.

            /**
              Jelaskan Kodingan ini apa 
             */
            function changeImage(state) { // state : Parameter yang menentukan kondisi kalkulator: 'success', 'error', atau 'normal'.
                if (state === 'success') { // gambar hijau dan teks “Perhitungan Sukses”
                    statusImage.src = imgSuccess; //statusImage.src = ...Mengubah sumber gambar (src) sesuai kondisi.
                    statusImage.alt = "Perhitungan Sukses"; // statusImage.alt = ... Mengubah teks alternatif gambar untuk aksesibilitas atau ketika gambar gagal dimuat.
                } else if (state === 'error') { // if/else : Mengecek kondisi state dan mengganti gambar serta teks sesuai dengan hasil kalkulasi:
                    statusImage.src = imgError; // gambar merah dan teks “Error Perhitungan”
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jelaskan Kodingan ini apa 
                    statusImage.src = imgNormal; // gambar normal kalkulator.
                    statusImage.alt = "Status Kalkulator"; 
                }
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            function clearDisplay() { // Berfungsi unyuk mengosongkan layar kalkulator dan mengembalikan status gambar ke normal.
                display.value = ''; // Menghapus semua isi pada input layar kalkulator, sehingga tampilan menjadi kosong
                changeImage('normal'); // Memanggil fungsi changeImage untuk mengatur gambar status kembali ke default (normal).
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            function deleteLastChar() { // Menghapus karakter terakhir di layar kalkulator. 
                display.value = display.value.slice(0, -1); // slice(0, -1) artinya mengambil semua karakter dari posisi 0 sampai satu karakter sebelum akhir. Digunakan saat tombol DEL ditekan.
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            function appendToDisplay(value) { // Menambahkan nilai baru ke layar kalkulator. Misalnya menambahkan angka atau operator ketika tombol diklik. Digunakan saat tombol angka atau simbol (+, -, *, /, %) ditekan
                display.value += value;
            }

            /**
              Jelaskan Kodingan ini apa 
             */
            function calculateResult() { // Membuat fungsi yang bisa dipanggil untuk menghitung hasil operasi matematika yang ditampilkan di layar kalkulator.
                //  Jelaskan Kodingan ini apa 
                if (display.value === '') { // Mengecek apakah layar kalkulator kosong. Jika kosong, berarti tidak ada input untuk dihitung.
                    changeImage('error'); // Mengganti gambar status menjadi error, memberi tanda visual ada masalah.
                    display.value = 'Kosong!'; // Menampilkan pesan “Kosong!” di layar kalkulator.
                    //  Jelaskan Kodingan ini apa 
                    setTimeout(clearDisplay, 1500); // Menunda eksekusi fungsi clearDisplay() selama 1,5 detik. Setelah itu layar kalkulator akan dikosongkan otomatis.
                    return; // Menghentikan eksekusi fungsi lebih lanjut karena tidak ada nilai untuk dihitung.
                }

                try { // Blok ini digunakan untuk mencoba menjalankan kode yang berpotensi menimbulkan error. Jika ada kesalahan saat perhitungan, eksekusi berpindah ke blok catch
                    //  Jelaskan Kodingan ini apa 
                    let result = eval(display.value 
                        // eval() mengeksekusi string yang berisi ekspresi matematika, misal "5+3*2".
                        
                        .replace(/%/g, '/100') //  mengganti simbol % dengan /100 supaya kalkulator bisa menghitung persentase (misal 50% menjadi 50/100).
                        // Hasil perhitungan disimpan di variabel result.
                        
                    ); 
                    
                    //  Jelaskan Kodingan ini apa 
                    if (isFinite(result)) { // Mengecek apakah hasil result adalah bilangan valid (tidak Infinity atau NaN). 
                        display.value = result;
                        changeImage('success'); //  Jika valid, tampilkan di layar dan ubah gambar menjadi sukses
                    } else {
                        throw new Error("Hasil tidak valid"); // Jika tidak valid, lempar error agar masuk ke blok catch.
                    }

                } catch (error) { 
                    console.error("Error kalkulasi:", error); // Menangkap kesalahan saat perhitungan
                    display.value = 'Error'; Menampilkan kata "Error" di layar kalkulator.
                    changeImage('error'); //  Mengubah gambar status menjadi error.
                    setTimeout(clearDisplay, 1500); // Menjadwalkan clearDisplay() untuk membersihkan layar setelah 1,5 detik
                }
            }


            //  Jelaskan Kodingan ini apa 
            buttons.forEach(button => { // Mengulangi semua tombol kalkulator (.btn-calc) agar masing-masing bisa diberi event klik.
                button.addEventListener('click', () => { // Menetapkan fungsi yang dijalankan ketika tombol diklik.
                    const value = button.getAttribute('data-value'); // Mengambil nilai dari atribut data-value tombol, misal "1", "+", "C".

                    //  Jelaskan Kodingan ini apa 
                    switch(value) { // Menentukan aksi berdasarkan nilai tombol:
                        case 'C': 
                            //  Jelaskan Kodingan ini apa 
                            clearDisplay(); //panggil clearDisplay() untuk mengosongkan layar.
                            break;
                        case 'DEL':  
                            //  Jelaskan Kodingan ini apa 
                            deleteLastChar(); // panggil deleteLastChar() untuk menghapus karakter terakhir.
                            break;
                        case '=':
                            //  Jelaskan Kodingan ini apa 
                            calculateResult(); / panggil calculateResult() untuk menghitung hasil.
                            break;
                        default: // untuk angka dan operator:
                            //  Jelaskan Kodingan ini apa 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay(); // jika status gambar sebelumnya sukses atau error, bersihkan dulu layar.
                            }
                            appendToDisplay(value); // Tambahkan karakter tombol ke layar dengan appendToDisplay(value).
                            break;
                    }
                });
            });

            //  Jelaskan Kodingan ini apa 
            document.addEventListener('keydown', (e) => { // Mendaftarkan fungsi untuk dijalankan setiap kali ada tombol keyboard ditekan.
                const key = e.key; // Menyimpan tombol yang ditekan dalam variabel key.

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) { // Mengecek apakah tombol yang ditekan adalah angka, titik desimal, atau operator matematika
                        clearDisplay(); // Jika layar sebelumnya menampilkan sukses atau error, layar dikosongkan dulu.
                    }
                    appendToDisplay(key); // Menambahkan karakter tombol ke layar dengan appendToDisplay(key).
                    e.preventDefault(); //  mencegah aksi default browser (misal scroll atau submit form).
                } else if (key === 'Enter' || key === '=') { // menghitung hasil dengan calculateResult().
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') { // menghapus karakter terakhir dengan deleteLastChar().
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') { // mengosongkan layar dengan clearDisplay().
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
    