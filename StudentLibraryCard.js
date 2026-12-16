import LibraryCard from "./LibraryCard.js";

export default class StudentLibraryCard extends LibraryCard {
    #university;

    constructor(number, readerName, active, university) {
        super(number, readerName, active);
        this.university = university;
    }

    get university() { return this.#university; }
    set university(value) { this.#university = value; }

    show() {
        super.show();
        console.log("Университет:", this.university);
    }

    static clone(card) {
        return new StudentLibraryCard(
            card.number, card.readerName, card.active, card.university
        );
    }

    delete() {
        this.university = undefined;
        super.delete();
    }
}
