const tbody = document.getElementById("tableBody");

let filters = {
    number: "all",
    name: "all",
    type: "all",
    performance: "all",
    architecture: "all",
    year: "all",
    TDP: "all"
};

let sortLevels = [
    { field: "none", order: "asc" },
    { field: "none", order: "asc" },
    { field: "none", order: "asc" },
];

function renderTable(data) {
    tbody.innerHTML = "";
    data.forEach((graphic) => {
        const row = `<tr>
            <td>${graphic.number.trim()}</td>
            <td>${graphic.name.trim()}</td>
            <td>${graphic.type.trim()}</td>
            <td>${graphic.performance.trim()}</td>
            <td>${graphic.architecture.trim()}</td>
            <td>${graphic.year.trim()}</td>
            <td>${graphic.TDP.trim()}</td>
        </tr>`;

        tbody.innerHTML += row;
    });
}

function filterData(data) {
    return data.filter(graphic => {
        const numberMatch = filters.number === "all" || graphic.number.trim() === filters.number;
        const nameMatch = filters.name === "all" || graphic.name.trim() === filters.name;
        const typeMatch = filters.type === "all" || graphic.type.trim().toLowerCase().includes(filters.type.toLowerCase());
        const performanceMatch = filters.performance === "all" || graphic.performance.trim().toLowerCase().includes(filters.performance.toLowerCase());
        const architectureMatch = filters.architecture === "all" || graphic.architecture.trim().toLowerCase().includes(filters.architecture.toLowerCase());
        const yearMatch = filters.year === "all" || graphic.year.trim().toLowerCase().includes(filters.year.toLowerCase());
        const tdpMatch = filters.TDP === "all" || graphic.TDP.trim().toLowerCase().includes(filters.year.toLowerCase());
        return numberMatch && nameMatch && typeMatch && performanceMatch && architectureMatch && yearMatch && tdpMatch;
    });
}

function sortData(data) {
    return [...data].sort((a, b) => {
        for (let i = 0; i < 3; i++) {
            const { field, order } = sortLevels[i];

            if (field !== "none") {
                let valA = a[field] ? a[field].trim() : "";
                let valB = b[field] ? b[field].trim() : "";

                if (field === "performance") {
                    const performanceMap = {"Малая": 1, "Средняя": 2, "Большая": 3};
                    valA = performanceMap[valA] || 0;
                    valB = performanceMap[valB] || 0;
                } else if (field === "number" || field === "year" || field === "TDP") {
                    valA = Number(valA);
                    valB = Number(valB);
                }

                let cmp = 0;
                if (valA > valB) cmp = 1;
                else if (valA < valB) cmp = -1;

                if (cmp !== 0) {
                    return order === "asc" ? cmp : -cmp;
                }
            }
        }

        return 0;
    });
}

function updateTable() {
    let filtered = filterData(graphics);
    let sorted = sortData(filtered);
    renderTable(sorted);
}

function updateSortOptions() {
    const usedFields = sortLevels
        .filter(l => l.field !== "none")
        .map(l => l.field);

    for (let i = 0; i < 3; i++) {
        const select = document.getElementById(`sort${i + 1}Field`);
        if (!select) continue;

        const currentField = sortLevels[i].field;

        for (let opt of select.options) {
            if (opt.value !== "none" && opt.value !== currentField) {
                opt.disabled = usedFields.includes(opt.value);
            } else {
                opt.disabled = false;
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const filterType = document.getElementById("filterType");
    const filterPerformance = document.getElementById("filterPerformance");
    const filterArchitecture = document.getElementById("filterArchitecture");
    const filterYear = document.getElementById("filterYear");
    const filterTDP = document.getElementById("filterTDP");


    if (filterType) filterType.addEventListener("input", e => {
        filters.type = e.target.value.trim() || "all";
        updateTable();
    });

    if (filterPerformance) filterPerformance.addEventListener("input", e => {
        filters.performance = e.target.value.trim() || "all";
        updateTable();
    });

    if (filterArchitecture) filterArchitecture.addEventListener("input", e => {
        filters.architecture = e.target.value.trim() || "all";
        updateTable();
    });

    if (filterYear) filterYear.addEventListener("input", e => {
        filters.year = e.target.value || "all";
        updateTable();
    });

    if (filterTDP) filterTDP.addEventListener("input", e => {
        filters.TDP = e.target.value || "all";
        updateTable();
    });

    for (let i = 0; i < 3; i++) {
        const fieldSelect = document.getElementById(`sort${i + 1}Field`);
        const orderSelect = document.getElementById(`sort${i + 1}Order`);

        if (fieldSelect) fieldSelect.addEventListener("change", e => {
            sortLevels[i].field = e.target.value;
            updateSortOptions();
            updateTable();
        });

        if (orderSelect) orderSelect.addEventListener("change", e => {
            sortLevels[i].order = e.target.value;
            updateTable();
        });
    }

    updateSortOptions();
    updateTable();
});
