let items = [
  "Сделать проектную работу",
  "Полить цветы",
  "Пройти туториал по Реакту",
  "Сделать фронт для своего проекта",
  "Прогуляться по улице в солнечный день",
  "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");
const template = document.querySelector("#to-do__item-template");
const itemTemplate = template.content.querySelector(".to-do__item");
const storageKey = "tasks";

function loadTasks() {
  const savedTasks = localStorage.getItem(storageKey);
  return savedTasks === null ? items : JSON.parse(savedTasks);
}

function getTasksFromDOM() {
  const itemsNamesElements = listElement.querySelectorAll(".to-do__item-text");
  const tasks = [];

  itemsNamesElements.forEach((element) => {
    tasks.push(element.textContent);
  });

  return tasks;
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function syncTasks() {
  items = getTasksFromDOM();
  saveTasks(items);
}

function addTask(itemName) {
  const newItem = createItem(itemName);
  listElement.prepend(newItem);
  syncTasks();
}

function createItem(item) {
  const clone = itemTemplate.cloneNode(true);
  const textElement = clone.querySelector(".to-do__item-text");
  const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
  const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
  const editButton = clone.querySelector(".to-do__item-button_type_edit");

  let currentText = item;
  textElement.textContent = currentText;

  deleteButton.addEventListener("click", () => {
    clone.remove();
    syncTasks();
  });

  duplicateButton.addEventListener("click", () => {
    addTask(textElement.textContent);
  });

  editButton.addEventListener("click", () => {
    textElement.contentEditable = "true";
    textElement.focus();
  });

  textElement.addEventListener("blur", () => {
    textElement.contentEditable = "false";
    currentText = textElement.textContent.trim() || currentText;
    textElement.textContent = currentText;
    syncTasks();
  });

  return clone;
}

formElement.addEventListener("submit", (event) => {
  event.preventDefault();
  const itemName = inputElement.value.trim();

  if (itemName) {
    addTask(itemName);
    inputElement.value = "";
  }
});

items = loadTasks();
items.forEach((item) => {
  listElement.append(createItem(item));
});
