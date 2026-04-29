// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

class Product {
  constructor(name, price, available) {
    this.name = name;
    this.price = price;
    this.available = available;
  }

  setPrice(newPrice) {
    if (newPrice > 0) {
      this.price = newPrice;
    } else {
      console.log('The price must be a positive value.');
    }
  }

  setAvailability(newAvailability) {
    if (newAvailability === true) {
      this.available = true;
    } else {
      this.available = false;
      console.log('The product is out of stock.');
    }
  }
  // This is an example of setter↓ //
  set setName(newName) {
    this.name = newName;
  }
}

const product = new Product('Shoes', 100, true);

console.log(
  `Name: ${product.name}, Price: ${product.price}, Available: ${product.available}`
);

product.setPrice(80);

console.log(
  `Name: ${product.name}, Price: ${product.price}, Available: ${product.available}`
);

product.setPrice(-10);

product.setAvailability(false);

console.log(
  `Name: ${product.name}, Price: ${product.price}, Available: ${product.available}`
);

// This is an example of setter↓ //
product.setName = 'Asadi';

console.log(
  `Name: ${product.name}, Price: ${product.price}, Available: ${product.available}`
);
