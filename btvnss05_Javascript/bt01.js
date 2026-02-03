let books=[];
let cout=parseInt(prompt("Ban muon tra bao nhieu cuon sach? "))
let bookName
for (let i = 0; i < cout; i++) {
    bookName=prompt("nhap ten cuon sach thu "+(i+1)+":")
         books.push(bookName);
}
console.log("Tổng số sách đã được trả:", books.length);
console.log("Danh sách sách đã trả:");

for (let i = 0; i < books.length; i++) {
    console.log((i + 1) + ". " + books[i]);
}