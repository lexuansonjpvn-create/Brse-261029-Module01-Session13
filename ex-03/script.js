//Cho người dùng nhập vào 1 dãy số bất kỳ
let userInput = prompt("Nhập vào một dãy số từ 1 đến 100, cách nhau bởi dấu cách:");

//Chuyển đổi kiểu dữ liệu từ string sang array.
let userNumbers = userInput.split(" ").map(Number);
console.log(`Dãy số người dùng nhập vào (dạng mảng): ${userNumbers}`);

//Tiến hành đảo ngược dãy số người dùng nhập vào và in ra dãy số đảo ngược.
let reversedNumbers = userNumbers.reverse();
console.log(`Dãy số đảo ngược: ${reversedNumbers}`);