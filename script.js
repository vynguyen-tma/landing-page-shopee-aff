let currentCategory = '';
let currentPage = 1;
let currentSearchQuery = '';
let currentResults = null;
const ITEMS_PER_PAGE = 8;

// Hàm bỏ dấu tiếng Việt
function removeVietnameseTones(str) {
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
    str = str.replace(/đ/g, 'd');
    str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, 'A');
    str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, 'E');
    str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, 'I');
    str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, 'O');
    str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, 'U');
    str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, 'Y');
    str = str.replace(/Đ/g, 'D');
    return str;
}

// Hàm render (hiển thị sản phẩm)
function renderProducts(categoryKey, page = 1, searchQuery = '') {
    const container = document.getElementById('product-grid');
    let items = [];
    let title = '';

    if (searchQuery.trim() !== '') {
        const query = searchQuery.trim().toLowerCase();
        const queryNoAccent = removeVietnameseTones(query);
        for (const key in products) {
            const category = products[key];
            category.items.forEach(item => {
                const itemName = item.name.toLowerCase();
                const itemNameNoAccent = removeVietnameseTones(itemName);
                if (itemName.includes(query) || itemNameNoAccent.includes(queryNoAccent) || itemNameNoAccent.includes(query)) {
                    items.push({ ...item, categoryName: category.name });
                }
            });
        }
        title = `🔍 Kết quả tìm kiếm cho "${searchQuery}" (${items.length} sản phẩm)`;
        currentSearchQuery = searchQuery;
        currentResults = items;
        currentCategory = '';
    } else {
        const category = products[categoryKey];
        if (!category) {
            container.innerHTML = '<p style="text-align:center;">Danh mục không tồn tại.</p>';
            return;
        }
        items = category.items;
        title = category.name;
        currentCategory = categoryKey;
        currentResults = null;
        currentSearchQuery = '';
    }

    const totalItems = items.length;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    if (page < 1) page = 1;
    if (page > totalPages && totalPages > 0) page = totalPages;
    if (totalPages === 0) page = 1;

    const start = (page - 1) * ITEMS_PER_PAGE;
    const end = Math.min(start + ITEMS_PER_PAGE, totalItems);
    const pageItems = items.slice(start, end);

    let html = `<h2>${title}</h2>`;
    if (totalItems === 0) {
        html += `<p style="text-align:center;font-size:1.2rem;color:#888;">Không tìm thấy sản phẩm nào.</p>`;
    } else {
        html += `<div class="product-grid">`;
        pageItems.forEach((item, index) => {
            // Mỗi thẻ sản phẩm sẽ gọi hàm openModal với dữ liệu của item
            html += `
                <div class="product-card" onclick="openModal('${item.id}', '${categoryKey}')">
                    <img src="${item.image}" alt="${item.name}" loading="lazy" />
                    <h4>${item.name}</h4>
                    <p class="price">${item.price}</p>
                    <a href="${item.affiliateLink}" target="_blank" class="btn-buy" onclick="event.stopPropagation();">Mua Ngay trên Shopee</a>
                </div>
            `;
        });
        html += `</div>`;
    }

    if (totalPages > 1) {
        html += `<div class="pagination">`;
        for (let i = 1; i <= totalPages; i++) {
            html += `<button onclick="goToPage(${i})" class="${i === page ? 'active' : ''}">${i}</button>`;
        }
        html += `</div>`;
    }

    container.innerHTML = html;
    currentPage = page;
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Hàm mở modal với thông tin sản phẩm
function openModal(productId, categoryKey) {
    // Tìm sản phẩm trong dữ liệu (ưu tiên tìm trong danh mục hiện tại hoặc kết quả tìm kiếm)
    let product = null;
    let category = products[categoryKey];
    if (category) {
        product = category.items.find(item => item.id == productId);
    }
    // Nếu không tìm thấy, duyệt tất cả danh mục (phòng trường hợp đang tìm kiếm)
    if (!product) {
        for (const key in products) {
            const found = products[key].items.find(item => item.id == productId);
            if (found) {
                product = found;
                break;
            }
        }
    }
    if (!product) {
        alert('Không tìm thấy sản phẩm.');
        return;
    }

    // Gán dữ liệu vào modal
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalName').textContent = product.name;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('modalDescription').textContent = product.description || 'Sản phẩm chất lượng cao, giá tốt.';
    document.getElementById('modalBuyLink').href = product.affiliateLink;

    // Hiện modal
    document.getElementById('productModal').style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Khóa cuộn trang
}

// Đóng modal
function closeModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Mở lại cuộn
}

// Đóng modal khi click ra ngoài (background)
function closeModalOutside(event) {
    if (event.target === document.getElementById('productModal')) {
        closeModal();
    }
}

// Hàm điều hướng trang
function goToPage(page) {
    if (currentSearchQuery.trim() !== '') {
        renderProducts('', page, currentSearchQuery);
    } else {
        renderProducts(currentCategory, page);
    }
}

// Hàm tìm kiếm
function searchProducts() {
    const input = document.getElementById('searchInput');
    const query = input.value.trim();
    if (query === '') {
        alert('Vui lòng nhập từ khóa tìm kiếm.');
        return;
    }
    renderProducts('', 1, query);
}

// Hàm xóa tìm kiếm
function clearSearch() {
    document.getElementById('searchInput').value = '';
    if (currentCategory) {
        renderProducts(currentCategory, 1);
    } else {
        const firstKey = Object.keys(products)[0];
        if (firstKey) renderProducts(firstKey, 1);
        else document.getElementById('product-grid').innerHTML = '<p>Không có sản phẩm.</p>';
    }
    currentSearchQuery = '';
    currentResults = null;
}

// Tự động tải danh mục đầu tiên khi trang load
window.onload = function() {
    const firstKey = Object.keys(products)[0];
    if (firstKey) renderProducts(firstKey, 1);
};

// Đóng modal khi nhấn phím ESC
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});