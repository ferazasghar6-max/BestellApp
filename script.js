//#region Class
class Dish {
    
    id;
    title;
    description;
    price;
    amount;

    constructor(_id, _title, _description, _price, _amount,){
        this.id = _id;
        this.title = _title;
        this.description = _description;
        this.price = _price;
        this.amount = _amount;
    }

    countPlusShop(){
        for(const dish of shopArr){
            if(dish.id == this.id){
                dish.countPlus();
                renderShoppingCart();
                return;
            } 
        }
        const copy = new Dish(this.id, this.title, this.description, this.price, 1);
        shopArr.push(copy);
        renderShoppingCart();
    }

    remove(){
        for (let index = 0; index < shopArr.length; index++) {
            if(this.id == shopArr[index].id){
                shopArr.splice(index, 1);
                break;
            }
        }
        renderShoppingCart();
        renderEmpty();
    }

    countPlus(){          
        this.amount++;
        renderAmount(this);
    }

    countMinus(){   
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

const dishesArr = [dish1, dish2, dish3, dish4, dish5]; 

let shopArr = [];
// #endregion


function init(){        
    renderDishes();
}

function toDisplayEur(price)
{
  return (price).toFixed(2).replace(".", ",") + "€";
}

//#region render

function renderDishes(){
    const dishesRef = document.getElementById("main-content"); 
    for (const dish of dishesArr) {
    dishesRef.innerHTML += getDishTemplate(dish);
  }

  for (const dish of dishesArr) {
    const btn = document.getElementById(`count-plus-btn${dish.id}`);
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
    const plus  = document.getElementById(`count-plus-${d.id}`);
    const minus = document.getElementById(`count-minus-${d.id}`);
    const trash = document.getElementById(`trash-btn-${d.id}`);

    if (plus != null){
        plus.addEventListener("click", () => d.countPlus());
    }  
    if (minus)  minus.addEventListener("click", () => d.countMinus());
    if (trash)  trash.addEventListener("click", () => d.remove());
  }
}

function renderAmount(_dish){ 
    const amountRef = document.getElementById(`total-amount-${_dish.id}`);
    amountRef.innerHTML = _dish.amount;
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
    deliveryCosts(sum);
  }
}

function deliveryCosts(sum){
    const deliveryCostRef = document.getElementById("delivery-costs");
    let deliveryCost = 0;
    if (sum < 50) {
    deliveryCost = 5.00;
    } else {
    deliveryCost = 10.00;
    }
    deliveryCostRef.innerHTML = toDisplayEur(deliveryCost);
    const totalPriceRef = document.getElementById("total-costs");
    const totalPrice = sum + deliveryCost;
    totalPriceRef.innerHTML = toDisplayEur(totalPrice); 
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
  document.body.classList.add("no-scroll"); 
  shopArr = [];
  renderEmpty();
  renderShoppingCart();
}

function displayNone() {
  document.getElementById("overlay").style.display = "none"; 
  document.body.classList.remove("no-scroll"); 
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
