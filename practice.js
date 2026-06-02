class LibraryItem {
    constructor(title, id, isAvailable){
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }
    checkout(){
        if(this.isAvailable){
            this.isAvailable = false;
            return `Successfully checked out ${this.id}. ${this.title} is now unavailable.`;
        }
        else{
            console.log(`
                ${this.title} is currently not available to checkout.`)
        }


    }

    returnItem(){
        if(this.isAvailable === true){
            this.isAvailable = true;
            return `Successfully returned ${this.id}. ${this.title} is now available.`;
        }
        else{
            console.log(`${this.title} has been returned to the Library.`)
        }
    }


}

class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre){
        super(title, id, isAvailable);
        this.author = author;
        this.genre = genre;
    }
}

class DVD extends LibraryItem {
    constructor(title, id, isAvailable, director, duration){
        super(title, id, isAvailable);
        this.director = director;
        this.duration = duration;
    }
}

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher){
        super(title, id, isAvailable);
        this.issueNumber = issueNumber;
        this.publisher = publisher;
    }
}
const book1 = new Book("The Hidden Chapter", 2456, true, "Pratchett, Terry", "Mystery");
const magazine1 = new Magazine("GameInformer AUG 2024", 2489, true, "13", "GameInformer");
const dvd1 = new DVD("Hot Fuzz",248798,true,"Edgar Wright","2h 1m");


console.log(book1);
console.log(magazine1);
console.log(dvd1);



console.log(dvd1.checkout());
console.log(dvd1.isAvailable);

console.log(magazine1.returnItem());
console.log(magazine1.isAvailable);