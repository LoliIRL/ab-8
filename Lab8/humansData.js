// humansData.js - Модуль для генерации случайных данных о людях

// Массивы для генерации случайных данных
const FIRST_NAMES_MALE = ['Иван', 'Петр', 'Алексей', 'Дмитрий', 'Сергей', 'Андрей', 'Михаил', 'Николай', 'Владимир', 'Александр'];
const FIRST_NAMES_FEMALE = ['Анна', 'Мария', 'Елена', 'Ольга', 'Татьяна', 'Ирина', 'Светлана', 'Наталья', 'Екатерина', 'Юлия'];
const LAST_NAMES = ['Иванов', 'Петров', 'Сидоров', 'Кузнецов', 'Смирнов', 'Волков', 'Морозов', 'Новиков', 'Козлов', 'Соколов'];
const STREETS = ['Ленина', 'Пушкина', 'Гагарина', 'Советская', 'Молодежная', 'Центральная', 'Школьная', 'Садовая', 'Лесная', 'Новая'];
const CITIES = ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань', 'Нижний Новгород', 'Челябинск', 'Омск', 'Самара', 'Ростов-на-Дону'];
const PHONE_PREFIX = ['+7-901', '+7-902', '+7-903', '+7-904', '+7-905', '+7-906', '+7-909', '+7-911', '+7-912', '+7-913'];

// Функция случайного числа в диапазоне
function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Функция случайного элемента из массива
function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

// Функция генерации случайного телефона
function randomPhone() {
    const prefix = randomItem(PHONE_PREFIX);
    const number = random(1000000, 9999999);
    return `${prefix}-${number}`;
}

// Функция генерации случайного адреса
function randomAddress() {
    const city = randomItem(CITIES);
    const street = randomItem(STREETS);
    const house = random(1, 150);
    const apartment = random(1, 200);
    return `${city}, ул. ${street}, д. ${house}, кв. ${apartment}`;
}

// Функция генерации случайного возраста
function randomAge() {
    return random(1, 100);
}

// Функция генерации случайного пола и соответствующего имени
function randomGenderAndName() {
    const gender = Math.random() > 0.5 ? 'мужской' : 'женский';
    const name = gender === 'мужской' 
        ? randomItem(FIRST_NAMES_MALE) 
        : randomItem(FIRST_NAMES_FEMALE);
    return { gender, name };
}

// Класс Human
class Human {
    constructor(firstName, lastName, age, gender, address, phone) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.gender = gender;
        this.address = address;
        this.phone = phone;
    }
    
    get fullName() {
        return `${this.firstName} ${this.lastName}`;
    }
    
    getAgeCategory() {
        if(this.age < 18) return 'child';
        if(this.age >= 18 && this.age < 60) return 'adult';
        return 'senior';
    }
}

// Основная функция getData - возвращает массив случайного размера (от 3 до 15)
async function getData() {
    return new Promise((resolve) => {
        // Случайный размер массива от 3 до 15
        const size = random(3, 15);
        const result = [];
        
        // Используем forEach для заполнения массива
        // Но forEach не асинхронный, поэтому просто используем цикл
        for(let i = 0; i < size; i++) {
            const { gender, name: firstName } = randomGenderAndName();
            const lastName = randomItem(LAST_NAMES);
            const age = randomAge();
            const address = randomAddress();
            const phone = randomPhone();
            
            result.push(new Human(firstName, lastName, age, gender, address, phone));
        }
        
        // Имитируем асинхронность (задержка 100-300мс)
        setTimeout(() => {
            resolve(result);
        }, random(100, 300));
    });
}