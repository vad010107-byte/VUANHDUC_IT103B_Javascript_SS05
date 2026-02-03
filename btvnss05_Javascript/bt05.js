let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];

let totalBooks;
do {
    totalBooks = parseInt(
        prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?")
    );
} while (isNaN(totalBooks) || totalBooks <= 0);

for (let i = 0; i < totalBooks; i++) {
    console.log(`Nhập thông tin sách thứ ${i + 1}`);

    let id;
    do {
        id = prompt(`Nhập mã sách thứ ${i + 1}:`);
        if (!id) continue;

        if (booksId.includes(id)) {
            console.log(" Mã sách đã tồn tại, vui lòng nhập mã khác");
            id = "";
        }
    } while (!id);

    let name;
    do {
        name = prompt(`Nhập tên sách thứ ${i + 1}:`);
    } while (!name);


    let category;
    do {
        category = prompt(
            `Nhập các thể loại của sách thứ ${i + 1} (cách nhau bởi dấu phẩy):`
        );
    } while (!category);

    let quantity;
    do {
        quantity = parseInt(
            prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`)
        );
    } while (isNaN(quantity) || quantity < 0);

    booksId.push(id);
    booksName.push(name);
    booksCategory.push(category);
    inventoryQuantity.push(quantity);
}

let programmingCount = 0;

for (let i = 0; i < booksCategory.length; i++) {
    if (booksCategory[i].toLowerCase().includes("lập trình")) {
        programmingCount++;
    }
}

console.log(`Tổng số sách thuộc thể loại "Lập trình": ${programmingCount}`);

console.log('Các mã sách thuộc cả "JavaScript" và "Web":');

let foundJSWeb = false;

for (let i = 0; i < booksCategory.length; i++) {
    let categoryLower = booksCategory[i].toLowerCase();

    if (
        categoryLower.includes("javascript") &&
        categoryLower.includes("web")
    ) {
        console.log(`- ${booksId[i]}`);
        foundJSWeb = true;
    }
}

if (!foundJSWeb) {
    console.log("Không có sách nào thỏa điều kiện");
}

let minIndex = 0;

for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
    }
}

console.log("Sách có số lượng tồn kho thấp nhất:");
console.log(
    `Mã: ${booksId[minIndex]} | Tên: ${booksName[minIndex]} | Tồn kho: ${inventoryQuantity[minIndex]}`
);