function diChuyenDenChuong(idChuong) {
    // Tìm phần tử có id tương ứng
    let phanTu = document.getElementById(idChuong);

    // Nếu tìm thấy phần tử, thực hiện cuộn
    if (phanTu) {
        phanTu.scrollIntoView({
            behavior: 'smooth' // Cuộn mượt mà
        });
    }
}