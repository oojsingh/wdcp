/*🔹 GLOBAL VARIABLES + LOCALSTORAGE INITIALIZATION*/
let invoiceHistory = JSON.parse(localStorage.getItem("invoices") || "[]");
let products = JSON.parse(localStorage.getItem("products") || "[]");
let customers = JSON.parse(localStorage.getItem("customers") || "[]");

/*🔹 LOAD MASTERS (CUSTOMERS & PRODUCTS)*/
function loadMasters() {
    // Customer List UI
    $("#custList").html(customers.map((c, i) => `
    <li class="list-group-item">
        <strong>${c.name}</strong><br>
        GST: ${c.gst || "-"}<br>
        Addr: ${c.addr || "-"}<br>
        Contact: ${c.contact || "-"}
        <button class="btn btn-danger btn-sm float-end" onclick="deleteCustomer(${i})">✕</button>
    </li>
    `).join(""));
    // Product List UI
    $("#prodList").html(products.map((p, i) => `
    <li class="list-group-item d-flex justify-content-between">
        ${p.name} — ₹${p.rate}
        <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">✕</button>
    </li>
    `).join(""));
    // Dropdown update
    $("#buyerName").html(
    `<option value="">-- Select Customer --</option>` +
    customers.map((c, i) => `<option value="${i}">${c.name}</option>`).join("") +
    `<option value="manual">Other (Manual)</option>`
    );
}

/*🧨 RESET ALL SYSTEM DATA*/
function clearAllData() {
    if (!confirm("This will delete all data! Continue?")) return;
    localStorage.clear();
    location.reload();
}

/* 🔹 Default Business (Seller) Details */
function setDefaultSeller() {
    $("#sellerName").val("XYZ Enterprises");
    $("#sellerGST").val("27ABCDE1234F1Z5");
    $("#sellerAddr").val("Pune");
    $("#sellerContact").val("xyz.business@gmail.com");
}

// Load data on page start
document.addEventListener("DOMContentLoaded", () => {
    loadMasters();
    setDefaultSeller();
});</content>
<parameter name="filePath">c:\Users\Ooj\OneDrive\Desktop\wd assignment\common.js