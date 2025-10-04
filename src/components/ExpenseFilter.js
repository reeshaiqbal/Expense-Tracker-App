import "./ExpenseFilter.css"

function ExpenseFilter({selected, onFiltering}) {

  const handleChange = (event)=>{
    onFiltering(event.target.value);
  };
  return (
    <div className="EF">
      <label>Filter by Year:</label>
      <select value={selected} onChange={handleChange}>
        <option value="All">All</option>
        <option value="2025">2025</option>
        <option value="2024">2024</option>
        <option value="2023">2023</option>
        <option value="2022">2022</option>
        <option value="2021">2021</option>
        <option value="2020">2020</option>
        <option value="2019">2019</option>
        <option value="2018">2018</option>
        <option value="2017">2017</option>
      </select>
    </div>
  );
}

export default ExpenseFilter;
