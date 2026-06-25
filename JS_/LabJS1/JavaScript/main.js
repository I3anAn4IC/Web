const createOption = (str, val) => {
  const item = document.createElement('option');
  item.text = str;
  item.value = val;
  return item;
};

const setSortSelect = (arr, sortSelect) => {
  sortSelect.innerHTML = '';
  sortSelect.append(createOption('Нет', 0));
  arr.forEach((item, index) => {
    sortSelect.append(createOption(item, index + 1));
  });
};

const setSortSelects = (data, dataForm) => {
  const head = Object.keys(data);
  let first = true;
  for (const item of dataForm.elements) {
    if (item.tagName === 'SELECT') {
      setSortSelect(head, item);
      item.disabled = !first;
      first = false;
    }
  }
};

const changeNextSelect = (curSelect, nextSelectId) => {
  const nextSelect = document.getElementById(nextSelectId);
  nextSelect.disabled = false;
  nextSelect.innerHTML = curSelect.innerHTML;
  if (curSelect.value != 0) {
    nextSelect.remove(curSelect.value);
  } else {
    nextSelect.disabled = true;
  }
};

const TABLE_ID   = 'list';
const filterForm = document.getElementById('filter');
const sortForm   = document.getElementById('sort');

createTable(buildings, TABLE_ID);

setSortSelects(buildings[0], sortForm);

document.getElementById('fieldsFirst').addEventListener('change', function () {
  changeNextSelect(this, 'fieldsSecond');
});

document.querySelector('#filter input[value="Найти"]').addEventListener('click', function () {
  tableBeforeSort = null;
  setSortSelects(buildings[0], sortForm);
  filterTable(buildings, TABLE_ID, filterForm);
});

document.querySelector('#filter input[value="Очистить фильтры"]').addEventListener('click', function () {
  tableBeforeSort = null;
  clearFilter(TABLE_ID, buildings, filterForm);
});

document.querySelector('#sort input[value="Сортировать"]').addEventListener('click', function () {
  sortTable(TABLE_ID, sortForm);
});

document.querySelector('#sort input[value="Сбросить сортировку"]').addEventListener('click', function () {
  resetSort(TABLE_ID, buildings, sortForm);
});
