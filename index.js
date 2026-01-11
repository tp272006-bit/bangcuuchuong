const app = document.getElementById("app");
const table = document.createElement("table");
for (let row = 1 ; row <= 10; row++) {
    const tr = document.createElement("tr");
    for (let col = 1; col < row; col++) {
        const td = document.createElement("td");
        const result = col * row;
        td.textContent = `${col}*${row}=${result}`;
        tr.appendChild(td);
    }
    table.appendChild(tr);
}
app.appendChild(table);