
const summary = $input.all().map(item => item.json);
const changes = $('Filter').all().map(item => item.json);

// Escape text before inserting it into HTML
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

const totalChanges = changes.length;
const categoryCount = summary.length;

const categoryRows = summary.map(item => `
  <tr>
    <td>${escapeHtml(item.Section)}</td>
    <td>${Number(item.count_ChangeId) || 0}</td>
  </tr>
`).join('');

const detailRows = [...changes]
  .sort((a, b) => String(b.Date).localeCompare(String(a.Date)))
  .map(item => `
    <tr>
      <td>${escapeHtml(item.Date)}</td>
      <td>${escapeHtml(item.Developer)}</td>
      <td>${escapeHtml(item.Section)}</td>
      <td>${escapeHtml(item.Action)}</td>
      <td>${escapeHtml(item.Description)}</td>
    </tr>
  `).join('');

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Salesforce Developer Activity Report</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f5f7fb;
      color: #243247;
      padding: 30px;
    }
    .container {
      max-width: 1100px;
      margin: auto;
      background: white;
      padding: 30px;
      border-radius: 12px;
    }
    h1 { color: #123b75; }
    h2 { margin-top: 35px; }
    .stats {
      display: flex;
      gap: 20px;
      margin: 25px 0;
    }
    .stat {
      background: #eef4ff;
      padding: 20px;
      border-radius: 8px;
      flex: 1;
    }
    .stat strong {
      display: block;
      font-size: 30px;
      margin-top: 10px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }
    th, td {
      border-bottom: 1px solid #ddd;
      text-align: left;
      padding: 12px;
      font-size: 13px;
      overflow-wrap: anywhere;
    }
    th { background: #eaf1fb; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Salesforce Developer Activity Report</h1>
    <p>Setup Audit Trail - Last 5 Days</p>

    <div class="stats">
      <div class="stat">
        Total Changes
        <strong>${totalChanges}</strong>
      </div>
      <div class="stat">
        Setup Categories
        <strong>${categoryCount}</strong>
      </div>
    </div>

    <h2>Changes by Section</h2>
    <table>
      <tr><th>Section</th><th>Changes</th></tr>
      ${categoryRows}
    </table>

    <h2>Detailed Activity</h2>
    <table>
      <tr>
        <th>Date</th>
        <th>Developer</th>
        <th>Section</th>
        <th>Action</th>
        <th>Description</th>
      </tr>
      ${detailRows}
    </table>
  </div>
</body>
</html>
`;

return [{
  json: {
    reportName: 'Salesforce Developer Activity Report',
    totalChanges,
    categoryCount,
    html
  }
}];
