// Ключ, под которым храним данные в localStorage
const STORAGE_KEY = "leads";


// Получение лидов из localStorage
export function loadLeads() {
    const savedLeads = localStorage.getItem(STORAGE_KEY);

    // Если данных нет - возвращаем пустой массив
    if (!savedLeads) {
        return [];
    }

    // Превращаем JSON обратно в массив объектов
    return JSON.parse(savedLeads);
}


// Сохранение лидов в localStorage
export function saveLeads(leads) {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(leads)
    );
}