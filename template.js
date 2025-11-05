//#region Templates

function getDishTemplate(dish){
  return `
    <section class="meal-content">
      <section class="meal-info">
        <h3 id="title${dish.id}">${dish.title}</h3>
        <p>${dish.description}</p>
        <p class="orange-price">${toDisplayEur(dish.price)}</p>
      </section>
      <section>
        <button id="count-plus-btn${dish.id}" class="btn-circle">
          <img class="left-sec-btn-img" src="./img/plus-circle.png" alt="">
        </button>
      </section>
    </section>`;
}

function getShopTemplate(_dish){
  return `
    <section class="order-section" id="cart-item-${_dish.id}">
      <h3>${_dish.title}</h3>
      <section class="shopping-card-order">
        <div class="right-order">
          <button class="btn-circle" id="count-minus-${_dish.id}">
            <img class="right-sec-btn-img" src="./img/minus-circle.png" alt="Minus-Button">
          </button>
          <p id="total-amount-${_dish.id}">${_dish.amount}</p>
          <button class="btn-circle" id="count-plus-${_dish.id}">
            <img class="right-sec-btn-img" src="./img/plus-circle.png" alt="Plus-Button">
          </button>
        </div>
        <div class="right-order">
          <p id="total-amount-position-${_dish.id}">
              ${_dish.price}
          </p>
          <button class="btn-circle" id="trash-btn-${_dish.id}">
            <img class="right-sec-btn-img" src="./img/trash.png" alt="Mülleimer">
          </button>
        </div>
      </section>
    </section>`;
}

function getTableTemplate(){
  return `
    <table>
      <tr>
        <th>Zwischensumme</th>
        <td id="total-dish-costs"></td>
      </tr>
      <tr>
        <th>Lieferkosten</th>
        <td id="delivery-costs"></td>
      </tr>
      <tr>
        <th>Gesamt</th>
        <td id="total-costs"></td>
      </tr>
    </table>
    <button id="order-btn" onclick="displayFlex()">Bestellen</button>
  `;
}

function getBasketBtn(){
  return `<button id="close-basket" onclick="basketNone()">Schließen</button>`
}

//#endregion