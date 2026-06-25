const createSortArr = (data) => {
  let sortArr = [];
  const sortSelects = data.getElementsByTagName('select');

  for (const item of sortSelects) {
    const keySort = item.value;

    if (keySort == 0) break;

    const desc = document.getElementById(item.id + 'Desc').checked;

    sortArr.push({
      column: keySort - 1,
      direction: desc
    });
  }

  return sortArr;
};

let tableBeforeSort = null;

const sortTable = (idTable, formData) => {
  const sortArr = createSortArr(formData);
  let table = document.getElementById(idTable);

  if (sortArr.length === 0) {
    if (tableBeforeSort) {
      clearTable(idTable);
      tableBeforeSort.forEach(row => table.append(row));
      tableBeforeSort = null;
    }
    return false;
  }

  if (!tableBeforeSort) {
    tableBeforeSort = Array.from(table.childNodes).map(n => n.cloneNode(true));
  }

  let rowData = Array.from(table.rows);
  const headerRow = rowData.shift();

  const numericColumns = [4, 5];

  rowData.sort((first, second) => {
    for (let { column, direction } of sortArr) {
      const firstVal = first.cells[column].innerHTML;
      const secondVal = second.cells[column].innerHTML;

      let comparison;
      if (numericColumns.includes(column)) {
        comparison = parseFloat(firstVal) - parseFloat(secondVal);
      } else {
        comparison = firstVal.localeCompare(secondVal, 'ru');
      }

      if (comparison !== 0) {
        return direction ? -comparison : comparison;
      }
    }
    return 0;
  });

  table.innerHTML = '';
  table.append(headerRow);
  const tbody = document.createElement('tbody');
  rowData.forEach(item => tbody.append(item));
  table.append(tbody);
};

const resetSort = (idTable, data, sortForm) => {
  setSortSelects(data[0], sortForm);

  if (tableBeforeSort) {
    const table = document.getElementById(idTable);
    clearTable(idTable);
    tableBeforeSort.forEach(row => table.append(row));
    tableBeforeSort = null;
  }
};
