console.log("Thể tích (hoisting test):", tinhTheTichHinhHop(2, 3, 4));

function tinhTheTichHinhHop(chieuDai, chieuRong, chieuCao) {
  if (
    isNaN(chieuDai) || isNaN(chieuRong) || isNaN(chieuCao) ||
    chieuDai <= 0 || chieuRong <= 0 || chieuCao <= 0
  ) {
    return "Thông số không hợp lệ! Vui lòng nhập lại.";
  }
  return chieuDai * chieuRong * chieuCao;
}

const tinhTheTichHinhHop2 = (d, r, c) =>
  d > 0 && r > 0 && c > 0 ? d * r * c : "Thông số sai!";

console.log("Arrow Function:", tinhTheTichHinhHop2(5, 4, 3));
