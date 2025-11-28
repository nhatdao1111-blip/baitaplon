// Khởi tạo danh sách sản phẩm (lấy từ localStorage hoặc mặc định)
let products = JSON.parse(localStorage.getItem('products')) || [
  { name: 'Điện thoại', qty: 120 },
  { name: 'Laptop', qty: 85 },
  { name: 'Tai nghe', qty: 50 },
  { name: 'Sạc dự phòng', qty: 3 },
  { name: 'Chuột máy tính', qty: 0 },
];

const productTableBody = document.querySelector('#productTable tbody');
const addProductForm = document.getElementById('addProductForm');
const productNameInput = document.getElementById('productName');
const productQtyInput = document.getElementById('productQty');
const searchInput = document.getElementById('searchInput');

// Hàm lưu dữ liệu vào localStorage
function saveProducts() {
  localStorage.setItem('products', JSON.stringify(products));
}

// Hàm render bảng sản phẩm, với tùy chọn tìm kiếm
function renderTable(search = '') {
  productTableBody.innerHTML = '';
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  filtered.forEach((product, index) => {
    const tr = document.createElement('tr');

    // Tên sản phẩm
    const tdName = document.createElement('td');
    tdName.textContent = product.name;
    tr.appendChild(tdName);

    // Số lượng
    const tdQty = document.createElement('td');
    tdQty.textContent = product.qty;
    tr.appendChild(tdQty);

    // Cập nhật số lượng
    const tdUpdate = document.createElement('td');

    const inputQty = document.createElement('input');
    inputQty.type = 'number';
    inputQty.min = 0;
    inputQty.value = product.qty;
    inputQty.className = 'update-qty';
    inputQty.setAttribute('aria-label', `Cập nhật số lượng sản phẩm ${product.name}`);

    const btnUpdate = document.createElement('button');
    btnUpdate.textContent = 'Cập nhật';
    btnUpdate.className = 'update-btn';
    btnUpdate.setAttribute('aria-label', `Cập nhật số lượng sản phẩm ${product.name}`);

    btnUpdate.addEventListener('click', () => {
      const newQty = parseInt(inputQty.value);
      if (isNaN(newQty) || newQty < 0) {
        alert('Số lượng phải là số nguyên >= 0');
        inputQty.value = product.qty;
        return;
      }
      products[index].qty = newQty;
      saveProducts();
      renderTable(searchInput.value);
    });

    tdUpdate.appendChild(inputQty);
    tdUpdate.appendChild(btnUpdate);
    tr.appendChild(tdUpdate);

    // Xóa sản phẩm
    const tdDelete = document.createElement('td');
    const btnDelete = document.createElement('button');
    btnDelete.textContent = 'Xóa';
    btnDelete.className = 'delete-btn';
    btnDelete.setAttribute('aria-label', `Xóa sản phẩm ${product.name}`);

    btnDelete.addEventListener('click', () => {
      if (confirm(`Bạn có chắc muốn xóa sản phẩm "${product.name}" không?`)) {
        products.splice(index, 1);
        saveProducts();
        renderTable(searchInput.value);
      }
    });

    tdDelete.appendChild(btnDelete);
    tr.appendChild(tdDelete);

    productTableBody.appendChild(tr);
  });

  // Nếu không tìm thấy sản phẩm
  if (filtered.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.setAttribute('colspan', '4');
    td.style.textAlign = 'center';
    td.style.fontStyle = 'italic';
    td.textContent = 'Không tìm thấy sản phẩm nào.';
    tr.appendChild(td);
    productTableBody.appendChild(tr);
  }
}

// Thêm sản phẩm mới
addProductForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = productNameInput.value.trim();
  const qty = parseInt(productQtyInput.value);

  if (name === '') {
    alert('Vui lòng nhập tên sản phẩm.');
    return;
  }
  if (isNaN(qty) || qty < 0) {
    alert('Số lượng phải là số nguyên >= 0.');
    return;
  }
  // Kiểm tra sản phẩm đã tồn tại chưa (theo tên, không phân biệt hoa thường)
  const existsIndex = products.findIndex(p => p.name.toLowerCase() === name.toLowerCase());
  if (existsIndex !== -1) {
    alert('Sản phẩm đã tồn tại. Bạn có thể cập nhật số lượng ở bảng bên dưới.');
    return;
  }
  products.push({ name, qty });
  saveProducts();
  renderTable(searchInput.value);

  productNameInput.value = '';
  productQtyInput.value = '';
  productNameInput.focus();
});

// Tìm kiếm sản phẩm khi gõ
searchInput.addEventListener('input', () => {
  renderTable(searchInput.value);
});

// Lần đầu load trang
renderTable();
