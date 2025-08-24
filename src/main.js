// Імпорт SCSS стилів
import "./styles.scss";

// Імпорт зображення
import foto from "./foto.jpg";

// Додавання картинки у DOM
const img = document.createElement("img");
img.src = foto;
img.alt = "Приклад фото";
document.getElementById("app").appendChild(img);

// Вивід у консоль
console.log("Webpack project is running!");
