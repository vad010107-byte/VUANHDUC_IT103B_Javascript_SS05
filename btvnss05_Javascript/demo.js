// cu phap trong khai bao mang 
const numbers = [1,2,3,4,5,6];
console.log("number:",numbers)
// cac thong tin co bang cua mang
// 1.cach lay do dai cua mang
console.log("do dai cua mang:",numbers.length);
//index bat dau tu vi tri so 0
// ket thuc o vi tri so 5
//3.cach truy xuat phan tu da tien cua mang 
console.log("phan tu dau tien cua mang :",numbers[0])
//4.DUYET MANG
for (let i = 0; i < numbers; i++) {
   console.log("number:" ,numbers[i]);
}
//5. các thao tác làm việc với mảng 
//5.1 C: Create (thêm phần từ vào mảng)
//5.2 thêm phần tử vào cuối mảng 
numbers.push(7,8,9);
console.log("number sau khi push:",numbers);
//5.3 them phan tu vao dau mang
numbers.unshift(-1,0)
console.log("number sau khi them unshift:", numbers);
//5.4 chen phan tu vao mot vi tri chi dinh
numbers.splice(1,0,100);
console.log("mang sau khi splice(chen):",numbers);
//6.r read (duyet mang)
//7. update (CAP NHAT PHAN TU TRONG MANG)
numbers[1]=200;
console.log("number sau khi cap nhat: ", numbers);
//8.xoa phan tu trong mang
