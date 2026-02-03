let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];
let totalReaders;
do {
    totalReaders = parseInt(
        prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?")
    );
} while (isNaN(totalReaders) || totalReaders <= 0);

for (let i = 0; i < totalReaders; i++) {
    console.log(`--- Nhập thông tin bạn đọc thứ ${i + 1} ---`);
    let cardId;
    let isDuplicate;
    do {
        cardId = prompt("Nhập mã thẻ bạn đọc:");
        isDuplicate = false;

        if (!cardId) continue;

        for (let j = 0; j < readerCardIds.length; j++) {
            if (readerCardIds[j] === cardId) {
                isDuplicate = true;
                console.log(" Mã thẻ đã tồn tại, vui lòng nhập mã khác");
                break;
            }
        }
    } while (!cardId || isDuplicate);

    let name;
    do {
        name = prompt("Nhập tên bạn đọc:");
    } while (!name);

    let books;
    do {
        books = prompt(
            "Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):"
        );
    } while (!books);

    let days;
    do {
        days = parseInt(prompt("Nhập số ngày quá hạn:"));
    } while (isNaN(days) || days < 0);
    readerCardIds.push(cardId);
    readerNames.push(name);
    borrowedBookCodes.push(books);
    overdueDays.push(days);
}
let over10DaysCount = 0;

for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        over10DaysCount++;
    }
}

console.log(`Tổng số bạn đọc quá hạn ≥ 10 ngày: ${over10DaysCount}`);

console.log('Mã thẻ bạn đọc mượn cả sách bắt đầu bằng "JS" và "PYT":');

let foundJSandPYT = false;

for (let i = 0; i < borrowedBookCodes.length; i++) {
    let codes = borrowedBookCodes[i].toUpperCase();

    let hasJS = false;
    let hasPYT = false;

    let codeArray = codes.split(",");

    for (let j = 0; j < codeArray.length; j++) {
        if (codeArray[j].startsWith("JS")) hasJS = true;
        if (codeArray[j].startsWith("PYT")) hasPYT = true;
    }

    if (hasJS && hasPYT) {
        console.log(`- ${readerCardIds[i]}`);
        foundJSandPYT = true;
    }
}

if (!foundJSandPYT) {
    console.log("Không có bạn đọc nào thỏa điều kiện");
}
let maxIndex = 0;

for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[maxIndex]) {
        maxIndex = i;
    }
}
console.log(
    `Bạn đọc quá hạn lâu nhất: ${readerNames[maxIndex]} (${overdueDays[maxIndex]} ngày)`
);

let over7DaysCount = 0;

for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        over7DaysCount++;
    }
}

if (over7DaysCount === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (over7DaysCount >= 1 && over7DaysCount <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}