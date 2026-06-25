const correspond = {
  "Название": "structure",
  "Тип": "category",
  "Страна": "country",
  "Город": "city",
  "Год": ["yearFrom", "yearTo"],
  "Высота": ["heightFrom", "heightTo"]
};

const dataFilter = (dataForm) => {
  let dictFilter = {};

  for (const item of dataForm.elements) {
    let valInput = item.value;

    if (item.type === "text") {
      valInput = valInput.toLowerCase();
    }

    if (item.type === "number") {
      if (valInput !== "") {
        valInput = Number(valInput);
      } else if (item.id.includes("From")) {
        valInput = -Infinity;
      } else if (item.id.includes("To")) {
        valInput = +Infinity;
      }
    }

    dictFilter[item.id] = valInput;
  }

  return dictFilter;
};

const filterTable = (data, idTable, dataForm) => {
  const datafilter = dataFilter(dataForm);

  let tableFilter = data.filter(item => {
    let result = true;

    Object.entries(item).map(([key, val]) => {
      if (typeof val === 'string') {
        result &&= val.toLowerCase().includes(datafilter[correspond[key]]);
      }

      if (typeof val === 'number') {
        const [fromId, toId] = correspond[key];
        result &&= (val >= datafilter[fromId] && val <= datafilter[toId]);
      }
    });

    return result;
  });

  clearTable(idTable);
  createTable(tableFilter, idTable);
};

const clearFilter = (idTable, data, dataForm) => {
  dataForm.reset();

  const sortForm = document.getElementById('sort');
  if (sortForm) {
    setSortSelects(data[0], sortForm);
  }

  clearTable(idTable);
  createTable(data, idTable);
};
