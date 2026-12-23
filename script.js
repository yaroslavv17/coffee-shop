// 1. Find the things on the page we need
const cards = document.querySelectorAll(".coffee");
const totalText = document.querySelector(".summary h2");
const orderButton = document.querySelector(".order-btn");
const message = document.querySelector("#message");

// 2. Count the total price
function updateTotal() {
  let total = 0;
  cards.forEach(function (card) {
    const price = parseFloat(card.querySelector(".price").textContent);
    const count = parseInt(card.querySelector("span").textContent);
    total = total + price * count;
  });
  totalText.textContent = "Total: " + total.toFixed(2) + " €";
  return total;
}

// 3. Make the + and - buttons work
cards.forEach(function (card) {
  const buttons = card.querySelectorAll("button");
  const minus = buttons[0];
  const plus = buttons[1];
  const countText = card.querySelector("span");

  plus.addEventListener("click", function () {
    countText.textContent = parseInt(countText.textContent) + 1;
    updateTotal();
  });

  minus.addEventListener("click", function () {
    const count = parseInt(countText.textContent);
    if (count > 0) {
      countText.textContent = count - 1;
      updateTotal();
    }
  });
});

// 4. Order button
orderButton.addEventListener("click", function () {
  const total = updateTotal();
  if (total === 0) {
    message.textContent = "Please choose at least one coffee.";
  } else {
    message.textContent = "Thank you! Your order of " + total.toFixed(2) + " € is accepted.";
  }
});