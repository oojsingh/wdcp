/*🧩 MASTER — PRODUCTS*/
function addProduct() {
    let name = $("#newProd").val();
    let rate = $("#newRate").val();
    if (!name || !rate) return alert("Fill product details!");
    products.push({ name, rate });
    localStorage.setItem("products", JSON.stringify(products));
    loadMasters();
    $("#newProd,#newRate").val("");
}

function deleteProduct(i) {
    products.splice(i, 1);
    localStorage.setItem("products", JSON.stringify(products));
    loadMasters();
}

/*🧩 MASTER — CUSTOMERS*/
function addCustomer() {
    let cust = {
        name: $("#custName").val(),
        gst: $("#custGST").val(),
        addr: $("#custAddr").val(),
        contact: $("#custContact").val()
    };
    if (!cust.name) return alert("Customer name required!");
    customers.push(cust);
    localStorage.setItem("customers", JSON.stringify(customers));
    $("#custName,#custGST,#custAddr,#custContact").val("");
    loadMasters();
}

function deleteCustomer(i) {
    customers.splice(i, 1);
    localStorage.setItem("customers", JSON.stringify(customers));
    loadMasters();
}</content>
<parameter name="filePath">c:\Users\Ooj\OneDrive\Desktop\wd assignment\masters.js