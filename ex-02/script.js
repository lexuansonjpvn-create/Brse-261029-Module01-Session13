//Tạo 1 mảng có sẵn phần tử số ngẫu nhiên trong khoảng 1 đến 100
let numbers = [];
for (let i = 0; i < 10; i++) {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    numbers.push(randomNumber);
}
//Cho người dùng nhập vào 1 số bất kỳ trong khoảng từ 1 đến 100
let userInput = parseInt(prompt("Nhập vào một số từ 1 đến 100:"));

//Kiểm tra xem số người dùng nhập vào có nằng trong mảng hay không và hiện thông báo
if (numbers.includes(userInput)) {
    alert(`Bingo`);
} else {
    alert(`Chúc bạn may mắn lần sau`);
}