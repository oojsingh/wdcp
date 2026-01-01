/*📊 UPDATE DASHBOARD CONTENT*/
function updateDashboard() {
    let totalSales = invoiceHistory.reduce((s, i) => s + Number(i.total), 0);
    let totalGST = invoiceHistory.reduce((s, i) => s + Number(i.cgst) + Number(i.sgst), 0);
    $("#dashInv").text(invoiceHistory.length);
    $("#dashSales").text(totalSales.toFixed(2));
    $("#dashGST").text(totalGST.toFixed(2));
    $("#dashAvg").text((totalSales / 12).toFixed(2));
    updateRecentInvoices();
}

/*⭐ Show last 5 invoices on Dashboard*/
function updateRecentInvoices() {
    let tbody = $("#recentInvoices");
    tbody.empty();
    let lastFive = invoiceHistory.slice(-5).reverse();
    if (!lastFive.length) {
        tbody.html(`<tr><td colspan="4" class="text-muted py-4">
            <span class="fs-1">📭</span><br>
            No invoices yet
        </td></tr>`);
        return;
    }
    lastFive.forEach(inv => {
        tbody.append(`
    <tr>
        <td>${inv.invoiceNo}</td>
        <td>${inv.date}</td>
        <td>${inv.customer}</td>
        <td>${inv.total}</td>
    </tr>`);
    });
}

// Load dashboard on page start
document.addEventListener("DOMContentLoaded", () => {
    updateDashboard();
});</content>
<parameter name="filePath">c:\Users\Ooj\OneDrive\Desktop\wd assignment\dashboard.js