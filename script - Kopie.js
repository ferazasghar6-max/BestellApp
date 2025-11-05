
//#region Class
class Dish {
    //Properties (Eigenschaften) der Klasse Dish
    id;
    title;
    description;
    price;
    amount;

    //Konstruktor - Mindestanforderung um die Klasse Dish erstellen zu können
    constructor(_id, _title, _description, _price, _amount,){
        this.id = _id;
        this.title = _title;
        this.description = _description;
        this.price = _price;
        this.amount = _amount;
    }

    countPlusShop(){
        // for-Schleife für jedes Objekt in meinem Array (shopArr für die rechte Seite).
        for(const dish of shopArr){
            // Wenn die ID aus meiner Variable (Zeile drüber) gleich der ID meiner Klasse (this) dann:
            if(dish.id == this.id){
                // Variable ruft Methode countPlus() auf aus der Klasse Dish in der ich mich befinde.
                dish.countPlus();
                // Funktion wird aufgerufen um den Warenkorb zu aktualisieren.
                renderShoppingCart();
                // Bricht jede weitere Handlung ab.
                return;             // bei return bricht die Komplette Funktion ab und geht an den Punkt im Programm zurück an dem die Funtkion aufgerufen wurde.
                                    // bei Break brechen wir nur die Schleife ab.
                                    // bei Continue wird die derzeitige Iteration unterbrochen und mit der nächsten begonnen.
            } 
        }
        // Wenn oben if abfragen IMMER falsch (Innerhalb der Iteration der For Schleife), dann: Wird neue Instanz generiert (Kopiert), 
        // die ursprüngliche Instanz bleibt dabei unverändert um die Kopie bei bedarf löschen zu können.
        // Diese bleiben dann unabhängig voneinander.
        const copy = new Dish(this.id, this.title, this.description, this.price, 1);
        // Hier wird die Kopierte Instanz in unseren shopArr (Array) gepusht. 
        shopArr.push(copy);
        // Funktion wird aufgerufen um den Warenkorb zu aktualisieren.
        renderShoppingCart();
    }

    remove(){
        // Array durchsuchen
        for (let index = 0; index < shopArr.length; index++) {
            //Eintrag im Array auf ID matchen
            if(this.id == shopArr[index].id){
                //Eintrag Removen
                shopArr.splice(index, 1);
                // Abbrechen und schleife Unterbrechen (Aktion beenden)
                break;
            }
        }
        //Neu rendern
        renderShoppingCart();
        renderEmpty();
    }

    // die Propertie amount aus meiner Klasse in der ich mich befinde um eins inkrementieren (Plus)
    // das "this" bezieht schich schon auf die Instanz,
    // daher kein übergeben eines Parameters notwendig. 
    countPlus(){          
        this.amount++;
        renderAmount(this);
    }

    // die Propertie amount aus meiner Klasse in der ich mich befinde um eins degrementieren (Minus)
    // das "this" bezieht schich schon auf die Instanz,
    // daher kein übergeben eines Parameters notwendig. 
    countMinus(){   
        //Um die Eigenschaft amount nicht ins Minus zu degrementieren, wird vorher geprüft ob amount <= 0 ist, falls true, unterbrechen wir die Funktion mit return       
        if(this.amount <= 1){
            this.remove();
            renderEmpty();
            return;
        }
        this.amount--;
        renderAmount(this);
    }
}
// #endregion

// #region Instanzen
const dish1 = new Dish(1, "Pizza Margherita", "mit herzhaftem Gauda", 10.99, 0);
const dish2 = new Dish(2, "Pizza Krabben", "mit Krabben und Peperoni", 14.99, 0);
const dish3 = new Dish(3, "Pizza Diavolo", "mit feuriger Salami", 12.50, 0);
const dish4 = new Dish(4, "Pizza Tono", "mit Thunfisch und Zwiebeln", 13.99, 0);
const dish5 = new Dish(5, "Pizzabrötchen", "mit Käse und Knoblauch", 6.50, 0);

// Array um mit meiner for-Schleife durch itterieren zu können
const dishesArr = [dish1, dish2, dish3, dish4, dish5]; 

// hier pushe ich die dishesArr in shopArr um sie mir auf der rechten Seite anzeigen zu lassen
let shopArr = [];
// #endregion


// init ruft meine Funktionen für mein onload auf -- Erste Funtion die aufgerufen wird
function init(){        
    renderDishes();
}



//#region render

function renderDishes(){
    // rendern von meinen Gerichten auf der linken seite
    const dishesRef = document.getElementById("main-content"); 
    // <for......of ist eine Schleife, die durch jede Instanz in unserem Array itteriert,
    // hiefür wird eine Variable erstellt, die nur in unserer Schleife existiert.
    for (const dish of dishesArr) {
    // Template wird erstellt und mit += hinzugefügt                
    dishesRef.innerHTML += getDishTemplate(dish);     // dish ist ein Objekt
  }

  for (const dish of dishesArr) {
    // Variable wird deklariert und definiert, hier wird auf DOM manipulation zugegriffen
    // und jedem Button eine einzigartige ID zugewiesen (count-plus-btn${1, 2, 3 usw.})
    // diese ID`s haben wir in der Instanz (Klasse) bereits vergeben.
    const btn = document.getElementById(`count-plus-btn${dish.id}`);
    // if frägt ab ob unser btn !== null / undefined / false ist (kurzschreibweise)
    // sollte das nicht der Fall sein, dann mache bitte folgendes:
    // wir fügen jedem Button der generiert wurde im nachgang einen addEventlistener hinzu.
    // Beachte, hier wurde "dish" als Variable mit const definiert, 
    // wie in der vorherigen schleife auch. (Variablen innerhalb einer Schleife existieren auch nur in dieser!)
    if (btn) btn.addEventListener("click", () => dish.countPlusShop()); 
  }
}

function renderShoppingCart(){
    const container = document.getElementById("right-content");
    container.innerHTML = "";
    
    for (const _dish of shopArr) {
    container.innerHTML += getShopTemplate(_dish);
    renderPrice(_dish);
  }
  bindCartEvents();
  renderCosts();
}

function bindCartEvents(){
  for (const d of shopArr){
    // Hier werden in einer for-schleife Variablen erstellt, 
    // welche den Buttons die dazugehörige ID mitgeben.
    const plus  = document.getElementById(`count-plus-${d.id}`);
    const minus = document.getElementById(`count-minus-${d.id}`);
    const trash = document.getElementById(`trash-btn-${d.id}`);

    // Es erfolgt eine Abfrage wenn plus - minus - trash true ist,
    // mache bitte folgendes: und es werden die EventListener hinzugefügt
    if (plus != null){
        plus.addEventListener("click", () => d.countPlus());
    }  
    if (minus)  minus.addEventListener("click", () => d.countMinus());
    if (trash)  trash.addEventListener("click", () => d.remove());
    // if (minus)  minus.addEventListener("click", () => d.renderEmpty());
    // if (trash)  trash.addEventListener("click", () => d.renderEmpty());
  }
}

function renderAmount(_dish){ 
    // dort wird das instanziert Objekt Dish als Parameter übergeben (this aus dem Objekt, welche sich auf die Instanz bezieht),
    // und hier haben wir einfach nur einen Fiktiven Platzhalter der auch xy heisen könnte.
    // Es wird die ganze Instanz als Objekt übergeben,
    // weshalb wir in der Zeile unterhalb auch auch die ID zugreifen können! 
    const amountRef = document.getElementById(`total-amount-${_dish.id}`);
    // DOM Manipulation.
    amountRef.innerHTML = _dish.amount;
    // Aktualisieren des Warenkorbs.
    renderShoppingCart();
}

function renderPrice(_dish){
  const lineTotalRef = document.getElementById(`total-amount-position-${_dish.id}`);
  const lineTotal = toDisplayEur(_dish.price * _dish.amount);
  lineTotalRef.innerHTML = lineTotal;
}

function renderCosts(){
  if(shopArr.length > 0)
  {
    const tableRef = document.getElementById("table-amount");
    tableRef.innerHTML = getTableTemplate();
    let sum = 0;
    for (const dish of shopArr) {
    sum += dish.price * dish.amount;
    }
    const dishPrice = document.getElementById("total-dish-costs");
    dishPrice.innerHTML = toDisplayEur(sum);

    const deliveryCostRef = document.getElementById("delivery-costs");
    let deliveryCost = 0;

    if (sum < 50) {
    deliveryCost = 5.00;
    } else {
    deliveryCost = 10.00;
    }
    deliveryCostRef.innerHTML = deliveryCost.toFixed(2) + "€";
    const totalPriceRef = document.getElementById("total-costs");
    const totalPrice = sum + deliveryCost;
    totalPriceRef.innerHTML = totalPrice.toFixed(2) + "€";
  }
}

function renderEmpty(){
      if (shopArr.length == 0) {
        const emptyRef = document.getElementById("table-amount");
        emptyRef.innerHTML = "";
      }
}

function renderBasketBtn(){
  const basketRef = document.getElementById("close-basket-btn");
  basketRef.innerHTML = getBasketBtn();
}

//#endregion

//#region display flex-none

function displayFlex() {
  document.getElementById("overlay").style.display = "flex"; 
  document.body.classList.add("no-scroll"); // Scroll sperren
  shopArr = [];
  renderEmpty();
  renderShoppingCart();
}

function displayNone() {
  document.getElementById("overlay").style.display = "none"; 
  document.body.classList.remove("no-scroll"); // Scroll wieder erlauben
}

function basketFlex() {
  document.getElementById("right-section").style.display = "flex"; 
  document.body.classList.add("no-scroll"); 
}

function basketNone() {
  document.getElementById("right-section").style.display = "none"; 
  document.body.classList.remove("no-scroll"); 
}

//#endregion

//#region Templates

function toDisplayEur(price)
{
  //Gibt string zurück, 2 Nachkommastellen mit einem € am Ende
  return (price).toFixed(2).replace(".", ",") + "€";
}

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

