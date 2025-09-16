document.addEventListener('DOMContentLoaded', () => {
    // === ELEMEN DOM ===
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');

    const startBtn = document.getElementById('start-btn');
    const studentNameInput = document.getElementById('student-name');
    const studentClassInput = document.getElementById('student-class');

    const questionNumberEl = document.getElementById('question-number');
    const totalQuestionsEl = document.getElementById('total-questions');
    const questionTextEl = document.getElementById('question-text');
    const answerButtonsEl = document.getElementById('answer-buttons');
    const nextBtn = document.getElementById('next-btn');
    const hintBtn = document.getElementById('hint-btn');
    const hintTextEl = document.getElementById('hint-text');

    const resultInfoEl = document.getElementById('result-info');
    const scoreTextEl = document.getElementById('score-text');
    const summaryContainerEl = document.getElementById('summary-container');
    const restartBtn = document.getElementById('restart-btn');

    // === DATA KUIS ===
    const quizQuestions = [
    {
      questionNumber: 1,
      question: "Hitunglah nilai dari:\na) −7 + 15\nb) −5 − (−11)",
      answerOptions: [
        {text: "a) 8\nb) 6", isCorrect: true, rationale: "Perhitungan yang benar: −7+15=8 dan −5−(−11) = −5+11=6."},
        {text: "a) -22\nb) -16", isCorrect: false, rationale: "Kedua jawaban keliru. Perhatikan aturan penjumlahan dan pengurangan bilangan bulat."},
        {text: "a) 8\nb) -16", isCorrect: false, rationale: "Bagian (a) benar, tetapi bagian (b) salah dalam menghitung pengurangan dengan bilangan negatif."},
        {text: "a) -8\nb) 6", isCorrect: false, rationale: "Bagian (b) benar, tetapi bagian (a) salah dalam menjumlahkan bilangan positif dan negatif."}
      ],
      hint: "Ingat bahwa mengurangi bilangan negatif sama dengan menambahkan nilai positifnya."
    },
    {
      questionNumber: 2,
      question: "Isi bagian yang kosong dengan bilangan bulat yang benar:\na) ... × -4 = 28\nb) ... ÷ -3 = -9",
      answerOptions: [
        {text: "a) 7\nb) 27", isCorrect: false, rationale: "Bagian (b) benar, tetapi pada bagian (a), hasil perkalian bilangan positif dengan negatif seharusnya negatif."},
        {text: "a) -7\nb) 27", isCorrect: true, rationale: "Perhitungan yang benar: -7 × -4 = 28 dan 27 ÷ -3 = -9."},
        {text: "a) -7\nb) -27", isCorrect: false, rationale: "Bagian (a) benar, tetapi pada bagian (b), hasil pembagian dua bilangan negatif seharusnya positif."},
        {text: "a) 7\nb) -27", isCorrect: false, rationale: "Kedua jawaban tidak konsisten dengan aturan tanda dalam operasi perkalian dan pembagian."}
      ],
      hint: "Perhatikan tanda positif dan negatif dari hasil akhir untuk menentukan tanda bilangan yang hilang."
    },
    {
      questionNumber: 3,
      question: "Temukan Kelipatan Persekutuan Terkecil (KPK) dari 8 dan 12.",
      answerOptions: [
        {text: "48", isCorrect: false, rationale: "Ini adalah kelipatan persekutuan, tetapi bukan yang terkecil."},
        {text: "24", isCorrect: true, rationale: "Kelipatan 8: 8, 16, 24, 32... Kelipatan 12: 12, 24, 36... KPK-nya adalah 24."},
        {text: "4", isCorrect: false, rationale: "Ini adalah Faktor Persekutuan Terbesar (FPB), bukan KPK."}
      ],
      hint: "Buat daftar kelipatan dari setiap angka sampai Anda menemukan kelipatan pertama yang sama."
    },
    {
      questionNumber: 4,
      question: "Temukan Faktor Persekutuan Terbesar (FPB) dari 30 dan 45.",
      answerOptions: [
        {text: "5", isCorrect: false, rationale: "Ini adalah faktor persekutuan, tetapi bukan yang terbesar."},
        {text: "15", isCorrect: true, rationale: "Faktor 30: 1, 2, 3, 5, 6, 10, 15, 30. Faktor 45: 1, 3, 5, 9, 15, 45. FPB-nya adalah 15."},
        {text: "90", isCorrect: false, rationale: "Ini adalah KPK, bukan FPB."}
      ],
      hint: "Cari semua faktor dari setiap bilangan dan temukan faktor terbesar yang dimiliki keduanya."
    },
    {
      questionNumber: 5,
      question: "Hitunglah nilai dari √64 - ³√64.",
      answerOptions: [
        {text: "0", isCorrect: false, rationale: "Akar kuadrat dan akar pangkat tiga dari 64 tidak sama."},
        {text: "4", isCorrect: true, rationale: "√64 = 8 dan ³√64 = 4. Maka, 8 - 4 = 4."},
        {text: "12", isCorrect: false, rationale: "Ini adalah hasil penjumlahan, bukan pengurangan."}
      ],
      hint: "Cari bilangan yang jika dikuadratkan hasilnya 64, dan bilangan yang jika dipangkatkan tiga hasilnya 64, lalu hitung selisihnya."
    },
    {
      questionNumber: 6,
      question: "Akar pangkat tiga dari sebuah bilangan adalah 5. Berapakah akar kuadrat dari bilangan tersebut?",
      answerOptions: [
        {text: "25", isCorrect: false, rationale: "25 adalah bilangan aslinya, bukan akar kuadratnya."},
        {text: "5", isCorrect: false, rationale: "5 adalah akar pangkat tiga, bukan akar kuadratnya."},
        {text: "√125", isCorrect: true, rationale: "Bilangannya adalah 5³ = 125. Akar kuadratnya adalah √125."}
      ],
      hint: "Pertama, temukan bilangan aslinya dengan memangkatkan tiga nilai akar pangkat tiganya."
    },
    {
      questionNumber: 7,
      question: "FPB dari dua bilangan adalah 6. KPK dari kedua bilangan tersebut adalah 36. Jika salah satu bilangannya adalah 12, berapakah bilangan yang lainnya?",
      answerOptions: [
        {text: "6", isCorrect: false, rationale: "Jika bilangannya 6 dan 12, KPK-nya adalah 12, bukan 36."},
        {text: "18", isCorrect: true, rationale: "Menggunakan rumus (a * b = FPB * KPK), maka 12 × b = 6 × 36, sehingga b = 216 / 12 = 18."},
        {text: "24", isCorrect: false, rationale: "Jika bilangannya 12 dan 24, FPB-nya adalah 12, bukan 6."}
      ],
      hint: "Ingatlah sifat bahwa hasil kali dua bilangan sama dengan hasil kali FPB dan KPK mereka."
    },
    {
      questionNumber: 8,
      question: "Bilangan 7*24 memiliki satu digit yang diganti dengan *. Bilangan ini habis dibagi 3. Temukan semua kemungkinan nilai dari *.",
      answerOptions: [
        {text: "1, 4, 7", isCorrect: false, rationale: "Jika * adalah 1, jumlahnya 14 (tidak habis dibagi 3)."},
        {text: "2, 5, 8", isCorrect: true, rationale: "Jumlah digit yang ada: 7+2+4=13. Agar habis dibagi 3, jumlah total harus kelipatan 3 (15, 18, 21). Nilai * yang memenuhi adalah 15-13=2, 18-13=5, 21-13=8."},
        {text: "0, 3, 6, 9", isCorrect: false, rationale: "Nilai-nilai ini tidak akan membuat jumlah total digit menjadi kelipatan 3."}
      ],
      hint: "Sebuah bilangan habis dibagi 3 jika jumlah semua digitnya merupakan kelipatan 3."
    },
    {
      questionNumber: 9,
      question: "Hasil kali dua bilangan bulat adalah -40. Jumlah kedua bilangan tersebut adalah 3. Temukan kedua bilangan tersebut.",
      answerOptions: [
        {text: "10 dan -4", isCorrect: false, rationale: "Hasil kalinya benar (-40), tetapi jumlahnya adalah 6, bukan 3."},
        {text: "8 dan -5", isCorrect: true, rationale: "Hasil kali 8 × -5 = -40 dan jumlah 8 + (-5) = 3."},
        {text: "-8 dan 5", isCorrect: false, rationale: "Hasil kalinya benar (-40), tetapi jumlahnya adalah -3, bukan 3."}
      ],
      hint: "Cari pasangan faktor dari -40 dan periksa mana yang jika dijumlahkan hasilnya 3."
    },
    {
      questionNumber: 10,
      question: "Perhatikan pola berikut:\n3² = 9\n6² = 36\n12² = 144\n24² = 576\n\nGunakan pola tersebut untuk menemukan nilai dari 48².",
      answerOptions: [
        {text: "1152", isCorrect: false, rationale: "Ini adalah hasil dari 576 dikali 2, bukan dikali 4."},
        {text: "2304", isCorrect: true, rationale: "Pola menunjukkan basisnya dikali 2, sehingga hasilnya dikali 2²=4. Maka, 576 × 4 = 2304."},
        {text: "2209", isCorrect: false, rationale: "Ini adalah 47²."}
      ],
      hint: "Perhatikan bahwa basis bilangan pada setiap baris adalah dua kali lipat dari baris sebelumnya."
    },
    {
      questionNumber: 11,
      question: "Manakah di antara bilangan berikut yang habis dibagi 4?",
      answerOptions: [
        {text: "1234", isCorrect: false, rationale: "34 tidak habis dibagi 4."},
        {text: "2578", isCorrect: false, rationale: "78 tidak habis dibagi 4."},
        {text: "3148", isCorrect: true, rationale: "Dua digit terakhirnya, 48, habis dibagi 4 (48 ÷ 4 = 12)."}
      ],
      hint: "Sebuah bilangan habis dibagi 4 jika dua digit terakhirnya membentuk bilangan yang habis dibagi 4."
    },
    {
      questionNumber: 12,
      question: "Temukan Faktor Persekutuan Terbesar (FPB) dari 18, 24, dan 36.",
      answerOptions: [
        {text: "12", isCorrect: false, rationale: "12 bukan faktor dari 18."},
        {text: "6", isCorrect: true, rationale: "6 adalah bilangan terbesar yang dapat membagi habis 18, 24, dan 36."},
        {text: "3", isCorrect: false, rationale: "3 adalah faktor persekutuan, tetapi bukan yang terbesar."}
      ],
      hint: "Cari faktor dari bilangan terkecil (18) dan uji mana yang juga membagi bilangan lainnya."
    },
    {
      questionNumber: 13,
      question: "Temukan Kelipatan Persekutuan Terkecil (KPK) dari 3, 5, dan 6.",
      answerOptions: [
        {text: "60", isCorrect: false, rationale: "60 adalah kelipatan persekutuan, tetapi bukan yang terkecil."},
        {text: "90", isCorrect: false, rationale: "Ini adalah hasil kali ketiga bilangan, tetapi bukan KPK."},
        {text: "30", isCorrect: true, rationale: "30 adalah bilangan terkecil yang habis dibagi 3, 5, dan 6."}
      ],
      hint: "Cari KPK dari dua bilangan terbesar terlebih dahulu, lalu cari KPK dari hasilnya dengan bilangan ketiga."
    },
    {
      questionNumber: 14,
      question: "Lampu A berkedip setiap 6 detik dan Lampu B berkedip setiap 9 detik. Jika keduanya berkedip bersama pada pukul 10:00:00, kapan mereka akan berkedip bersama lagi?",
      answerOptions: [
        {text: "10:00:18", isCorrect: true, rationale: "Kita perlu mencari KPK dari 6 dan 9, yaitu 18. Mereka akan berkedip bersama setiap 18 detik."},
        {text: "10:00:36", isCorrect: false, rationale: "Ini adalah kelipatan persekutuan berikutnya, tetapi bukan yang pertama kali."},
        {text: "10:00:54", isCorrect: false, rationale: "Ini adalah hasil kali 6 dan 9, bukan KPK-nya."}
      ],
      hint: "Masalah ini menanyakan kapan dua peristiwa periodik terjadi bersamaan, yang merupakan aplikasi dari Kelipatan Persekutuan Terkecil (KPK)."
    },
    {
      questionNumber: 15,
      question: "Suhu di puncak gunung adalah -8°C. Suhu di kaki gunung adalah 15°C. Berapa selisih suhu antara puncak dan kaki gunung?",
      answerOptions: [
        {text: "7°C", isCorrect: false, rationale: "Ini adalah hasil dari 15 - 8, mengabaikan tanda negatif."},
        {text: "23°C", isCorrect: true, rationale: "Selisih suhu adalah 15 - (-8) = 15 + 8 = 23°C."},
        {text: "-23°C", isCorrect: false, rationale: "Selisih suhu biasanya dinyatakan sebagai nilai positif."}
      ],
      hint: "Untuk mencari selisih, kurangkan nilai yang lebih rendah dari nilai yang lebih tinggi."
    },
    {
      questionNumber: 16,
      question: "Sebuah bilangan bulat lebih besar dari 45.670. Bilangan tersebut juga habis dibagi 9. Temukan bilangan bulat terkecil yang memenuhi properti ini.",
      answerOptions: [
        {text: "45.675", isCorrect: true, rationale: "Jumlah digit 45.670 adalah 4+5+6+7+0=22. Kelipatan 9 terdekat setelah 22 adalah 27. Kita perlu menambahkan 27-22=5. Jadi bilangannya 45.675."},
        {text: "45.672", isCorrect: false, rationale: "Jumlah digitnya 24, tidak habis dibagi 9."},
        {text: "45.684", isCorrect: false, rationale: "Jumlah digitnya 27, habis dibagi 9, tetapi ada bilangan yang lebih kecil yang memenuhi syarat."}
      ],
      hint: "Jumlahkan digit-digit dari 45.670. Cari kelipatan 9 terdekat yang lebih besar dari jumlah tersebut. Tambahkan selisihnya ke bilangan awal."
    },
    {
      questionNumber: 17,
      question: "Bilangan 51*2 habis dibagi 6. Digit apakah yang mungkin menggantikan *?",
      answerOptions: [
        {text: "1, 4, 7", isCorrect: true, rationale: "Agar habis dibagi 6, bilangan harus habis dibagi 2 (sudah terpenuhi karena digit terakhir 2) dan 3. Jumlah digit 5+1+2=8. Agar habis dibagi 3, 8+* harus kelipatan 3. Maka * bisa 1, 4, atau 7."},
        {text: "2, 5, 8", isCorrect: false, rationale: "Jika * adalah 2, jumlah digitnya 10, tidak habis dibagi 3."},
        {text: "0", isCorrect: false, rationale: "Jika * adalah 0, jumlah digitnya 8, tidak habis dibagi 3."}
      ],
      hint: "Sebuah bilangan habis dibagi 6 jika bilangan tersebut genap DAN jumlah digit-digitnya habis dibagi 3."
    },
    {
      questionNumber: 18,
      question: "Hasil kali dua bilangan adalah -48 dan selisihnya adalah 16. Temukan kedua bilangan tersebut.",
      answerOptions: [
        {text: "-8 dan 6", isCorrect: false, rationale: "Hasil kalinya -48, tetapi selisihnya |-8-6|=14."},
        {text: "12 dan -4", isCorrect: true, rationale: "Hasil kalinya -48 dan selisihnya |12-(-4)|=16."},
        {text: "-12 dan 4", isCorrect: false, rationale: "Hasil kalinya -48, tetapi selisihnya |-12-4|=16. Pasangan ini juga benar, namun biasanya dicari kombinasi unik."}
      ],
      hint: "Daftar faktor-faktor dari 48 dan cari pasangan yang memiliki selisih 16."
    },
    {
      questionNumber: 19,
      question: "Hitunglah ³√27 × √25.",
      answerOptions: [
        {text: "8", isCorrect: false, rationale: "Ini adalah hasil dari ³√27 + √25."},
        {text: "15", isCorrect: true, rationale: "³√27 = 3 dan √25 = 5. Maka 3 × 5 = 15."},
        {text: "30", isCorrect: false, rationale: "Ini adalah hasil dari 3 × 10."}
      ],
      hint: "Selesaikan setiap akar secara terpisah sebelum mengalikannya."
    },
    {
      questionNumber: 20,
      question: "FPB dari dua bilangan adalah 1, dan KPK-nya adalah 42. Manakah pasangan bilangan yang mungkin?",
      answerOptions: [
        {text: "2 dan 21", isCorrect: false, rationale: "FPB dari 2 dan 21 adalah 1, KPK-nya 42. Benar."},
        {text: "6 dan 7", isCorrect: true, rationale: "FPB dari 6 dan 7 adalah 1, KPK-nya 42. Benar."},
        {text: "3 dan 14", isCorrect: false, rationale: "FPB dari 3 dan 14 adalah 1, KPK-nya 42. Benar. Ada beberapa kemungkinan jawaban."}
      ],
      hint: "Jika FPB dua bilangan adalah 1, mereka disebut relatif prima. KPK dari dua bilangan relatif prima adalah hasil kali kedua bilangan tersebut."
    },
    {
      questionNumber: 21,
      question: "Berapakah nilai dari 10² - ³√1000?",
      answerOptions: [
        {text: "90", isCorrect: true, rationale: "$10² = 100$ dan ³√1000 = 10. Maka 100 - 10 = 90."},
        {text: "110", isCorrect: false, rationale: "Ini adalah hasil penjumlahan, bukan pengurangan."},
        {text: "0", isCorrect: false, rationale: "Ini akan benar jika operasinya adalah 10-10."}
      ],
      hint: "Hitung nilai pangkat dan akar terlebih dahulu sebelum melakukan operasi pengurangan."
    },
    {
      questionNumber: 22,
      question: "Sebuah bilangan jika dibagi 5 bersisa 3 dan jika dibagi 4 bersisa 2. Bilangan tersebut berada di antara 30 dan 40. Berapakah bilangan tersebut?",
      answerOptions: [
        {text: "33", isCorrect: false, rationale: "33 dibagi 5 sisa 3, tetapi 33 dibagi 4 sisa 1."},
        {text: "38", isCorrect: true, rationale: "38 dibagi 5 adalah 7 sisa 3. 38 dibagi 4 adalah 9 sisa 2. Kedua kondisi terpenuhi."},
        {text: "34", isCorrect: false, rationale: "34 dibagi 4 sisa 2, tetapi 34 dibagi 5 sisa 4."}
      ],
      hint: "Uji setiap bilangan di antara 30 dan 40 yang memenuhi kondisi pertama (bersisa 3 jika dibagi 5), lalu periksa kondisi keduanya."
    }
    ];

    // === STATE MANAGEMENT ===
    let currentQuestionIndex, score;
    let studentName, studentClass;
    let userAnswers = [];

    // === FUNGSI-FUNGSI ===
    function startQuiz() {
        studentName = studentNameInput.value.trim();
        studentClass = studentClassInput.value.trim();

        if (studentName === "" || studentClass === "") {
            alert("Harap isi Nama dan Kelas terlebih dahulu.");
            return;
        }

        startScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');
        
        currentQuestionIndex = 0;
        score = 0;
        userAnswers = [];
        totalQuestionsEl.innerText = quizQuestions.length;
        setNextQuestion();
    }

    function setNextQuestion() {
        resetState();
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion(quizQuestions[currentQuestionIndex]);
        } else {
            showResults();
        }
    }

    function showQuestion(question) {
        questionNumberEl.innerText = currentQuestionIndex + 1;
        questionTextEl.innerText = question.question;
        hintTextEl.innerText = question.hint;

        question.answerOptions.forEach(answer => {
            const button = document.createElement('button');
            button.innerText = answer.text;
            button.classList.add('btn');
            if (answer.isCorrect) {
                button.dataset.correct = answer.isCorrect;
            }
            button.addEventListener('click', selectAnswer);
            answerButtonsEl.appendChild(button);
        });
    }

    function resetState() {
        nextBtn.classList.add('hidden');
        hintTextEl.classList.add('hidden');
        while (answerButtonsEl.firstChild) {
            answerButtonsEl.removeChild(answerButtonsEl.firstChild);
        }
    }

    function selectAnswer(e) {
        const selectedButton = e.target;
        const isCorrect = selectedButton.dataset.correct === "true";
        
        userAnswers.push({
            question: quizQuestions[currentQuestionIndex].question,
            selected: selectedButton.innerText,
            isCorrect: isCorrect,
            correctAnswer: quizQuestions[currentQuestionIndex].answerOptions.find(opt => opt.isCorrect).text,
            rationale: quizQuestions[currentQuestionIndex].answerOptions.find(opt => opt.text === selectedButton.innerText).rationale
        });
        
        if (isCorrect) {
            score++;
        }

        Array.from(answerButtonsEl.children).forEach(button => {
            setStatusClass(button, button.dataset.correct === "true");
            button.disabled = true;
        });

        if (quizQuestions.length > currentQuestionIndex + 1) {
            nextBtn.classList.remove('hidden');
        } else {
            nextBtn.innerText = "Lihat Hasil";
            nextBtn.classList.remove('hidden');
        }
    }

    function setStatusClass(element, correct) {
        if (correct) {
            element.classList.add('correct');
        } else {
            element.classList.add('wrong');
        }
    }

    function showHint() {
        hintTextEl.classList.toggle('hidden');
    }

    function showResults() {
        quizScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');

        resultInfoEl.innerText = `Nama: ${studentName} | Kelas: ${studentClass}`;
        scoreTextEl.innerText = `Skor Akhir: ${score} dari ${quizQuestions.length} Benar`;

        summaryContainerEl.innerHTML = '<h4>Ringkasan Jawaban:</h4>'; // Reset summary
        userAnswers.forEach((answer, index) => {
            const summaryItem = document.createElement('div');
            summaryItem.classList.add('summary-item');
            summaryItem.classList.add(answer.isCorrect ? 'correct' : 'wrong');

            summaryItem.innerHTML = `
                <p class="question">${index + 1}. ${answer.question}</p>
                <p>Jawaban Anda: ${answer.selected} ${answer.isCorrect ? '✔️' : '❌'}</p>
                ${!answer.isCorrect ? `<p>Jawaban Benar: ${answer.correctAnswer}</p>` : ''}
                <p class="rationale">Penjelasan: ${answer.rationale}</p>
            `;
            summaryContainerEl.appendChild(summaryItem);
        });
    }

    // === EVENT LISTENERS ===
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', () => {
        if (currentQuestionIndex < quizQuestions.length - 1) {
            currentQuestionIndex++;
            setNextQuestion();
        } else {
            showResults();
        }
    });
    hintBtn.addEventListener('click', showHint);
    restartBtn.addEventListener('click', () => {
        // Kembali ke halaman awal tanpa me-reload halaman
        resultScreen.classList.add('hidden');
        startScreen.classList.remove('hidden');
        studentNameInput.value = '';
        studentClassInput.value = '';
    });
});
