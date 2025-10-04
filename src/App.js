import { useState } from 'react';
import './App.css';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import ExpenseFilter from './components/ExpenseFilter';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [year, setYear] = useState("All");

  function addExpenseHandler(expense){
    setExpenses((prevExpenses) => [expense, ...prevExpenses])
  }

  function handleYearChange(year){
    setYear(year);
  }

   const filteredExpenses = 
  year === "All" ? expenses : 
  expenses.filter((expense)=>{const Fyear = new Date(expense.date).getFullYear().toString()
  return Fyear === year});

  return (
    <div className="App">
      <ExpenseForm onAddExpense={addExpenseHandler}/>
      <ExpenseFilter selectedYear={year} onFiltering={handleYearChange}/>
      <ExpenseList expenses={filteredExpenses}/>
    </div>
  );
}

export default App;
