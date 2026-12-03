// ========================================
// UCHI PARFUM - SCRIPT UTAMA
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("=================================");
    console.log("UCHI PARFUM - Script aktif");
    console.log("=================================");


    // ========================================
    // CONTAINER UTAMA
    // ========================================

    // Cari container tempat semua card parfum berada
    const container =
        document.querySelector(".container") ||
        document.querySelector("main") ||
        document.body;


    // ========================================
    // CEK JUMLAH CARD
    // ========================================

    console.log(
        "📦 Total card:",
        container.querySelectorAll(".card").length
    );

    console.log(
        "🎯 Total card-header:",
        container.querySelectorAll(".card-header").length
    );

    console.log(
        "🗄️ Total card-body:",
        container.querySelectorAll(".card-body").length
    );


    // ========================================
    // AMBIL FOOTER
    // ========================================

    const footer =
        container.querySelector(".footer");


    // ========================================
    // LEPASKAN FOOTER DULU
    // SUPAYA TIDAK IKUT DIURUTKAN
    // ========================================

    if (footer) {
        footer.remove();
    }


    // ========================================
    // AMBIL SEMUA CARD PARFUM
    // ========================================

    let cards = Array.from(
        container.querySelectorAll(".card")
    );


    console.log(
        "Jumlah card ditemukan:",
        cards.length
    );


    // ========================================
    // URUTKAN PRODUK A-Z
    // ========================================

    cards.sort(function (a, b) {

        const namaA =
            a.querySelector(".card-info h3")
                ?.textContent
                .trim() || "";

        const namaB =
            b.querySelector(".card-info h3")
                ?.textContent
                .trim() || "";

        return namaA.localeCompare(
            namaB,
            "id"
        );

    });


    // ========================================
    // MASUKKAN CARD KEMBALI
    // ========================================

    cards.forEach(function (card) {

        container.appendChild(card);

    });


    // ========================================
    // FOOTER SELALU PALING BAWAH
    // ========================================

    if (footer) {

        container.appendChild(footer);

        console.log(
            "Footer berhasil dipindahkan ke paling bawah"
        );

    } else {

        console.log(
            "INFO: Footer tidak ditemukan"
        );

    }


    // ========================================
    // BUKA / TUTUP CARD
    // ========================================

    document.addEventListener(
        "click",
        function (event) {

            const header =
                event.target.closest(
                    ".card-header"
                );


            // Bukan header card
            if (!header) return;


            // Cari card induk
            const card =
                header.closest(".card");


            // Cari card-body
            // di dalam card yang sama
            const body =
                card?.querySelector(
                    ".card-body"
                );


            // Kalau tidak ditemukan
            if (!body) {

                console.log(
                    "Card body tidak ditemukan"
                );

                return;
            }


            // Cari tanda panah
            const icon =
                header.querySelector(
                    ".arrow"
                );


            // Buka / tutup
            body.classList.toggle(
                "open"
            );


            // Ubah tanda panah
            if (icon) {

                if (
                    body.classList.contains(
                        "open"
                    )
                ) {

                    icon.textContent = "⌃";

                } else {

                    icon.textContent = "⌄";

                }

            }

        }
    );


    // ========================================
    // TOTAL JUMLAH PRODUK
    // ========================================

    const totalProdukElement =
        document.getElementById(
            "total-produk"
        );


    if (totalProdukElement) {

        totalProdukElement.textContent =
            cards.length;

        console.log(
            "Total produk:",
            cards.length
        );

    } else {

        console.log(
            "INFO: #total-produk tidak ditemukan"
        );

    }


    // ========================================
    // SEARCH BAR
    // ========================================
    //
    // Bisa mencari:
    // 1. Nama parfum
    // 2. Kategori
    // 3. Deskripsi
    // 4. Dominant Notes
    // 5. Element Notes
    //
    // ========================================

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    // Kalau search input tidak ada
    if (!searchInput) {

        console.log(
            "INFO: #searchInput tidak ditemukan"
        );

    } else {

        console.log(
            "🔎 Search bar aktif"
        );


        searchInput.addEventListener(
            "input",
            function () {

                // Ambil kata yang diketik
                const keyword =
                    this.value
                        .toLowerCase()
                        .trim();


                // Periksa semua card
                cards.forEach(
                    function (card) {


                        // ========================================
                        // NAMA PARFUM
                        // ========================================

                        const namaParfum =
                            card.querySelector(
                                ".card-info h3"
                            )
                            ?.textContent
                            .toLowerCase() || "";


                        // ========================================
                        // KATEGORI
                        // ========================================

                        const kategori =
                            card.querySelector(
                                ".kategori"
                            )
                            ?.textContent
                            .toLowerCase() || "";


                        // ========================================
                        // DESKRIPSI
                        // ========================================

                        const deskripsi =
                            card.querySelector(
                                ".deskripsi"
                            )
                            ?.textContent
                            .toLowerCase() || "";


                        // ========================================
                        // DOMINANT NOTES
                        // ========================================

                        const dominantNotes =
                            card.querySelector(
                                ".dominant-notes"
                            )
                            ?.textContent
                            .toLowerCase() || "";


                        // ========================================
                        // ELEMENT NOTES
                        // ========================================

                        const elementNotes =
                            card.querySelector(
                                ".element-notes"
                            )
                            ?.textContent
                            .toLowerCase() || "";


                        // ========================================
                        // SEMUA ISI CARD
                        // ========================================

                        const semuaIsiCard =
                            card.textContent
                                .toLowerCase();


                        // ========================================
                        // CEK HASIL PENCARIAN
                        // ========================================

                        const ditemukan =
                            keyword === "" ||

                            namaParfum.includes(
                                keyword
                            ) ||

                            kategori.includes(
                                keyword
                            ) ||

                            deskripsi.includes(
                                keyword
                            ) ||

                            dominantNotes.includes(
                                keyword
                            ) ||

                            elementNotes.includes(
                                keyword
                            ) ||

                            semuaIsiCard.includes(
                                keyword
                            );


                        // ========================================
                        // TAMPILKAN / SEMBUNYIKAN CARD
                        // ========================================

                        if (ditemukan) {

                            card.style.display = "";

                        } else {

                            card.style.display =
                                "none";

                        }

                    }
                );

            }
        );

    }


    // ========================================
    // SPLASH SCREEN
    // ========================================

    window.addEventListener(
        "load",
        function () {

            const splash =
                document.getElementById(
                    "splash-screen"
                );


            if (!splash) return;


            setTimeout(
                function () {

                    splash.classList.add(
                        "hide"
                    );

                },
                2000
            );

        }
    );


});