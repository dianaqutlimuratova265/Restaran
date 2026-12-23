// Savatchadagi taomlarni saqlash uchun bo'sh ro'yxat (massiv)
let savatcha = [];

// Taomni savatchaga qo'shish funksiyasi
function savatchagaQoshish(nomi, narxi) {
    // Ro'yxatga yangi obyekt qo'shamiz
    savatcha.push({ nomi: nomi, narxi: narxi });
    
    // Ekrandagi savatcha sonini yangilaymiz
    yangilash();
    
    // Foydalanuvchiga xabar berish
    alert(nomi + " savatchaga qo'shildi!");
}

// Savatcha sonini va ro'yxatini yangilash funksiyasi
function yangilash() {
    let soniElement = document.getElementById("savatcha-soni");
    let royxatElement = document.getElementById("savatcha-royxat");
    let jamiNarxElement = document.getElementById("jami-narx");

    // Yuqoridagi tugmadagi sonni o'zgartiramiz
    soniElement.innerText = savatcha.length;

    // Eski ro'yxatni tozalaymiz
    royxatElement.innerHTML = "";
    let jami = 0;

    // Savatchadagi har bir taomni ekranga chiqaramiz
    for (let i = 0; i < savatcha.length; i++) {
        let taom = savatcha[i];
        jami += taom.narxi;

        let li = document.createElement("li");
        li.innerHTML = `<span>${taom.nomi}</span> <span>${taom.narxi.toLocaleString()} so'm</span>`;
        royxatElement.appendChild(li);
    }

    // Jami narxni ekranga yozamiz
    jamiNarxElement.innerText = jami.toLocaleString();
}

// Savatcha oynasini ochish
function savatchaniOchish() {
    document.getElementById("savatcha-modal").style.display = "flex";
    yangilash();
}

// Savatcha oynasini yopish
function savatchaniYopish() {
    document.getElementById("savatcha-modal").style.display = "none";
}

// Savatchani tozalash
function savatchaniTozalash() {
    savatcha = [];
    yangilash();
}

// Buyurtma berish tugmasi bosilganda
function buyurtmaBerish() {
    if (savatcha.length === 0) {
        alert("Savatchangiz bo'sh! Avval taom tanlang.");
    } else {
        alert("Buyurtmangiz qabul qilindi! Tez orada yetkazib beramiz.");
        savatcha = [];
        yangilash();
        savatchaniYopish();
    }
}

// Stol bron qilish formasi yuborilganda
function bronQilish(event) {
    // Sahifa yangilanib ketmasligi uchun
    event.preventDefault();

    let ism = document.getElementById("ism").value;
    let odamSoni = document.getElementById("odam-soni").value;
    let sana = document.getElementById("sana").value;
    let xabarElement = document.getElementById("bron-xabar");

    // Ekranga muvaffaqiyatli xabar chiqaramiz
    xabarElement.innerText = `Rahmat, ${ism}! ${sana} kuni ${odamSoni} kishilik stol muvaffaqiyatli bron qilindi.`;

    // Formani tozalaymiz
    document.getElementById("bron-formasi").reset();
}