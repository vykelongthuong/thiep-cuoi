/**
 * CẤU HÌNH THIỆP CƯỚI ONLINE - ĐỨC PHƯƠNG & KHÁNH HUYỀN
 * Bạn chỉ cần chỉnh sửa thông tin tại file này nếu muốn thay đổi giờ giấc,
 * nhạc nền, link Google Maps hoặc thông tin mừng cưới.
 */
window.WEDDING_CONFIG = {
  couple: {
    groomSaintName: "Phêrô",
    groomFamilyName: "TRẦN",
    groomFirstName: "Đức Phương",
    groomRole: "Trưởng Nam",
    brideSaintName: "Anna",
    brideFamilyName: "HOÀNG",
    brideFirstName: "Khánh Huyền",
    brideRole: "Thứ Nữ",
  },

  families: {
    groom: {
      title: "Nhà Trai",
      father: "Ông: TRẦN VĂN LƯỢNG",
      mother: "Bà: VĂN THỊ KIM THU",
      address: "Hải Lăng - Quảng Trị",
    },
    bride: {
      title: "Nhà Gái",
      father: "Ông PHÊRÔ: HOÀNG VĂN KIỆM",
      mother: "Bà TÊRÊSA: PHÙNG THỊ TÂM",
      address: "Đức Quang - Hà Tĩnh",
    },
  },

  schedule: {
    // Ngày cưới chính (định dạng ISO dùng cho bộ đếm ngược)
    // Bạn có thể chỉnh giờ tiệc chính xác tại đây (VD: "2027-01-17T11:00:00+07:00")
    weddingDateISO: "2027-01-17T11:00:00+07:00",
    weekday: "CHỦ NHẬT",
    day: "17",
    month: "01",
    year: "2027",
    lunarDate: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",

    // Giờ cử hành Lễ Tân Hôn tại tư gia (trên mẫu in đang để trống để điền tay)
    ceremonyTime: "09 giờ 00 phút",
    ceremonyLocation: "Tư gia Nhà Trai · Hải Lăng - Quảng Trị",

    // Giờ khai tiệc tại Roza Palace (bạn hãy chỉnh lại giờ đón khách chính xác nhé)
    partyHour: "11",
    partyMinute: "00",

    // Thánh lễ hôn phối đã cử hành
    churchCeremony: {
      title: "THÁNH LỄ HÔN PHỐI ĐÃ ĐƯỢC CỬ HÀNH",
      detail: "Tại: Thánh Đường Giáo Họ Hạ Tứ · Ngày 23 tháng 07 năm 2026",
    },
  },

  venue: {
    name: "ROZA PALACE",
    subName: "NHÀ KHÁCH THÀNH CỔ",
    addressLine1: "Số 01 đường Lý Thái Tổ, phường Quảng Trị",
    addressLine2: "Tỉnh Quảng Trị",
    // Link Google Maps chỉ đường (có thể thay bằng link chính xác từ Google Maps của bạn)
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+kh%C3%A1ch+Th%C3%A0nh+C%E1%BB%95+S%E1%BB%91+01+L%C3%BD+Th%C3%A1i+T%E1%BB%95+Qu%E1%BA%A3ng+Tr%E1%BB%8B",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Nh%C3%A0+kh%C3%A1ch+Th%C3%A0nh+C%E1%BB%95,+01+L%C3%BD+Th%C3%A1i+T%E1%BB%95,+Qu%E1%BA%A3ng+Tr%E1%BB%8B&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },

  music: {
    // Bạn có thể thay file nhạc yêu thích (VD: Beautiful in White, I Do, Ngày Đầu Tiên...)
    // bằng cách chép file .mp3 vào thư mục assets/audio/ và đổi đường dẫn dưới đây:
    src: "assets/audio/wedding-canon.mp3",
    title: "Canon in D · Piano & Strings",
    volume: 0.65,
  },

  // Tùy chọn gửi dữ liệu RSVP & Lời chúc về Google Sheets (nếu có Apps Script URL, điền vào đây)
  rsvpEndpoint: "",

  // Hộp mừng cưới (đặt enabled: true và điền thông tin tài khoản nếu muốn hiển thị nút Mừng Cưới)
  giftBox: {
    enabled: true,
    note: "Sự hiện diện của quý khách là món quà quý giá nhất với vợ chồng chúng tôi. Nếu ở xa không thể về chung vui, bạn có thể gửi lời chúc hoặc món quà nhỏ tại đây.",
    groomBank: {
      label: "Mừng Cưới Chú Rể",
      bankName: "Ngân hàng (Cập nhật trong js/config.js)",
      accountHolder: "TRAN DUC PHUONG",
      accountNumber: "0000 0000 0000",
    },
    brideBank: {
      label: "Mừng Cưới Cô Dâu",
      bankName: "Ngân hàng (Cập nhật trong js/config.js)",
      accountHolder: "HOANG KHANH HUYEN",
      accountNumber: "0000 0000 0000",
    },
  },

  // Lời chúc mẫu ban đầu cho Sổ Lưu Bút thêm ấm áp
  initialWishes: [
    {
      name: "Gia đình & Bạn bè thân thiết",
      attendance: "Sẽ tham dự",
      message:
        "Chúc Đức Phương & Khánh Huyền trăm năm hạnh phúc, luôn yêu thương, thấu hiểu và đồng hành bên nhau suốt chặng đường phía trước!",
      time: "Lời chúc mở đầu",
    },
  ],
};
