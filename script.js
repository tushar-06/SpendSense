let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

/* Add Expense */
function addExpense(e){
  e.preventDefault();
  expenses.push({
    amount:Number(expAmount.value),
    category:expCategory.value,
    date:expDate.value,
    note:expNote.value
  });
  localStorage.setItem("expenses",JSON.stringify(expenses));
  e.target.reset();
  updateAll();
}

/* Delete Expense */
function deleteExpense(index){
  expenses.splice(index,1);
  localStorage.setItem("expenses",JSON.stringify(expenses));
  updateAll();
}

/* Save Budget */
function saveBudget(){
  localStorage.setItem("monthlyBudget",budgetInput.value);
  updateAll();
}

function updateAll(){
  updateDashboard();
  loadHistory();
  updateSpendInsights();
}

function updateDashboard(){
  const total = expenses.reduce((s,e)=>s+e.amount,0);
  const budget = Number(localStorage.getItem("monthlyBudget"))||0;
  const remaining = budget-total;

  totalSpend.innerText="₹"+total;
  monthlySpend.innerText="₹"+total;
  budgetDisplay.innerText="₹"+budget;
  remainingAmount.innerText="₹"+(remaining>0?remaining:0);

  let percent = budget?Math.min(100,Math.round((total/budget)*100)):0;
  spendingBar.style.width=percent+"%";
  spendingBar.innerText=percent+"%";
}

function loadHistory(){
  historyTable.innerHTML="";
  expenses.forEach((e,i)=>{
    historyTable.innerHTML+=`
    <tr>
      <td>${e.date}</td>
      <td>${e.category}</td>
      <td>₹${e.amount}</td>
      <td>${e.note}</td>
      <td><button class="btn btn-sm btn-danger" onclick="deleteExpense(${i})">Delete</button></td>
    </tr>`;
  });
}

/* SpendScore + Insights */
function updateSpendInsights(){
  const total = expenses.reduce((s,e)=>s+e.amount,0);
  const budget = Number(localStorage.getItem("monthlyBudget"))||0;

  let score=100;
  if(budget>0){
    let usage=(total/budget)*100;
    if(usage<=50) score=90;
    else if(usage<=80) score=70;
    else if(usage<=100) score=50;
    else score=30;
  }

  spendScoreValue.innerText=score;

  const scoreCircle=document.querySelector(".score-circle");
  const scoreMessage=document.getElementById("scoreMessage");

  if(score>=80){
    scoreCircle.style.background="linear-gradient(135deg,#198754,#20c997)";
    scoreMessage.innerText="Excellent Control";
  }
  else if(score>=60){
    scoreCircle.style.background="linear-gradient(135deg,#ffc107,#fd7e14)";
    scoreMessage.innerText="Moderate Spending";
  }
  else{
    scoreCircle.style.background="linear-gradient(135deg,#dc3545,#b02a37)";
    scoreMessage.innerText="High Risk Spending";
  }

  const categoryData={};
  expenses.forEach(e=>{
    categoryData[e.category]=(categoryData[e.category]||0)+e.amount;
  });

  let highest="-",max=0;
  for(let c in categoryData){
    if(categoryData[c]>max){
      max=categoryData[c];
      highest=c;
    }
  }

  highestCategory.innerText=highest;

  const avg=expenses.length?Math.round(total/expenses.length):0;
  averageExpense.innerText="₹"+avg;

  let risk="Low";
  if(score<80 && score>=60) risk="Medium";
  if(score<60) risk="High";
  riskLevel.innerText=risk;
}

updateAll();
