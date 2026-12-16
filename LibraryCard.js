export default class LibraryCard {
    #number;
    #readerName;
    #active;

    constructor(number, readerName, active) {
        this.number = number;
        this.readerName = readerName;
        this.active = active;
    }

    get number() { return this.#number; }
    set number(value) { this.#number = value; }

    get readerName() { return this.#readerName; }
    set readerName(value) { this.#readerName = value; }

    get active() { return this.#active; }
    set active(value) { this.#active = value; }

    #deactivate() {
        this.active = false;
    }

    show() {
        console.log("Номер билета:", this.number);
        console.log("Читатель:", this.readerName);
        console.log("Активен:", this.active);
    }

    copy() {
        return this;
    }

    static clone(card) {
        return new LibraryCard(card.number, card.readerName, card.active);
    }

    delete() {
        this.#deactivate();
        this.number = undefined;
        this.readerName = undefined;
        // Прежние ссылки на билет больше не дают доступа к его методам.
        Object.setPrototypeOf(this, null);
        Object.freeze(this);
    }
}
