//Cho người dùng nhập vào 10 đến 20 số bất kỳ, cách nhau bởi dấu cách
let userInput = prompt("Nhập vào từ 10 đến 20 số bất kỳ, cách nhau bởi dấu cách:");
let userNumbers = userInput.split(" ").map(Number);

//Chuyển đổi kiểu dữ liệu thành array.
let userNumbersArray = userNumbers;

//Tính tổng các số lẻ trong mảng.
let sumOddNumbers = userNumbersArray.filter(num => num % 2 !== 0).reduce((acc, curr) => acc + curr, 0);


//Tính tổng các số chẵn trong mảng.
let sumEvenNumbers = userNumbersArray.filter(num => num % 2 === 0).reduce((acc, curr) => acc + curr, 0);

//Hiển thị kết quả ra màn hình.
alert(`Các số bạn đã nhập vào là: ${userNumbersArray}
    Tổng các số lẻ trong mảng là: ${sumOddNumbers}
    Tổng các số chẵn trong mảng là: ${sumEvenNumbers}
    `);