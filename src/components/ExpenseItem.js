// src/components/ExpenseItem.js
import './ExpenseItem.css';

function ExpenseItem({ title, amount, date }) {
  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <div className="expense-item">
      <h3>{title}</h3>
      <p>Amount: Rs. {amount}</p>
      <p>Date: {formattedDate}</p>
    </div>
  );
}

export default ExpenseItem;
