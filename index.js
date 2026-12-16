import StudentLibraryCard from "./StudentLibraryCard.js";

const cards = [
    new StudentLibraryCard(101, "Анна Орлова", true, "БГУ"),
    new StudentLibraryCard(102, "Иван Ковалёв", false, "БГУИР")
];

for (const card of cards) {
    card.show();
}
