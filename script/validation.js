export function validateLead(lead) {

    const nameError = validateName(lead.name);

    if (nameError) {
        return nameError;
    }


    const phoneError = validatePhone(lead.phone);

    if (phoneError) {
        return phoneError;
    }


    const stageError = validateStage(lead.stage);

    if (stageError) {
        return stageError;
    }


    return "";
}


// Проверка имени
function validateName(name) {

    const nameRegex = /^[а-яА-ЯёЁ\s]+$/;


    if (!name) {
        return "Введите имя клиента.";
    }


    if (!nameRegex.test(name)) {
        return "Имя должно содержать только буквы.";
    }


    return "";
}


// Проверка телефона
function validatePhone(phone) {

    const phoneRegex = /^\+7\d{10}$/;


    if (!phone) {
        return "Введите номер телефона.";
    }


    if (!phoneRegex.test(phone)) {
        return "Телефон должен быть в формате +7XXXXXXXXXX.";
    }


    return "";
}


// Проверка этапа
function validateStage(stage) {

    const stages = [
        "Новый лид",
        "Квалифицирован",
        "Назначена консультация",
        "Отказ"
    ];


    if (!stages.includes(stage)) {
        return "Некорректный этап сделки.";
    }


    return "";
}