import { useState } from "react";
import "./ExpenseForm.css"

function ExpenseForm({ onAddExpense }) {
    const [title,setTitle] = useState('')
    const [amount,setAmount] = useState('')
    const [date,setDate] = useState('')
    const [isvalid, setIsValid] = useState('false')

    const handleSubmit = (Event) => {
        Event.preventDefault();
          if (title === "" || amount === "" || date === "") {
            setIsValid(false)
      alert("Please fill in all fields");
      return; 
    }

        const newExpense = {
            title,
            amount,
            date
        }
        onAddExpense(newExpense);
       
        console.log(title, amount, date)
        setTitle('')
        setAmount('')
        setDate('')
    }

  return (
    <div className={`EF ${!isvalid ? 'invalid':''}`}>
      <form onSubmit={handleSubmit}>
         <label>Name:</label>
        <input type="text" value={title} onChange={(Event)=>setTitle(Event.target.value)}/>
         <label>Amount:</label>
        <input type="text" value={amount} onChange={(Event)=>setAmount(Event.target.value)}/>
         <label>Date:</label>
        <input type="date" value={date} onChange={(Event)=>setDate(Event.target.value)}/>
        <button type="submit">Submit</button>
      </form>
      </div>
  );
}

export default ExpenseForm;

