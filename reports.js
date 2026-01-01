/*📑 UPDATE REPORTS TABLE*/
function updateInvoiceHistory() {
    let tbody = $("#invoiceHistory");
    tbody.empty();
    if (!invoiceHistory.length) {
        tbody.html(`<tr><td colspan="8" class="text-muted">No Data</td></tr>`);
        return;
    }
    invoiceHistory.forEach((inv, i) => {
        tbody.append(`
    <tr>
        <td>${inv.invoiceNo}</td>
        <td>${inv.date}</td>
        <td>${inv.customer}</td>
        <td>${inv.amount}</td>
        <td>${inv.cgst}</td>
        <td>${inv.sgst}</td>
        <td>${inv.total}</td>
        <td>
            <button class="btn btn-info btn-sm" onclick="editInvoice(${i})">✎</button>
            <button class="btn btn-danger btn-sm" onclick="deleteInvoice(${i})">🗑</button>
        </td>
    </tr>`);
    });
}

/*✏ EDIT INVOICE → LOAD BACK TO FORM*/
function editInvoice(i) {
    localStorage.setItem("editIndex", i);
    window.location.href = "invoice.html";
}

/*🗑 DELETE INVOICE*/
function deleteInvoice(i) {
    if (!confirm("Delete this invoice?")) return;
    invoiceHistory.splice(i, 1);
    localStorage.setItem("invoices", JSON.stringify(invoiceHistory));
    updateInvoiceHistory();
}

/*📊 CHARTS USING Chart.js*/
let pieChart, barChart, lineChart;
function drawCharts() {
    if (!invoiceHistory.length) return;
    let totalSales = invoiceHistory.reduce((s, x) => s + Number(x.total), 0);
    let totalGST = invoiceHistory.reduce((s, x) => s + Number(x.cgst) + Number(x.sgst), 0);
    let months = Array(12).fill(0);
    invoiceHistory.forEach(x => {
        let m = new Date(x.date).getMonth();
        if (!isNaN(m)) months[m] += Number(x.total);
    });
    // Destroy old charts to avoid overlay
    if (pieChart) pieChart.destroy();
    if (barChart) barChart.destroy();
    if (lineChart) lineChart.destroy();
    pieChart = new Chart(document.getElementById("pieChart"), {
        type: "pie",
        data: {
            labels: ["Sales", "GST"],
            datasets: [{
                data: [totalSales, totalGST]
            }]
        }
    });
    barChart = new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
            datasets: [{
                label: "Sales (₹)",
                data: months
            }]
        }
    });
    lineChart = new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
            labels: months.map((_, i) => "M" + (i + 1)),
            datasets: [{
                label: "GST Trend",
                data: months.map(x => x * 0.18)
            }]
        }
    });
}

// Load reports on page start
document.addEventListener("DOMContentLoaded", () => {
    updateInvoiceHistory();
    drawCharts();
});</content>
<parameter name="filePath">c:\Users\Ooj\OneDrive\Desktop\wd assignment\reports.js