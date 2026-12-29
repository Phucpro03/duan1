export type ProductCategory = "dam" | "set" | "ao-dai";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  collectionTag: string;
  price: number;
  originalPrice?: number;
  isNew?: boolean;
  isBestSeller?: boolean;
  isHero?: boolean;
  sizeNote: string;
  fabricNote: string;
  color: string;
  images: string[];
  description: string;
  occasion: string;
}

export interface CollectionCard {
  id: string;
  title: string;
  subtitle: string;
  countLabel: string;
  category: ProductCategory | "new-in";
  image: string;
}

export interface StoreInfo {
  id: string;
  name: string;
  district: string;
  address: string;
  hours: string;
  phone: string;
  mapsUrl: string;
  embedUrl: string;
  note: string;
}

export interface LookbookVideo {
  id: string;
  title: string;
  caption: string;
  tag: string;
  src: string;
  poster: string;
}

export const BRAND = {
  name: "ANNA clothing",
  shortName: "ANNA",
  tagline: "Nữ tính · Ngọt ngào · Dễ mặc mỗi ngày",
  hotlineDisplay: "0902 757 892",
  hotlineRaw: "0902757892",
  facebookUrl: "https://www.facebook.com/ANNAclothing/?locale=vi_VN",
  messengerUrl: "https://m.me/ANNAclothing",
  zaloUrl: "https://zalo.me/0902757892",
  googleMapsMainUrl:
    "https://www.google.com/maps/place/ANNA/@10.7815676,106.673925,17z/data=!3m1!4b1!4m6!3m5!1s0x31752f2827ce0ca1:0x1c2845e00bec79db!8m2!3d10.7815623!4d106.6764999!16s%2Fg%2F11d_tft1s8?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  followersLabel: "325K+",
  googleRating: "4.2",
  googleReviewsCount: 340,
  storesCount: 3,
  logo: "/477000684_1055873073253921_1589589820009636252_n.jpg",
  anniversaryBanner: "/740753935_4100334880109848_9199953090602296998_n.jpg",
  fabricDetail: "/938647566_30229968403267701_6765972316701285709_n.jpg",
  saleName: "End of Season Sale",
  saleDiscount: "Giảm đến 20%",
  saleEndLabel: "hết 27/12",
  contactPerson: "Nhật Quyên",
};

export const STORES: StoreInfo[] = [
  {
    id: "q3",
    name: "ANNA Cách Mạng Tháng 8",
    district: "Phường Nhiêu Lộc (Quận 3 cũ)",
    address: "292/26 Cách Mạng Tháng 8, phường Nhiêu Lộc, TP. HCM",
    hours: "09:30 – 21:30 · Mở cửa mỗi ngày",
    phone: "0902 757 892",
    mapsUrl: BRAND.googleMapsMainUrl,
    embedUrl:
      "https://maps.google.com/maps?q=10.7815623,106.6764999&z=16&output=embed",
    note: "Chi nhánh chính · Đầy đủ mẫu mới, phòng thử rộng rãi",
  },
  {
    id: "gv",
    name: "ANNA Quang Trung",
    district: "Phường Gò Vấp",
    address: "406 Quang Trung, phường Gò Vấp, TP. HCM",
    hours: "09:30 – 21:30 · Mở cửa mỗi ngày",
    phone: "0902 757 892",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=406+Quang+Trung,+Go+Vap,+Ho+Chi+Minh",
    embedUrl:
      "https://maps.google.com/maps?q=406+Quang+Trung,+Go+Vap,+Ho+Chi+Minh&z=16&output=embed",
    note: "Vị trí mặt tiền dễ tìm · Thử đồ mẫu trước khi lấy hàng mới",
  },
  {
    id: "q1",
    name: "ANNA Nguyễn Cư Trinh",
    district: "Quận 1",
    address: "73 Nguyễn Cư Trinh, Quận 1, TP. HCM",
    hours: "09:30 – 21:30 · Mở cửa mỗi ngày",
    phone: "0902 757 892",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=73+Nguyen+Cu+Trinh,+Quan+1,+Ho+Chi+Minh",
    embedUrl:
      "https://maps.google.com/maps?q=73+Nguyen+Cu+Trinh,+Quan+1,+Ho+Chi+Minh&z=16&output=embed",
    note: "Ngay trung tâm Quận 1 · Tiện ghé thử đầm tiệc & áo dài",
  },
];

export const COLLECTIONS: CollectionCard[] = [
  {
    id: "col-party",
    title: "ĐẦM DỰ TIỆC & MAXI",
    subtitle: "Dáng dài thanh lịch, lụa & voan bay nhẹ",
    countLabel: "8 thiết kế",
    category: "dam",
    image: "/938773851_1904459594134807_2100618740138646938_n.jpg",
  },
  {
    id: "col-babydoll",
    title: "ĐẦM XÒE & BABYDOLL",
    subtitle: "Ngọt ngào đi chơi, hẹn hò & dạo phố",
    countLabel: "12+ thiết kế",
    category: "new-in",
    image: "/972154904_1194239403142706_4024227244172916424_n.jpg",
  },
  {
    id: "col-sets",
    title: "SET BỘ & ÁO KIỂU",
    subtitle: "Phối sẵn chuẩn gu, tiện mặc nhanh mỗi sáng",
    countLabel: "10 thiết kế",
    category: "set",
    image: "/939781620_1348038800782140_7318351860850116109_n.jpg",
  },
  {
    id: "col-aodai",
    title: "ÁO DÀI CÁCH TÂN",
    subtitle: "Gấm & lụa truyền thống pha nét trẻ trung",
    countLabel: "6 thiết kế",
    category: "ao-dai",
    image: "/981435803_4044803312495647_6123854325534583811_n.jpg",
  },
];

export const PRODUCTS: Product[] = [
  // --- FEATURED / NAMED IN DOC ---
  {
    id: "remi-dress",
    name: "Remi Dress",
    subtitle: "Đầm công chúa dáng dài cúp ngực voan kem",
    category: "dam",
    collectionTag: "Đầm dự tiệc",
    price: 440000,
    originalPrice: 550000,
    isNew: true,
    isBestSeller: true,
    isHero: true,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Voan hoa nổi kèm lót lụa mịn dày dặn",
    color: "Trắng kem",
    images: ["/938773851_1904459594134807_2100618740138646938_n.jpg"],
    description:
      "Thiết kế cúp ngực dáng dài tôn eo, tùng voan hoa nổi xòe bay bổng. Cực hợp cho tiệc cưới, sinh nhật và bộ ảnh kỷ niệm.",
    occasion: "Đi tiệc · Chụp ảnh",
  },
  {
    id: "joey-dress",
    name: "Joey Dress",
    subtitle: "Đầm ren 2 dây trắng kem thắt nơ ngực",
    category: "dam",
    collectionTag: "Đầm dạo phố",
    price: 336000,
    originalPrice: 420000,
    isNew: true,
    isBestSeller: true,
    isHero: true,
    sizeNote: "Freesize (40–55kg)",
    fabricNote: "Ren thêu họa tiết hoa mềm, lót cotton mát",
    color: "Trắng kem",
    images: ["/972154551_1188442310500837_4980289997321121860_n.jpg"],
    description:
      "Form chữ A ôm nhẹ eo, điểm dây thắt nơ tinh tế ở ngực và đường viền ren scalloped ở gấu váy — ngọt ngào mà vẫn thanh lịch.",
    occasion: "Hẹn hò · Du lịch",
  },
  {
    id: "keva-dress",
    name: "Keva Dress",
    subtitle: "Đầm vàng bơ cổ V tay bồng xếp ly xòe",
    category: "dam",
    collectionTag: "Đầm xòe",
    price: 350000,
    isNew: true,
    isHero: true,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Linen pha mềm rủ, lên form đứng phom",
    color: "Vàng bơ",
    images: [
      "/970669926_2054765305210485_5186115034784126476_n.jpg",
      "/971768232_3148165838876598_8191673856437176497_n.jpg",
    ],
    description:
      "Tone vàng bơ trendy tôn da, chi tiết khuy vải dọc cổ V, dây buộc eo điều chỉnh vừa vặn và phần ly váy xòe tự nhiên.",
    occasion: "Đi chơi · Cafe cuối tuần",
  },
  {
    id: "set-dency",
    name: "Set Dency",
    subtitle: "Set áo kiểu vàng bơ viền ren & chân váy midi",
    category: "set",
    collectionTag: "Set bộ",
    price: 384000,
    originalPrice: 480000,
    isNew: true,
    isBestSeller: true,
    isHero: true,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Cotton lụa thoáng mát phối ren tinh xảo",
    color: "Vàng bơ",
    images: ["/939781620_1348038800782140_7318351860850116109_n.jpg"],
    description:
      "Set 2 món phối sẵn vừa vặn: áo cổ V tay bồng viền ren cùng chân váy midi nhún hông thanh thoát, dễ mặc đi dã ngoại hay chụp ảnh.",
    occasion: "Du lịch · Chụp ảnh",
  },
  {
    id: "ao-dai-nguyet-hoa",
    name: "Áo dài Nguyệt Hoa",
    subtitle: "Áo dài cách tân lụa đỏ đô tay suông kèm quần trắng",
    category: "ao-dai",
    collectionTag: "Áo dài cách tân",
    price: 464000,
    originalPrice: 580000,
    isNew: true,
    isBestSeller: true,
    isHero: true,
    sizeNote: "Freesize (42–58kg)",
    fabricNote: "Lụa gấm ánh mịn, rủ tà đẹp, không nhăn",
    color: "Đỏ đô",
    images: ["/938815038_3006480166395468_3033478560844150119_n.jpg"],
    description:
      "Sắc đỏ đô sang trọng, tay suông đính nút kết tua rua duyên dáng, đi kèm quần lụa trắng kem ống rộng — tôn dáng cho dịp lễ Tết.",
    occasion: "Lễ Tết · Chụp ảnh",
  },
  {
    id: "dam-bach-ly-ao-dai",
    name: "Nguyệt Hoa Gấm Trắng",
    subtitle: "Đầm / Áo dài cách tân trắng gấm hoa tay voan loe",
    category: "ao-dai",
    collectionTag: "Áo dài cách tân",
    price: 392000,
    originalPrice: 490000,
    isNew: true,
    isHero: true,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Gấm hoa nổi phối tay voan kính bay nhẹ",
    color: "Trắng kem",
    images: ["/963471586_2359395691480596_3416914271932259154_n.jpg"],
    description:
      "Dáng ngắn trẻ trung dễ di chuyển, cúc tàu kết tay thủ công và tay voan loe thanh thoát phù hợp diện Tết lẫn cafe phố cổ.",
    occasion: "Lễ Tết · Hẹn hò",
  },

  // --- ĐẦM DỰ TIỆC / MAXI ---
  {
    id: "ruby-silk-maxi",
    name: "Ruby Silk Dress",
    subtitle: "Đầm dài lụa đỏ đô cổ V thắt nơ ngực",
    category: "dam",
    collectionTag: "Đầm dự tiệc",
    price: 420000,
    originalPrice: 520000,
    isNew: true,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Lụa satin ánh mờ mềm rủ",
    color: "Đỏ đô",
    images: ["/938745902_1169343036103169_4227893107866783524_n.jpg"],
    description:
      "Điểm nhấn nơ dây dài trước ngực cùng đường cắt eo cao giúp tôn dáng và tạo nét quyến rũ dịu dàng cho buổi tối hẹn hò.",
    occasion: "Dự tiệc · Hẹn hò",
  },
  {
    id: "elise-halter-maxi",
    name: "Elise Halter Maxi",
    subtitle: "Đầm maxi lụa trắng kem cổ yếm phối eo ren",
    category: "dam",
    collectionTag: "Đầm dự tiệc",
    price: 430000,
    isNew: true,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Lụa mịn phối ren lưới phần chân ngực",
    color: "Trắng kem",
    images: ["/938745992_1648036177370938_2789382626711335588_n.jpg"],
    description:
      "Cổ yếm thanh thoát khoe vai trần, đường nhấn eo ren tinh tế kéo dài tỉ lệ cơ thể một cách tự nhiên.",
    occasion: "Tiệc tối · Du lịch biển",
  },
  {
    id: "celine-blue-maxi",
    name: "Celina Blue Maxi",
    subtitle: "Đầm maxi lụa xanh dương nhạt cổ yếm",
    category: "dam",
    collectionTag: "Đầm dự tiệc",
    price: 390000,
    originalPrice: 480000,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Lụa satin xanh trời bắt sáng nhẹ",
    color: "Xanh dương nhạt",
    images: [
      "/972198890_30200869292838278_6951377888610616128_n.jpg",
      "/941123359_1457314079718882_509344922123631013_n.jpg",
    ],
    description:
      "Thiết kế thướt tha màu xanh da trời dịu mắt, cực ăn ảnh khi chụp ngoại cảnh bên hồ hoặc tiệc ngoài trời.",
    occasion: "Chụp ảnh · Dự tiệc",
  },
  {
    id: "luna-sequin-mint",
    name: "Luna Sequin Dress",
    subtitle: "Đầm lụa xanh ngọc 2 dây đính sequin ngực",
    category: "dam",
    collectionTag: "Đầm dự tiệc",
    price: 368000,
    originalPrice: 460000,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Lụa mềm phối sequin tinh tế phần ngực",
    color: "Xanh ngọc",
    images: [
      "/968744013_1476474177362595_7908874231594201669_n.jpg",
      "/941123359_1457314079718882_509344922123631013_n.jpg",
    ],
    description:
      "Bản phối lụa trơn 2 dây bản to kết hợp chi tiết bắt sáng nhẹ nơi ngực áo, có 2 gam xanh ngọc và xanh dương nhạt.",
    occasion: "Tiệc sinh nhật · Dạo phố",
  },
  {
    id: "noelle-black-lace",
    name: "Noelle Lace Dress",
    subtitle: "Đầm ren đen dự tiệc cổ cao tay bồng xếp ly",
    category: "dam",
    collectionTag: "Đầm dự tiệc",
    price: 392000,
    originalPrice: 490000,
    sizeNote: "Freesize (42–54kg)",
    fabricNote: "Ren hoa đen mềm, lót kín đáo",
    color: "Đen",
    images: ["/961466792_2994887210867632_5911859568961813092_n.jpg"],
    description:
      "Phong cách cổ điển sang trọng, ôm nhẹ đường cong nhờ kỹ thuật xếp ly hông khéo léo.",
    occasion: "Tiệc tối · Hẹn hò",
  },
  {
    id: "mocha-lace-babydoll",
    name: "Mocha Lace Dress",
    subtitle: "Đầm 2 dây nâu phối ren đen dáng babydoll",
    category: "dam",
    collectionTag: "Đầm dạo phố",
    price: 312000,
    originalPrice: 390000,
    sizeNote: "Freesize (40–56kg)",
    fabricNote: "Vải gân mềm màu nâu đất phối ren đen",
    color: "Nâu phối đen",
    images: ["/976084012_3068452730180591_5639971514099006787_n.jpg"],
    description:
      "Tone nâu vintage phối cùng ren đen cá tính nhưng vẫn bay bổng — hợp mix cùng boots cao cổ khi đi Đà Lạt.",
    occasion: "Du lịch · Đà Lạt",
  },

  // --- ĐẦM XÒE / BABYDOLL ---
  {
    id: "daisy-collar-babydoll",
    name: "Daisy Babydoll",
    subtitle: "Đầm babydoll trắng kem cổ sen hoa nhí",
    category: "dam",
    collectionTag: "Đầm babydoll",
    price: 320000,
    isNew: true,
    sizeNote: "Freesize (40–58kg)",
    fabricNote: "Thân trên hoa nhí dệt nổi, tùng voan kem lót mềm",
    color: "Trắng kem",
    images: [
      "/972154904_1194239403142706_4024227244172916424_n.jpg",
      "/939335973_1165647312676596_5406860456689917046_n.jpg",
    ],
    description:
      "Dáng babydoll giấu dáng cực khéo, cổ sen hoa nhí đính nơ nhỏ xinh — mặc lên là auto dễ thương.",
    occasion: "Đi học · Cafe cuối tuần",
  },
  {
    id: "rosie-halter-floral",
    name: "Rosie Floral Dress",
    subtitle: "Đầm cổ yếm kem hoa nhí thắt nơ hồng viền ren",
    category: "dam",
    collectionTag: "Đầm xòe",
    price: 336000,
    originalPrice: 420000,
    isNew: true,
    sizeNote: "Freesize (40–54kg)",
    fabricNote: "Cotton hoa nhí hồng dịu, viền ren gấu trắng",
    color: "Kem hoa hồng",
    images: ["/942314324_1530992728961465_9010316927500374785_n.jpg"],
    description:
      "Form corset xòe cổ yếm thắt nơ hồng pastel nổi bật, cực xinh khi diện đi picnic hoặc sinh nhật cùng hội bạn.",
    occasion: "Picnic · Sinh nhật",
  },
  {
    id: "chloe-off-shoulder",
    name: "Chloe Ruffle Dress",
    subtitle: "Đầm trắng trễ vai bèo tầng dáng corset xòe",
    category: "dam",
    collectionTag: "Đầm xòe",
    price: 360000,
    isNew: true,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Voan lụa trắng kem mềm nhẹ nhiều tầng",
    color: "Trắng kem",
    images: ["/939957381_4665724263700823_4305863829213264874_n.jpg"],
    description:
      "Chi tiết bèo tầng mềm mại khoe trọn xương quai xanh, phần thân ôm nhẹ tôn vòng eo thon gọn.",
    occasion: "Hẹn hò · Chụp ảnh",
  },
  {
    id: "sunny-button-dress",
    name: "Sunny Cream Dress",
    subtitle: "Đầm vàng bơ cài nút giữa tay bồng viền ren",
    category: "dam",
    collectionTag: "Đầm xòe",
    price: 304000,
    originalPrice: 380000,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Thô đũi mềm màu vàng kem mát nhẹ",
    color: "Vàng bơ",
    images: ["/972153971_3094776904203053_135207053543423299_n.jpg"],
    description:
      "Thiết kế tay bồng cổ điển, hàng nút dọc thân và viền ren nhẹ ở gấu váy — đơn giản mà cực kỳ hút mắt.",
    occasion: "Đi chơi · Dạo phố",
  },
  {
    id: "bella-mint-corset",
    name: "Bella Mint Dress",
    subtitle: "Đầm 2 dây xanh mint nhạt dáng corset xếp ly",
    category: "dam",
    collectionTag: "Đầm xòe",
    price: 296000,
    originalPrice: 370000,
    sizeNote: "Freesize (40–55kg)",
    fabricNote: "Cotton pha mát nhẹ, co giãn lưng sau",
    color: "Xanh mint",
    images: ["/968361560_1605515164954857_4665114059613121410_n.jpg"],
    description:
      "Sắc xanh mint dịu mát cho những ngày nắng Sài Gòn, dễ phối thêm áo khoác mỏng hoặc cardigan kem.",
    occasion: "Đi chơi · Du lịch",
  },
  {
    id: "pastel-bow-babydoll",
    name: "Mimi Pastel Dress",
    subtitle: "Đầm babydoll xanh pastel 2 dây xếp ly viền ren",
    category: "dam",
    collectionTag: "Đầm babydoll",
    price: 290000,
    sizeNote: "Freesize (40–58kg)",
    fabricNote: "Vải xô mịn thấm hút mồ hôi tốt",
    color: "Xanh pastel",
    images: ["/939506198_4788054071442887_3229216367912828652_n.jpg"],
    description:
      "Dáng rộng thoải mái, điểm xuyết dây thắt nơ mảnh và đường xếp ly mềm mại trước ngực.",
    occasion: "Dạo phố · Cafe",
  },
  {
    id: "cream-lace-mini",
    name: "Butter Lace Mini",
    subtitle: "Đầm xòe ngắn kem bơ phối ren ngực & gấu váy",
    category: "dam",
    collectionTag: "Đầm xòe",
    price: 310000,
    sizeNote: "Freesize (40–55kg)",
    fabricNote: "Cotton lụa kem bơ phối ren chỉ mảnh",
    color: "Kem bơ",
    images: [
      "/939068744_916577821517158_8338134874106435116_n.jpg",
      "/961467200_1158541770097491_5132417846862641798_n.jpg",
    ],
    description:
      "Gam kem bơ ấm áp, thiết kế tối giản tôn da và dễ kết hợp giày Mary Jane hoặc túi xách mini.",
    occasion: "Đi chơi · Sinh nhật",
  },
  {
    id: "sky-polka-dress",
    name: "Sky Polka Dress",
    subtitle: "Đầm 2 dây xanh dương pastel chấm bi phối ren",
    category: "dam",
    collectionTag: "Đầm dạo phố",
    price: 288000,
    originalPrice: 360000,
    sizeNote: "Freesize (40–55kg)",
    fabricNote: "Voan lót thoáng nhẹ, họa tiết bi nhỏ",
    color: "Xanh pastel chấm bi",
    images: ["/974343823_1118802247863994_917372464811556181_n.jpg"],
    description:
      "Họa tiết chấm bi vintage trên nền xanh baby nhẹ nhàng, tạo cảm giác tươi tắn ngay từ cái nhìn đầu tiên.",
    occasion: "Dạo phố · Du lịch",
  },
  {
    id: "navy-plaid-puff",
    name: "Alice Plaid Dress",
    subtitle: "Đầm kẻ caro xanh than tay bồng thắt nơ ngực",
    category: "dam",
    collectionTag: "Đầm xòe",
    price: 315000,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Thô caro dệt sợi đứng phom, ít nhăn",
    color: "Xanh than caro",
    images: ["/975053068_1760293838822812_7242629421693924950_n.jpg"],
    description:
      "Phong cách tiểu thư cổ điển với tay bồng nhẹ và nơ thắt ngực thanh lịch.",
    occasion: "Đi học · Đi làm trẻ",
  },

  // --- SET BỘ & ÁO KIỂU ---
  {
    id: "set-pink-corset",
    name: "Set Blossom Pink",
    subtitle: "Set bộ hoa nhí hồng pastel áo corset & váy xếp tầng",
    category: "set",
    collectionTag: "Set bộ",
    price: 368000,
    originalPrice: 460000,
    isNew: true,
    sizeNote: "Freesize (40–54kg)",
    fabricNote: "Cotton hoa hồng nhí mềm, lên dáng gọn eo",
    color: "Hồng pastel",
    images: ["/938873424_2565268717296359_4862125824761788952_n.jpg"],
    description:
      "Gồm áo corset tay bồng peplum nhẹ và chân váy ngắn xếp tầng đồng bộ — có thể tách rời phối cùng nhiều đồ khác.",
    occasion: "Chụp ảnh · Hẹn hò",
  },
  {
    id: "set-cream-ruffle",
    name: "Set Camille Cream",
    subtitle: "Set bộ kem bèo ngực phối chân váy ngắn",
    category: "set",
    collectionTag: "Set bộ",
    price: 390000,
    isNew: true,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Vải sọc hoa nhí dệt nổi màu kem vintage",
    color: "Kem sọc hoa nhí",
    images: ["/939708268_2597207110778317_3175742726813318687_n.jpg"],
    description:
      "Điểm nhấn bèo nhún tiểu thư trước ngực áo cùng chân váy chữ A gọn dáng — đậm chất nàng thơ Paris.",
    occasion: "Cafe vintage · Hẹn hò",
  },
  {
    id: "set-navy-peterpan",
    name: "Set Clara Navy",
    subtitle: "Set bộ kẻ xanh than áo cổ Peter Pan & chân váy bí",
    category: "set",
    collectionTag: "Set bộ",
    price: 352000,
    originalPrice: 440000,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Kaki mỏng kẻ mịn phối ren trắng phần vạt áo",
    color: "Xanh than",
    images: [
      "/938745993_1723731642636370_1823313047125272911_n.jpg",
      "/972794559_1910836600364310_6543200558137239055_n.jpg",
    ],
    description:
      "Áo cổ Peter Pan phối viền ren trắng tinh khôi mix chân váy bí phồng đáng yêu — mặc đi học hay dạo phố đều chuẩn.",
    occasion: "Đi học · Đi chơi",
  },
  {
    id: "set-autumn-plaid",
    name: "Set Maple Plaid",
    subtitle: "Set áo kiểu kem tay dài & chân váy midi caro nâu",
    category: "set",
    collectionTag: "Set bộ",
    price: 376000,
    originalPrice: 470000,
    isNew: true,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Áo thun gân mềm viền bèo, chân váy caro rủ",
    color: "Kem phối nâu caro",
    images: [
      "/964068514_1492270076432222_8837963572719717559_n.jpg",
      "/981029844_1025415600131520_91087553210021041_n.jpg",
      "/981191035_1175720055106124_6436867949504483284_n.jpg",
      "/981415252_1653783606057379_430296491718400427_n.jpg",
      "/982136846_1578261277468417_8568730916475966754_n.jpg",
    ],
    description:
      "Phối màu kem – nâu ấm áp chuẩn thu đông, chân váy đuôi nhọn bất đối xứng tạo chuyển động mềm mại khi bước đi.",
    occasion: "Cafe · Đi làm trẻ",
  },
  {
    id: "set-rose-pumpkin",
    name: "Set Rosette White",
    subtitle: "Set bộ trắng hoa hồng nhí áo cổ sen & quần bí",
    category: "set",
    collectionTag: "Set bộ",
    price: 340000,
    sizeNote: "Freesize (40–55kg)",
    fabricNote: "Cotton hoa hồng nhí thoáng nhẹ",
    color: "Trắng hoa hồng",
    images: ["/938902230_4503197343261689_7540397168530890698_n.jpg"],
    description:
      "Phom áo cổ sen kết hợp quần bí bồng giúp bạn thoải mái vận động mà vẫn giữ trọn nét nữ tính.",
    occasion: "Đi chơi · Picnic",
  },
  {
    id: "set-dark-plaid",
    name: "Set Velvet Plaid",
    subtitle: "Set bộ kẻ caro tối áo corset viền ren đen",
    category: "set",
    collectionTag: "Set bộ",
    price: 360000,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Vải caro đứng form viền ren đen mảnh",
    color: "Caro trầm",
    images: ["/972154301_2621800184954066_4399887362318114808_n.jpg"],
    description:
      "Nét pha trộn giữa coquette ngọt ngào và cá tính nhẹ nhàng với viền ren đen chạy dọc thân áo và gấu váy.",
    occasion: "Đi chơi tối · Chụp ảnh",
  },

  // --- ÁO DÀI CÁCH TÂN ---
  {
    id: "ao-dai-mint-brocade",
    name: "Áo dài Thanh Ngọc",
    subtitle: "Áo dài cách tân gấm xanh mint kèm quần trắng",
    category: "ao-dai",
    collectionTag: "Áo dài cách tân",
    price: 448000,
    originalPrice: 560000,
    isNew: true,
    sizeNote: "Freesize (42–58kg)",
    fabricNote: "Gấm hoa chìm xanh mint thoáng mát, kèm quần lụa kem",
    color: "Xanh mint",
    images: [
      "/981435803_4044803312495647_6123854325534583811_n.jpg",
      "/972154529_2055487785119753_1373204033140747478_n.jpg",
      "/981029972_1222581887118780_5160689193192814474_n.jpg",
    ],
    description:
      "Sắc xanh mint trong trẻo dịu dàng, chi tiết nút ngọc và viền tay trắng kem giúp tôn nét thanh tao cho bộ ảnh Tết.",
    occasion: "Lễ Tết · Chụp ảnh",
  },
  {
    id: "ao-dai-ngan-do-tuoi",
    name: "Đầm Cách Tân Cúc Tàu",
    subtitle: "Đầm / Áo dài cách tân ngắn gấm đỏ cúc tàu đen",
    category: "ao-dai",
    collectionTag: "Áo dài cách tân",
    price: 384000,
    originalPrice: 480000,
    isNew: true,
    sizeNote: "Freesize (42–55kg)",
    fabricNote: "Gấm đỏ dệt hoa nổi dày dặn, lên dáng chiết eo",
    color: "Đỏ tươi",
    images: ["/938855774_1413620467378382_2201503845828517383_n.jpg"],
    description:
      "Sắc đỏ rực rỡ may mắn đầu năm, hàng cúc tàu đen nổi bật trên nền gấm hoa chìm tôn dáng thanh mảnh.",
    occasion: "Lễ Tết · Dự tiệc",
  },
  {
    id: "ao-dai-ngan-do-do",
    name: "Đầm Cách Tân Hồng Bảo",
    subtitle: "Đầm / Áo dài cách tân ngắn gấm đỏ đô tay loe",
    category: "ao-dai",
    collectionTag: "Áo dài cách tân",
    price: 400000,
    originalPrice: 500000,
    sizeNote: "Freesize (42–56kg)",
    fabricNote: "Gấm dệt họa tiết tròn ánh đen đỏ cổ điển",
    color: "Đỏ đô họa tiết",
    images: ["/978485079_2240351983526383_976411161806915264_n.jpg"],
    description:
      "Phom tay loe che bắp tay khéo léo, chất gấm dày dặn đứng phom mang đậm hơi thở cổ phong sang trọng.",
    occasion: "Lễ Tết · Tiệc cuối năm",
  },
];

export const HERO_PRODUCTS = PRODUCTS.filter((p) => p.isHero);

export const NEW_IN_VIDEOS: LookbookVideo[] = [
  {
    id: "vid-unbox",
    title: "Unbox túi ANNA & mẫu hoa nhí kem",
    caption: "Cận cảnh đường may bèo nhún, chất vải mềm nhẹ và trải nghiệm mở túi chuẩn xinh tại ANNA.",
    tag: "UNBOXING",
    src: "/Video/FDown.vn_Tai_video_Facebook_720p (HD)_0fc7.mp4",
    poster: "/942314324_1530992728961465_9010316927500374785_n.jpg",
  },
  {
    id: "vid-maxi",
    title: "New In · Đầm maxi trắng cổ yếm ren",
    caption: "Phom rủ thanh thoát trên ma-nơ-canh, thiết kế dành cho những buổi tiệc và chuyến đi cuối năm.",
    tag: "NEW IN",
    src: "/Video/FDown.vn_Tai_video_Facebook_720p (HD)_1255.mp4",
    poster: "/938745992_1648036177370938_2789382626711335588_n.jpg",
  },
  {
    id: "vid-babydoll",
    title: "Babydoll trắng kem chấm bi cổ sen",
    caption: "Phom dáng dễ mặc cho mọi dáng người freesize — lên kệ đồng loạt tại cả 3 cửa hàng TP. HCM.",
    tag: "LOOKBOOK",
    src: "/Video/FDown.vn_Tai_video_Facebook_720p (HD)_f0cc.mp4",
    poster: "/972154904_1194239403142706_4024227244172916424_n.jpg",
  },
];

export const USP_HIGHLIGHTS = [
  {
    title: "Đa số Freesize, giá mềm",
    description:
      "Dễ chọn size, dễ mua nhanh mà vẫn vừa vặn và tôn dáng cho học sinh, sinh viên và nàng công sở trẻ.",
  },
  {
    title: "Mẫu mới cập nhật mỗi ngày",
    description:
      "Tủ đồ luôn tươi mới với các thiết kế đầm xòe, set bộ, đồ tiệc và áo dài cách tân theo mùa.",
  },
  {
    title: "Thử đồ mẫu, lấy đồ mới",
    description:
      "Khách được thử thoải mái đồ mẫu tại cửa hàng, nhân viên nhiệt tình lấy hàng mới nguyên tag khi thanh toán.",
  },
  {
    title: "Đồ xinh, vải đẹp được kiểm chứng",
    description:
      "Hơn 10 năm xây dựng thương hiệu với 325K+ người theo dõi Facebook và 4.2★ từ 340 đánh giá Google.",
  },
];

export const TRUST_STRIP_ITEMS = [
  "10+ NĂM THƯƠNG HIỆU",
  "325K+ FACEBOOK",
  "4.2★ GOOGLE · 340 ĐÁNH GIÁ",
  "FREESIZE DỄ MẶC",
  "NEW IN MỖI NGÀY",
  "3 CỬA HÀNG TP. HCM",
];
