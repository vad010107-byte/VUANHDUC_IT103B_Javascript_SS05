let booksId = [];
let booksName = [];
let inventoryQuantity = [];
let totalBooks;
do {
    totalBooks = parseInt(
        prompt("Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay?")
    );
} while (isNaN(totalBooks) || totalBooks <= 0);

for (let i = 0; i < totalBooks; i++) {
    console.log(`--- Nhập thông tin sách thứ ${i + 1} ---`);

    let id;
    do {
        id = prompt("Nhập mã sách:");
    } while (!id);

    let name;
    do {
        name = prompt("Nhập tên sách:");
    } while (!name);

    let quantity;
    do {
        quantity = parseInt(prompt("Nhập số lượng tồn kho hiện tại:"));
    } while (isNaN(quantity) || quantity < 0);
    booksId.push(id);
    booksName.push(name);
    inventoryQuantity.push(quantity);
}

console.log(`Tổng số loại sách đang kiểm tra: ${booksId.length}`);

let lowStockCount = 0;
for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] <= 5) {
        lowStockCount++;
    }
}
console.log(`Số lượng sách cần ưu tiên bổ sung (≤ 5 bản): ${lowStockCount}`);

console.log("Các mã sách đã hết hàng:");
let hasOutOfStock = false;

for (let i = 0; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] === 0) {
        console.log(`- ${booksId[i]}`);
        hasOutOfStock = true;
    }
}

if (!hasOutOfStock) {
    console.log("Không có sách nào hết hàng");
}

console.log("Danh sách chi tiết sách cần kiểm tra:");
for (let i = 0; i < booksId.length; i++) {
    console.log(
        `${i + 1}. Mã sách: ${booksId[i]} | Tên sách: ${booksName[i]} | Tồn kho: ${inventoryQuantity[i]}`
    );
}