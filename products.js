const products = {
    "hang-gia-dung": {
        name: "Hàng Gia Dụng",
        items: [
            { id: 1, name: "Nồi cơm điện cao cấp", price: "1.200.000₫", image: "https://picsum.photos/seed/kitchen1/300/300", affiliateLink: "https://shopee.vn/product/12345", description: "Nồi cơm điện dung tích 1.8L, chống dính, nấu cơm ngon." },
            { id: 2, name: "Bộ dao kéo 5 món", price: "350.000₫", image: "https://picsum.photos/seed/kitchen2/300/300", affiliateLink: "https://shopee.vn/product/67890" },
            { id: 3, name: "Chảo chống dính 28cm", price: "450.000₫", image: "https://picsum.photos/seed/kitchen3/300/300", affiliateLink: "https://shopee.vn/product/11111" },
            { id: 4, name: "Bình thủy tinh đựng gia vị", price: "120.000₫", image: "https://picsum.photos/seed/kitchen4/300/300", affiliateLink: "https://shopee.vn/product/22222" },
            { id: 5, name: "Máy xay sinh tố đa năng", price: "850.000₫", image: "https://picsum.photos/seed/kitchen5/300/300", affiliateLink: "https://shopee.vn/product/33333" },
            { id: 6, name: "Bộ ấm trà thủy tinh", price: "280.000₫", image: "https://picsum.photos/seed/kitchen6/300/300", affiliateLink: "https://shopee.vn/product/44444" },
            { id: 7, name: "Kệ đựng chén bát inox", price: "560.000₫", image: "https://picsum.photos/seed/kitchen7/300/300", affiliateLink: "https://shopee.vn/product/55555" },
            { id: 8, name: "Bộ thìa dĩa 12 món", price: "190.000₫", image: "https://picsum.photos/seed/kitchen8/300/300", affiliateLink: "https://shopee.vn/product/66666" },
            { id: 9, name: "Nồi áp suất điện", price: "2.100.000₫", image: "https://picsum.photos/seed/kitchen9/300/300", affiliateLink: "https://shopee.vn/product/77777" },
            { id: 10, name: "Bộ lọ thủy tinh đựng thực phẩm", price: "320.000₫", image: "https://picsum.photos/seed/kitchen10/300/300", affiliateLink: "https://shopee.vn/product/88888" },
        ]
    },
    "do-cong-nghe": {
        name: "Đồ Công Nghệ",
        items: [
            { id: 1, name: "Điện thoại thông minh 128GB", price: "12.000.000₫", image: "https://picsum.photos/seed/tech1/300/300", affiliateLink: "https://shopee.vn/product/tech1" },
            { id: 2, name: "Laptop màn hình 15.6 inch", price: "18.500.000₫", image: "https://picsum.photos/seed/tech2/300/300", affiliateLink: "https://shopee.vn/product/tech2" },
            { id: 3, name: "Màn hình cong 27 inch", price: "6.000.000₫", image: "https://picsum.photos/seed/tech3/300/300", affiliateLink: "https://shopee.vn/product/tech3" },
            { id: 4, name: "Tai nghe Bluetooth chống ồn", price: "1.500.000₫", image: "https://picsum.photos/seed/tech4/300/300", affiliateLink: "https://shopee.vn/product/tech4" },
            { id: 5, name: "USB 64GB tốc độ cao", price: "200.000₫", image: "https://picsum.photos/seed/tech5/300/300", affiliateLink: "https://shopee.vn/product/tech5" },
            { id: 6, name: "Chuột không dây cao cấp", price: "450.000₫", image: "https://picsum.photos/seed/tech6/300/300", affiliateLink: "https://shopee.vn/product/tech6" },
            { id: 7, name: "Sạc dự phòng 20000mAh", price: "550.000₫", image: "https://picsum.photos/seed/tech7/300/300", affiliateLink: "https://shopee.vn/product/tech7" },
            { id: 8, name: "Bàn phím cơ RGB", price: "890.000₫", image: "https://picsum.photos/seed/tech8/300/300", affiliateLink: "https://shopee.vn/product/tech8" },
            { id: 9, name: "Webcam Full HD 1080p", price: "650.000₫", image: "https://picsum.photos/seed/tech9/300/300", affiliateLink: "https://shopee.vn/product/tech9" },
            { id: 10, name: "Loa Bluetooth di động", price: "1.200.000₫", image: "https://picsum.photos/seed/tech10/300/300", affiliateLink: "https://shopee.vn/product/tech10" },
            { id: 11, name: "Ổ cứng SSD 1TB", price: "3.500.000₫", image: "https://picsum.photos/seed/tech11/300/300", affiliateLink: "https://shopee.vn/product/tech11" },
        ]
    },
    "hoa-my-pham": {
        name: "Hóa Mỹ Phẩm",
        items: [
            { id: 1, name: "Kem chống nắng SPF 50", price: "250.000₫", image: "https://picsum.photos/seed/beauty1/300/300", affiliateLink: "https://shopee.vn/product/beauty1" },
            { id: 2, name: "Serum vitamin C", price: "480.000₫", image: "https://picsum.photos/seed/beauty2/300/300", affiliateLink: "https://shopee.vn/product/beauty2" },
            { id: 3, name: "Sữa rửa mặt sạch sâu", price: "190.000₫", image: "https://picsum.photos/seed/beauty3/300/300", affiliateLink: "https://shopee.vn/product/beauty3" },
            { id: 4, name: "Kem dưỡng ẩm da", price: "320.000₫", image: "https://picsum.photos/seed/beauty4/300/300", affiliateLink: "https://shopee.vn/product/beauty4" },
            { id: 5, name: "Son môi lì không trôi", price: "180.000₫", image: "https://picsum.photos/seed/beauty5/300/300", affiliateLink: "https://shopee.vn/product/beauty5" },
            { id: 6, name: "Nước tẩy trang 300ml", price: "210.000₫", image: "https://picsum.photos/seed/beauty6/300/300", affiliateLink: "https://shopee.vn/product/beauty6" },
            { id: 7, name: "Mặt nạ đất sét 100g", price: "150.000₫", image: "https://picsum.photos/seed/beauty7/300/300", affiliateLink: "https://shopee.vn/product/beauty7" },
            { id: 8, name: "Kem lót trang điểm", price: "280.000₫", image: "https://picsum.photos/seed/beauty8/300/300", affiliateLink: "https://shopee.vn/product/beauty8" },
            { id: 9, name: "Phấn phủ kiềm dầu", price: "220.000₫", image: "https://picsum.photos/seed/beauty9/300/300", affiliateLink: "https://shopee.vn/product/beauty9" },
        ]
    }
};