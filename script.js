// Dữ liệu sản phẩm đầy đủ hơn
const products = [
  {name: 'Điện thoại', qty: 120},
  {name: 'Laptop', qty: 85},
  {name: 'Tai nghe', qty: 50},
  {name: 'Sạc dự phòng', qty: 3},
  {name: 'Chuột máy tính', qty: 0},
  {name: 'Bàn phím', qty: 15},
  {name: 'Màn hình', qty: 25},
  {name: 'USB', qty: 7},
  {name: 'Ổ cứng SSD', qty: 12},
  {name: 'Webcam', qty: 5}
];

// Tổng số loại sản phẩm
const totalProductsElem = document.getElementById('totalProducts');
const totalQuantityElem = document.getElementById('totalQuantity');

const totalProducts = products.length;
const totalQuantity = products.reduce((sum, p) => sum + p.qty, 0);

totalProductsElem.textContent = totalProducts;
totalQuantityElem.textContent = totalQuantity;

// Báo cáo bán hàng tháng - giả lập doanh thu chi tiết
const salesData = [250, 400, 320, 600, 450, 500];

const salesChart = document.getElementById('salesChart');

salesData.forEach(value => {
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.style.height = `${(value / 600) * 100}%`; // tỉ lệ max 600
  bar.setAttribute('title', `Doanh thu: ${value} triệu`);
  const span = document.createElement('span');
  span.textContent = value;
  bar.appendChild(span);
  salesChart.appendChild(bar);
});

// Cảnh báo hết hàng (qty ≤ 5)
const alertList = document.getElementById('alertList');
const lowStockThreshold = 5;
const lowStockProducts = products.filter(p => p.qty <= lowStockThreshold);

if (lowStockProducts.length === 0) {
  alertList.innerHTML = '<li>Không có sản phẩm nào hết hàng hoặc gần hết hàng.</li>';
} else {
  lowStockProducts.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.name} (còn ${p.qty} sản phẩm)`;
    alertList.appendChild(li);
  });
}
