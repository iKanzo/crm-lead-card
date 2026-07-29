// Создание карточки одного лида
export function createLeadCard(lead) {

    const card = document.createElement("div");

    card.className = "lead-card";


    // Заголовок карточки
    const title = document.createElement("h3");

    title.textContent = lead.name;


    // Кнопка изменения этапа
    const changeStageButton = document.createElement("button");

    changeStageButton.textContent = "Изменить этап";

    // Сохраняем id лида в data-атрибуте
    changeStageButton.dataset.id = lead.id;


    card.append(
        title,

        createField("Телефон", lead.phone),

        createField("Источник", lead.source),

        createField(
            "Ответственный",
            lead.manager
        ),

        createField(
            "Этап",
            lead.stage
        ),

        createField(
            "Запрошено ТЗ",
            lead.requestedSpec ? "Да" : "Нет"
        ),

        changeStageButton
    );


    return card;
}


// Создание отдельного поля карточки
function createField(label, value) {

    const paragraph = document.createElement("p");


    const strong = document.createElement("strong");

    strong.textContent = `${label}: `;


    const text = document.createElement("span");

    text.textContent = value;


    paragraph.append(
        strong,
        text
    );


    return paragraph;
}