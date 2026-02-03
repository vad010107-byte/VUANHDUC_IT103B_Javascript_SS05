let booksId = [];
let booksName = [];
let bookStatus = [];
let totalBooks;
do {
    totalBooks = parseInt(
        prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?")
    );
} while (isNaN(totalBooks) || totalBooks <= 0);
function statusFromChoice(choice) {
    switch (choice) {
        case 1: return "Hỏng nhẹ";
         case 2: return "Hỏng nặng";
        case 3: return "Cần sửa gấp";
         case 4: return "Đã sửa xong";
        case 5: return "Loại bỏ";
        default: return null;
    }
}
for (let i = 0; i < totalBooks; i++) {
    console.log(` Nhập sách thứ ${i + 1} `);

    let id;
    do {
        id = prompt("Nhập mã sách:");
    } while (!id);

    let name;
    do {
        name = prompt("Nhập tên sách:");
    } while (!name);

    let statusChoice;
    do {
        statusChoice = parseInt(
            prompt( "Nhập tình trạng ban đầu:\n" +
                    "1. Hỏng nhẹ\n" +
                    "2. Hỏng nặng\n" +
                    "3. Cần sửa gấp")
        );
    } while (![1, 2, 3].includes(statusChoice));

    booksId.push(id);
    booksName.push(name);
    bookStatus.push(statusFromChoice(statusChoice));
}

function printList(title) {
    console.log(title);
    if (booksId.length === 0) {
        console.log("Danh sách trống");
        return;
    }

    for (let i = 0; i < booksId.length; i++) {
        console.log(
            `${i + 1}. Mã: ${booksId[i]} | Tên: ${booksName[i]} | Tình trạng: ${bookStatus[i]}`
        );
    }
}

printList("=== Danh sách ban đầu ===");

while (true) {
    let choice = parseInt(
        prompt(
            "Chọn thao tác:\n" +
            "1. Sửa tình trạng sách\n" +
            "2. Loại bỏ (xóa) sách\n" +
            "0. Kết thúc và in báo cáo"
        )
    );

    if (choice === 0) break;

    if (choice === 1) {
        let editId = prompt("Nhập mã sách cần sửa:");
        let foundIndex = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === editId) {
                foundIndex = i;
                break;
            }
        }

        if (foundIndex === -1) {
            console.log(" Không tìm thấy mã sách");
        } else {
            let newStatusChoice;
            do {
                newStatusChoice = parseInt(
                    prompt(
                        "Chọn tình trạng mới:\n" +
                         "1. Hỏng nhẹ\n" +
                         "2. Hỏng nặng\n" +
                         "3. Cần sửa gấp\n" +
                         "4. Đã sửa xong\n" +
                         "5. Loại bỏ"
                    )
                );
            } while (![1, 2, 3, 4, 5].includes(newStatusChoice));
 
              bookStatus[foundIndex] = statusFromChoice(newStatusChoice);
            console.log(" Đã cập nhật tình trạng");
         }

         printList("Danh sách hiện tại");
    }

    else if (choice === 2) {
        let deleteId = prompt("Nhập mã sách cần xóa:");
           let foundIndex = -1;

        for (let i = 0; i < booksId.length; i++) {
            if (booksId[i] === deleteId) {
                foundIndex = i;
                break;
            }
        }

        if (foundIndex === -1) {
            console.log(" Không tìm thấy mã sách");
        } else {
            booksId.splice(foundIndex, 1);
            booksName.splice(foundIndex, 1);
            bookStatus.splice(foundIndex, 1);
            console.log("Đã xóa sách khỏi danh sách");
        }

 console.log("Danh sách hiện tại ");
    }
}


let repairedCount = 0;
let removedCount = 0;

for (let i = 0; i < bookStatus.length; i++) {
    if (bookStatus[i] === "Đã sửa xong") repairedCount++;
    if (bookStatus[i] === "Loại bỏ") removedCount++;
}

console.log(" BÁO CÁO CUỐI ");
console.log(`Tổng số sách còn lại: ${booksId.length}`);
console.log(`Số sách đã sửa xong: ${repairedCount}`);
console.log(`Số sách loại bỏ: ${removedCount}`);
console.log("Danh sách sách còn lại:");
