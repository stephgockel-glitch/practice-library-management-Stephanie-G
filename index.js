class LibraryItem {
  constructor(title, id) {
    this.title = title;
    this.id = id;
    this.isAvailable = true;
  }

  checkOut() {
    if (this.isAvailable) {
      this.isAvailable = false;
      console.log(`${this.title} has been checked out.`);
    } else {
      console.log(`${this.title} is already checked out.`);
    }
  }

  returnItem() {
    this.isAvailable = true;
    console.log(`${this.title} has been returned.`);
  }
}
class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id);
    this.author = author;
    this.genre = genre;
  }
}
class DVD extends LibraryItem {
  constructor(title, id, director, duration) {
    super(title, id);
    this.director = director;
    this.duration = duration;
  }
}
class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher) {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }
}
const book1 = new Book("The Great Gatsby", 1, "F. Scott Fitzgerald", "Classic");
const dvd1 = new DVD("Inception", 2, "Christopher Nolan", 148);
const magazine1 = new Magazine("National Geographic", 3, 202, "NatGeo");
book1.checkOut();
book1.returnItem();

dvd1.checkOut();

console.log(magazine1.title);
console.log(magazine1.issueNumber);
console.log(magazine1.publisher);

