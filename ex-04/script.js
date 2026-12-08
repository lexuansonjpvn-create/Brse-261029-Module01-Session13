//cho người dùng nhập vào 1 dãy số bất kỳ
let userInput = prompt("Nhập vào một dãy số bất kỳ, cách nhau bởi dấu cách:");

//Chuyển đổi kiểu dữ liệu từ string sang array.
let userNumbers = userInput.split(" ").map(Number);

//Tiến hành kiểm tra xem phần tử nào lớn nhất.
let maxNumber = Math.max(...userNumbers);
alert(`Phần tử lớn nhất trong dãy số người dùng nhập vào là: ${maxNumber}`);