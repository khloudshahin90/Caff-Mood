function startOrder() {
  let products = [
    "COFFEE",
    "LATTE",
    "MATCHA",
    "ICE COFFEE",
    "ICE LATTE",
    "ICE MATCHA",
  ];
  let prices = [3.0, 3.5, 4.0, 3.5, 4.5, 4.0];

  let chosenProduct = prompt(
    "Choose a product: Coffee, Latte, Matcha, Ice Coffee, Ice Latte, Ice Matcha",
  );
  chosenProduct = chosenProduct.toUpperCase();

  let quantity = Number(prompt("Enter a quantity:"));

  let price;
  for (let i = 0; i < products.length; i++) {
    if (chosenProduct === products[i]) {
      price = prices[i];
      break;
    }
  }

  if (price === undefined) {
    alert("Sorry, the product you chose is not available.");
    return;
  }

  let totalPrice = quantity * price;
  alert(
    `You chose ${chosenProduct.toLowerCase()}\nQuantity: ${quantity}\nTotal Price: $${totalPrice.toFixed(2)}`,
  );

  let today = new Date();
  let orderDate =
    today.getDate() +
    " / " +
    (today.getMonth() + 1) +
    " / " +
    today.getFullYear();

  let confirmOrder = confirm("Do you want to confirm your order?");

  if (!confirmOrder) {
    alert("Order Cancelled");
  } else {
    alert(
      "Product: " +
        chosenProduct.toLowerCase()  +
        "\nQuantity: " +
        quantity +
        "\nTotal Price: $" +
        totalPrice +
        "\nOrder Date: " +
        orderDate +
        "\nStatus: Confirmed",
    );
  }
}
