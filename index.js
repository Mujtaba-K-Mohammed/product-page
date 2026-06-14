// تغيير الصورة الرئيسية عند الضغط على الصور الصغيرة
const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    // تغيير مصدر الصورة الرئيسية
    mainImage.src = thumb.src;

    // إزالة الكلاس من كل الصور الصغيرة
    thumbs.forEach((t) => t.classList.remove("active-thumb"));

    // إضافة الكلاس للصورة المضغوط عليها
    thumb.classList.add("active-thumb");
  });
});

// اختيار اللون (تغيير اللون النشط)
const colorCircles = document.querySelectorAll(".color-circle");

colorCircles.forEach((circle) => {
  circle.addEventListener("click", () => {
    // إزالة الكلاس من كل الألوان
    colorCircles.forEach((c) => c.classList.remove("active-color"));

    // إضافة الكلاس للون المضغوط عليه
    circle.classList.add("active-color");
  });
});

// التحكم في الكمية وحساب السعر النهائي
const minusBtn = document.getElementById("minusBtn");
const plusBtn = document.getElementById("plusBtn");
const qtySpan = document.getElementById("qty");
const totalSpan = document.getElementById("total");

// نفترض سعر المنتج ثابت 50 دولار
const unitPrice = 50;

function updateTotal() {
  const qty = parseInt(qtySpan.textContent);
  const total = qty * unitPrice;
  totalSpan.textContent = total;
}

minusBtn.addEventListener("click", () => {
  let qty = parseInt(qtySpan.textContent);
  if (qty > 1) {
    qty--;
    qtySpan.textContent = qty;
    updateTotal();
  }
});

plusBtn.addEventListener("click", () => {
  let qty = parseInt(qtySpan.textContent);
  qty++;
  qtySpan.textContent = qty;
  updateTotal();
});

// Tabs (التبويبات)
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetId = tab.getAttribute("data-tab");

    // إزالة الكلاس من كل التبويبات
    tabs.forEach((t) => t.classList.remove("active-tab"));
    // إضافة الكلاس للتبويب المضغوط عليه
    tab.classList.add("active-tab");

    // إخفاء كل المحتويات
    contents.forEach((content) => content.classList.remove("active-content"));

    // إظهار المحتوى المناسب
    const targetContent = document.getElementById(targetId);
    targetContent.classList.add("active-content");
  });
});

// زر Add to Cart (رسالة بسيطة)
const addCartBtn = document.querySelector(".add-cart");

addCartBtn.addEventListener("click", () => {
  const qty = qtySpan.textContent;
  alert(`Added ${qty} item(s) to cart (demo only).`);
});
