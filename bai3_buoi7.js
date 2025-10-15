let dsSinhVien = [];

const nhapSinhVien = () => {
  const ten = prompt("Nhập tên sinh viên:");
  const tuoi = Number(prompt("Nhập tuổi:"));
  const diaChi = prompt("Nhập địa chỉ:");
  const sdt = prompt("Nhập số điện thoại:");
  return { ten, tuoi, diaChi, sdt };
};

const xayDungChuoi = sv =>
  `Tên: ${sv.ten}, Tuổi: ${sv.tuoi}, Địa chỉ: ${sv.diaChi}, SĐT: ${sv.sdt}`;

const inDanhSachSV = ds =>
  ds.forEach(sv => console.log(xayDungChuoi(sv)));

const xapXepDanhSachSV = ds =>
  [...ds].sort((a, b) => a.ten.localeCompare(b.ten));

const timSinhVienTheoSDT = (ds, sdt) =>
  ds.find(sv => sv.sdt === sdt) || "Không tìm thấy sinh viên.";

const locSinhVienTheoTuoi = (ds, tuoiCanTim) =>
  ds.filter(sv => sv.tuoi === tuoiCanTim);

dsSinhVien.push(
  { ten: "An", tuoi: 20, diaChi: "Huế", sdt: "0123" },
  { ten: "Bình", tuoi: 21, diaChi: "Đà Nẵng", sdt: "0456" },
  { ten: "Cường", tuoi: 20, diaChi: "Quảng Trị", sdt: "0789" }
);

console.log("Danh sách sinh viên:");
inDanhSachSV(dsSinhVien);

console.log("\nSau khi sắp xếp:");
inDanhSachSV(xapXepDanhSachSV(dsSinhVien));

console.log("\nTìm theo SĐT '0456':");
console.log(timSinhVienTheoSDT(dsSinhVien, "0456"));

console.log("\nLọc theo tuổi 20:");
inDanhSachSV(locSinhVienTheoTuoi(dsSinhVien, 20));