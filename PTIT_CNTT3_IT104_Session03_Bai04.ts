let str : string = `2`;
let num : number = 2;

// So sánh lỏng (==)
console.log(str == num);  // true
// Giải thích: Toán tử == chuyển đổi kiểu dữ liệu trước khi so sánh.
// Chuỗi "2" được chuyển thành số 2, sau đó so sánh 2 == 2, kết quả là true.

// So sánh chặt (===)
console.log(str === num); // false
// Giải thích: Toán tử === so sánh cả giá trị và kiểu dữ liệu.
// Vì str là string ("2") và num là number (2), kiểu dữ liệu khác nhau nên kết quả là false.
