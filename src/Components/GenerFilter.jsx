// import React from 'react'

const GenerFilter = (props) => {
    // function handleClick(item){
    //     console.log(`Filtering by ${item}`)
    // }
  return (
    <div>
      <h1>Filter By Genre</h1>
      <div id="buttons">
        {props.data.map((item,i) => (
          <button key={i} onClick={() => console.log(`Filtering by ${item}`)}>
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};

export default GenerFilter;
