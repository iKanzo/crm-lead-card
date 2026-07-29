import {validateLead} from "./validation.js";

import {loadLeads, saveLeads} from "./storage.js";

import {createLeadCard} from "./leadCard.js";


// Получаем элементы страницы

const form = document.querySelector("#lead-form");

const nameInput = document.querySelector("#name");

const phoneInput = document.querySelector("#phone");

const sourceSelect = document.querySelector("#source");

const managerSelect = document.querySelector("#manager");

const stageSelect = document.querySelector("#stage");

const requestedSpecCheckbox =
    document.querySelector("#requested-spec");


const errorMessage =
    document.querySelector("#error-message");


const leadsList =
    document.querySelector("#leads-list");


// Загружаем сохранённые лиды
let leads = loadLeads();


// Обработчик отправки формы
form.addEventListener(
    "submit",
    handleSubmit
);


// Обработчик кнопок внутри списка
// Используем делегирование событий
leadsList.addEventListener(
    "click",
    handleStageChange
);


// Добавление нового лида
function handleSubmit(event) {

    event.preventDefault();


    const lead = {

        // Уникальный идентификатор лида
        id: Date.now(),

        name: nameInput.value.trim(),

        phone: phoneInput.value.trim(),

        source: sourceSelect.value,

        manager: managerSelect.value,

        stage: stageSelect.value,

        requestedSpec:
        requestedSpecCheckbox.checked
    };


    // Проверяем данные
    const error = validateLead(lead);


    if (error) {

        errorMessage.textContent = error;

        return;
    }


    errorMessage.textContent = "";


    // Добавляем лид в массив
    leads.push(lead);


    // Сохраняем изменения
    saveLeads(leads);


    // Перерисовываем список
    renderLeads();


    // Очищаем форму
    form.reset();
}


// Отрисовка всех лидов
function renderLeads() {

    leadsList.innerHTML = "";


    leads.forEach((lead) => {

        const card = createLeadCard(lead);

        leadsList.append(card);

    });
}


// Изменение этапа сделки
function changeLeadStage(id) {


    const stages = [

        "Новый лид",

        "Квалифицирован",

        "Назначена консультация",

        "Отказ"

    ];


    const lead = leads.find(
        (lead) => lead.id === id
    );


    if (!lead) {
        return;
    }


    const currentIndex =
        stages.indexOf(lead.stage);


    // Переходим к следующему этапу
    lead.stage =
        stages[currentIndex + 1]
        ??
        stages[0];


    saveLeads(leads);


    renderLeads();
}


// Обработка клика по кнопке
function handleStageChange(event) {


    // Проверяем, что нажали именно кнопку
    if (!event.target.matches("button")) {
        return;
    }


    const id =
        Number(event.target.dataset.id);


    changeLeadStage(id);
}


// Первичная загрузка страницы
renderLeads();