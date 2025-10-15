function tinhLaiKep(vongoc, laisuat = 0.05, sonam = 1) {
  if (vongoc <= 0 || laisuat < 0 || sonam <= 0) {
    return "Dữ liệu không hợp lệ!";
  }
  return vongoc * Math.pow(1 + laisuat, sonam);
}

console.log("Lãi kép (declaration):", tinhLaiKep(1000000, 0.07, 5));

const tinhLaiKep2 = (vongoc, laisuat = 0.05, sonam = 1) =>
  vongoc > 0 && sonam > 0
    ? vongoc * (1 + laisuat) ** sonam
    : "Dữ liệu sai!";

console.log("Lãi kép (arrow):", tinhLaiKep2(1000000, 0.07, 5));