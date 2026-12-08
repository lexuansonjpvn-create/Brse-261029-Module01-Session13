//Khai báo mảng số nguyên có sẵn 20 phần tử
let numbers = [12, 45, 67, 23, 89, 34, 56, 78, 90, 11, 22, 33, 44, 55, 66, 77, 88, 99, 100, 1];

//Cho người dùng nhập vào 1 số bất kỳ.
let userInput = parseInt(prompt("Nhập vào một số bất kỳ:"));

//Kiểm tra định dạng dữ liệu người dùng nhập vào có phải là số hay không.
if (isNaN(userInput)) {
    alert("Vui lòng nhập vào một số hợp lệ.");
} else {
    //Tiến hành kiểm tra xem số người dùng nhập vào có tồn tại trong mảng không. Nếu có thì đếm số lần xuất hiện của số đó trong mảng và hiển thị ra màn hình.
    let count = numbers.filter(num => num === userInput).length;
    if (numbers.includes(userInput)) {
        alert(`Số ${userInput} có tồn tại trong mảng và xuất hiện ${count} lần.`);
    } else {
        alert(`Số ${userInput} không tồn tại trong mảng.`);
    }
}