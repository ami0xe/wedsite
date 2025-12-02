//привязка снятия
var withDataLink = document.getElementById('withdraw')
var buttonDataLink = document.getElementById('withdrawButton')
var balanceElement = document.getElementById('balanceElement')

//переменные баланса 
var myMoney = 1000;
balanceElement.textContent = myMoney;

//привязка истории
var investData = document.getElementById('investData')
var buttonData = document.getElementById('buttonData')
var List = document.getElementById('list')

//ф история вложения------------------------------------------
function addList()
{
    let newInvestData = investData.valueAsNumber;
    let newList = document.createElement('li');
    newList.textContent = newInvestData;
    List.appendChild(newList);
    
}
  buttonData.addEventListener('click', addList);

  //ф история снятия------------------------------------------
function withList()
{
    let newWithDataLink = withDataLink.valueAsNumber;
    let newList = document.createElement('li');
    newList.textContent = '-' + newWithDataLink;
    List.appendChild(newList);
    
}

//ф снятия-------------------------------------------------
  function withdraw()
  {
   let newWithDataLink = withDataLink.valueAsNumber;
   if(newWithDataLink > myMoney || newWithDataLink<0) {alert("Недостаточно средст на балансе.");}
   else {myMoney = myMoney - newWithDataLink;
   balanceElement.textContent = myMoney;
   withList()}
   newWithDataLink.value = '';
  }
  buttonDataLink.addEventListener('click', withdraw);

  //ф вложения-------------------------------------------------
  function invest()
  {
   let newinvestData = investData.valueAsNumber;
   myMoney = myMoney + newinvestData;
   balanceElement.textContent = myMoney;
   investData.value = '';
  }
  buttonData.addEventListener('click', invest);