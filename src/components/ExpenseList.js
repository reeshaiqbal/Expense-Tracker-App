import ExpenseItem from "./ExpenseItem";
import './ExpenseList.css';


function ExpenseList({expenses}){
 return (
    <div className="expense-list">
      <h1>Expenses</h1>
      {expenses.map((item, index) => (
        <ExpenseItem
          key={index}
          title={item.title}
          amount={item.amount}
          date={item.date}
        />
      ))}
    </div>
  );
}
export default ExpenseList;