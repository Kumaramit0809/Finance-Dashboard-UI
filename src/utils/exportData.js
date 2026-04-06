export const exportToJSON = (transactions) => {
  const blob = new Blob([JSON.stringify(transactions, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  downloadFile(url, "transactions.json");
};

export const exportToCSV = (transactions) => {
  const headers = ["id", "date", "amount", "category", "type", "note"];
  const rows = transactions.map((t) =>
    [t.id, t.date, t.amount, t.category, t.type, t.note]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  downloadFile(url, "transactions.csv");
};

const downloadFile = (url, fileName) => {
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", fileName);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};