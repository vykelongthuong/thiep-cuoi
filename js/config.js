/**
 * CẤU HÌNH THIỆP CƯỚI ONLINE - ĐỨC PHƯƠNG & KHÁNH HUYỀN
 * Bạn chỉ cần chỉnh sửa thông tin tại file này nếu muốn thay đổi giờ giấc,
 * câu chuyện tình yêu, dress code, nhạc nền, link Google Maps hoặc mừng cưới.
 */
window.WEDDING_CONFIG = {
  couple: {
    monogram: "P & H",
    groomSaintName: "Phêrô",
    groomFamilyName: "TRẦN",
    groomFirstName: "Đức Phương",
    groomRole: "Trưởng Nam",
    brideSaintName: "Anna",
    brideFamilyName: "HOÀNG THỊ",
    brideFirstName: "Khánh Huyền",
    brideRole: "Thứ Nữ",
  },

  quote: {
    text: "“Tình yêu thì nhẫn nại, tình yêu thì hiền hậu... Tình yêu tin tưởng tất cả, hy vọng tất cả, chịu đựng tất cả. Tình yêu không bao giờ mất được.”",
    source: "Thư thứ nhất gửi tín hữu Cô-rin-tô · 13:4–8",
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

  // Hành trình yêu thương (bạn có thể tùy chỉnh nội dung theo câu chuyện thật của hai bạn)
  story: [
    {
      step: "01",
      date: "Khởi Đầu",
      title: "Ngày Mình Gặp Nhau",
      desc: "Giữa muôn vạn người lướt qua nhau, một ánh nhìn và những cuộc trò chuyện giản dị đã nhẹ nhàng đưa hai trái tim đến gần bên nhau.",
    },
    {
      step: "02",
      date: "Đồng Hành",
      title: "Lời Hứa Trăm Năm",
      desc: "Qua bao mùa nắng mưa và những chặng đường cùng sẻ chia, chúng mình nhận ra bình yên lớn nhất chính là được gọi nhau là gia đình.",
    },
    {
      step: "03",
      date: "23 · 07 · 2026",
      title: "Thánh Lễ Hôn Phối",
      desc: "Trước sự chứng giám của Thiên Chúa và hai bên gia đình tại Thánh Đường Giáo Họ Hạ Tứ, chúng mình chính thức trao nhau lời thề nguyền trọn đời.",
    },
    {
      step: "04",
      date: "17 · 01 · 2027",
      title: "Lễ Tân Hôn & Chung Vui",
      desc: "Hân hoan đón chào gia đình, bạn bè và những người thân yêu đến chung vui bữa tiệc hạnh phúc tại Roza Palace - Nhà Khách Thành Cổ, Quảng Trị.",
    },
  ],

  // Album ảnh cưới (bạn có thể thêm, bớt hoặc đổi chú thích tại đây)
  album: [
    {
      src: "assets/images/wedding/wedding-01.jpg",
      caption: "Hạnh phúc trọn vẹn trong ánh mắt nhau",
    },
    {
      src: "assets/images/wedding/wedding-02.jpg",
      caption: "Dưới tấm voan trắng · Khoảnh khắc chỉ có hai ta",
    },
    {
      src: "assets/images/wedding/wedding-03.jpg",
      caption: "Rạng rỡ giữa cơn mưa cánh hoa chúc phúc",
    },
    {
      src: "assets/images/wedding/wedding-04.jpg",
      caption: "Hân hoan đón chào chương mới của cuộc đời",
    },
    {
      src: "assets/images/wedding/wedding-05.jpg",
      caption: "Móc ngoéo hẹn ước · Trăm năm chung lối",
    },
    {
      src: "assets/images/wedding/wedding-06.jpg",
      caption: "Nắm tay nhau đi qua mọi mùa nắng mưa",
    },
    {
      src: "assets/images/wedding/wedding-07.jpg",
      caption: "Điệu nhảy ngọt ngào của ngày chung đôi",
    },
    {
      src: "assets/images/wedding/wedding-08.jpg",
      caption: "Đức Phương & Khánh Huyền · 17.01.2027",
    },
  ],

  // Gợi ý bảng màu trang phục hài hòa với không gian tiệc cưới
  dressCode: {
    note: "Để những khung hình kỷ niệm thêm hài hòa và rạng rỡ, chúng mình gợi ý các gam màu thanh lịch dưới đây (không bắt buộc):",
    colors: [
      { name: "Kem Ngà", hex: "#F5EFE4", border: "#DDD1BC" },
      { name: "Be Ấm", hex: "#D6C0A0", border: "#C4AC89" },
      { name: "Vàng Mật Ong", hex: "#E4B84D", border: "#CFA138" },
      { name: "Xanh Olive", hex: "#8B9874", border: "#768360" },
      { name: "Đỏ Đô", hex: "#9E2B32", border: "#822026" },
    ],
  },

  schedule: {
    // Ngày cưới chính (định dạng ISO dùng cho bộ đếm ngược)
    weddingDateISO: "2027-01-17T11:30:00+07:00",
    lunarDate: "Nhằm ngày 10 tháng 12 năm Bính Ngọ",

    // Giờ cử hành Lễ Tân Hôn tại tư gia (bạn chỉnh lại giờ thực tế tại đây)
    ceremonyTime: "09 giờ 00 phút",
    ceremonyLocation: "Tư gia Nhà Trai · Hải Lăng - Quảng Trị",

    // Các mốc chương trình hiển thị trong lịch trình
    engagementDateISO: "2027-01-15",
    engagementTime: "09:00",
    engagementLocation: "Tư gia Nhà Gái · Hà Tĩnh",

    // Giờ đón khách & khai tiệc tại Roza Palace
    partyHour: "11",
    partyMinute: "30",

    churchCeremony: {
      dateISO: "2026-07-23",
      location: "Thánh Đường Giáo Họ Hạ Tứ",
      title: "THÁNH LỄ HÔN PHỐI ĐÃ ĐƯỢC CỬ HÀNH",
    },
  },

  venue: {
    name: "ROZA PALACE",
    subName: "NHÀ KHÁCH THÀNH CỔ",
    addressLine1: "Số 01 đường Lý Thái Tổ, phường Quảng Trị",
    addressLine2: "Tỉnh Quảng Trị",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Nh%C3%A0+kh%C3%A1ch+Th%C3%A0nh+C%E1%BB%95+S%E1%BB%91+01+L%C3%BD+Th%C3%A1i+T%E1%BB%95+Qu%E1%BA%A3ng+Tr%E1%BB%8B",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Nh%C3%A0+kh%C3%A1ch+Th%C3%A0nh+C%E1%BB%95,+01+L%C3%BD+Th%C3%A1i+T%E1%BB%95,+Qu%E1%BA%A3ng+Tr%E1%BB%8B&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },

  music: {
    // Danh sách nhạc nền (bạn có thể thêm hoặc thay bằng file .mp3 yêu thích trong assets/audio/)
    volume: 0.65,
    tracks: [
      {
        src: "assets/audio/wedding-theme.mp3",
        title: "A Thousand Years · Piano & Cello",
      },
    ],
  },

  // Tùy chọn gửi dữ liệu RSVP & Lời chúc về Google Sheets (điền Apps Script URL nếu có)
  rsvpEndpoint: "",

  // Hộp mừng cưới (đặt enabled: false nếu muốn ẩn)
  giftBox: {
    enabled: true,
    note: "Sự hiện diện của quý khách là món quà quý giá nhất với vợ chồng chúng tôi. Nếu ở xa không thể về chung vui, bạn có thể gửi lời chúc hoặc món quà nhỏ tại đây.",
    groomBank: {
      label: "Mừng Cưới Chú Rể",
      bankName: "Vietcombank",
      accountHolder: "TRAN DUC PHUONG",
      accountNumber: "0041000339850",
      qrImage: "assets/images/qr-groom.jpg",
    },
    brideBank: {
      label: "Mừng Cưới Cô Dâu",
      bankName: "Vietcombank",
      accountHolder: "HOANG THI KHANH HUYEN",
      accountNumber: "0041000356027",
      qrImage: "assets/images/qr-bride.jpg",
    },
  },

  initialWishes: [],
};
