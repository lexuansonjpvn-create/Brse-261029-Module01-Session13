//1.Khởi tạo mảng rỗng
let randomArray = [];

//2.Thêm vào mảng đủ 10 phần tử ngẫu nhiên trong khoảng từ 1 đến 100
for (let i = 0; i < 10; i++) {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    randomArray.push(randomNumber);
}
console.log("Mảng ngẫu nhiên:", randomArray);

