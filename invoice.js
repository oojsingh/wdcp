/*🔹 DEFAULT ITEM ROW FOR INVOICE TABLE*/
const defaultRow = () => `
<tr class="item-row">
    <td>
        <select class="form-select name">
            <option value="">-- Select Product --</option>
            ${products.map(p => `<option>${p.name}</option>`).join("")}
            <option value="custom">📝 Custom Item</option>
        </select>
        <input class="form-control customInput d-none" placeholder="Enter Custom Item">
    </td>
    <td><input class="form-control hsn"></td>
    <td>
        <select class="form-select gst">
            <option>0</option>
            <option>5</option>
            <option>12</option>
            <option selected>18</option>
            <option>28</option>
        </select>
    </td>
    <td><input type="number" class="form-control qty" value="1"></td>
    <td><input type="number" class="form-control rate" value="0"></td>
    <td class="amount">₹0.00</td>
    <td class="cgst">₹0.00</td>
    <td class="sgst">₹0.00</td>
    <td class="total fw-bold">₹0.00</td>
    <td class="remove text-danger fw-bold">✕</td>
</tr>`;

/*🔹 ADD INITIAL ITEM ROW*/
function initRow() {
    $("#items").append(defaultRow());
}

/*🔹 ITEM CHANGE → AUTO CALCULATE TOTALS*/
$(document).on("input change", ".qty,.rate,.gst", updateTotals);
$(document).on("click", ".remove", function () {
    $(this).closest(".item-row").remove();
    updateTotals();
});

/*🔹 PRODUCT SELECT → AUTO RATE FILL + CUSTOM*/
$(document).on("change", ".name", function () {
    const row = $(this).closest("tr");
    const value = $(this).val();
    const customInput = row.find(".customInput");
    if (value === "custom") {
        customInput.removeClass("d-none");
        customInput.val("").focus();
        row.find(".rate").val("");
    } else {
        customInput.addClass("d-none");
        const prod = products.find(p => p.name === value);
        if (prod) {
            row.find(".rate").val(prod.rate);
        }
    }
    updateTotals();
});

/*💰 CALCULATE SUMMARY TOTALS*/
function updateTotals() {
    let a = 0, c = 0, s = 0, t = 0;
    $(".item-row").each(function () {
        let q = Number($(this).find(".qty").val());
        let r = Number($(this).find(".rate").val());
        let gst = Number($(this).find(".gst").val());
        let amt = q * r;
        let gstAmt = amt * gst / 100;
        let cg = gstAmt / 2;
        let sg = gstAmt / 2;
        let tot = amt + gstAmt;
        $(this).find(".amount").text("₹" + amt.toFixed(2));
        $(this).find(".cgst").text("₹" + cg.toFixed(2));
        $(this).find(".sgst").text("₹" + sg.toFixed(2));
        $(this).find(".total").text("₹" + tot.toFixed(2));
        a += amt; c += cg; s += sg; t += tot;
    });
    $("#amt").text(a.toFixed(2));
    $("#cgst").text(c.toFixed(2));
    $("#sgst").text(s.toFixed(2));
    $("#grand").text(t.toFixed(2));
}

/*💾 SAVE INVOICE → LOCAL STORAGE*/
$("#saveInvoice").click(() => {
    if (!$("#invoiceNo").val() || !$("#buyerName").val()) {
        return alert("Invoice No & Customer are required!");
    }
    let itemsArr = [];
    $(".item-row").each(function () {
        const prodName = $(this).find(".name").val() === "custom" ?
            $(this).find(".customInput").val() :
            $(this).find(".name").val();
        itemsArr.push({
            name: prodName,
            hsn: $(this).find(".hsn").val(),
            gst: $(this).find(".gst").val(),
            qty: $(this).find(".qty").val(),
            rate: $(this).find(".rate").val()
        });
    });
    invoiceHistory.push({
        invoiceNo: $("#invoiceNo").val(),
        date: $("#invoiceDate").val(),
        customer: $("#buyerName").val(),
        amount: $("#amt").text(),
        cgst: $("#cgst").text(),
        sgst: $("#sgst").text(),
        total: $("#grand").text(),
        items: itemsArr
    });
    localStorage.setItem("invoices", JSON.stringify(invoiceHistory));
    clearInvoiceFields();
    alert("Invoice Saved!");
});

/*🧹 CLEAR CURRENT INVOICE FORM*/
function clearInvoiceFields() {
    $("#invoiceNo,#invoiceDate,#buyerGST,#buyerAddr,#buyerContact,#sellerName,#sellerGST,#sellerAddr,#sellerContact").val("");
    $("#items").html("");
    initRow();
    updateTotals();
}

/* PDF and CSV export functions */
function previewInvoice() {
    // Preview functionality
    alert("Preview functionality would open a modal with invoice preview");
}

function downloadPDF() {
    // PDF download functionality using jsPDF
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.text("GST Invoice", 20, 20);
    // Add more PDF content here
    doc.save("invoice.pdf");
}

function exportFullHistory() {
    // Export all invoices as CSV
    let csv = "Invoice No,Date,Customer,Amount,CGST,SGST,Total\n";
    invoiceHistory.forEach(inv => {
        csv += `${inv.invoiceNo},${inv.date},${inv.customer},${inv.amount},${inv.cgst},${inv.sgst},${inv.total}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "invoice_history.csv";
    a.click();
}

function exportCSV() {
    // Export current invoice as CSV
    let csv = "Item,HSN,GST%,Qty,Rate,Amount,CGST,SGST,Total\n";
    $(".item-row").each(function () {
        const name = $(this).find(".name").val() === "custom" ? $(this).find(".customInput").val() : $(this).find(".name").val();
        csv += `${name},${$(this).find(".hsn").val()},${$(this).find(".gst").val()},${$(this).find(".qty").val()},${$(this).find(".rate").val()},${$(this).find(".amount").text().replace('₹', '')},${$(this).find(".cgst").text().replace('₹', '')},${$(this).find(".sgst").text().replace('₹', '')},${$(this).find(".total").text().replace('₹', '')}\n`;
    });
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "current_invoice.csv";
    a.click();
}

// Load invoice page
document.addEventListener("DOMContentLoaded", () => {
    initRow();
    // Check for edit
    let editIndex = localStorage.getItem("editIndex");
    if (editIndex !== null) {
        editIndex = parseInt(editIndex);
        let inv = invoiceHistory[editIndex];
        $("#invoiceNo").val(inv.invoiceNo);
        $("#invoiceDate").val(inv.date);
        $("#buyerName").val(inv.customer);
        $("#items").html("");
        inv.items.forEach(it => {
            initRow();
            let r = $("#items .item-row:last");
            if (products.some(p => p.name === it.name)) {
                r.find(".name").val(it.name).change();
            } else {
                r.find(".name").val("custom").change();
                r.find(".customInput").val(it.name);
            }
            r.find(".hsn").val(it.hsn);
            r.find(".gst").val(it.gst);
            r.find(".qty").val(it.qty);
            r.find(".rate").val(it.rate);
        });
        updateTotals();
        localStorage.removeItem("editIndex");
    }
    // Add item button
    $("#addLine").click(() => {
        initRow();
        updateTotals();
    });
    // Buyer name change
    $("#buyerName").on("change", function () {
        let val = $(this).val();
        if (val === "manual" || val === "") {
            $("#buyerGST,#buyerAddr,#buyerContact").val("");
            return;
        }
        let c = customers[val];
        $("#buyerGST").val(c.gst);
        $("#buyerAddr").val(c.addr);
        $("#buyerContact").val(c.contact);
    });
});</content>
<parameter name="filePath">c:\Users\Ooj\OneDrive\Desktop\wd assignment\invoice.js