import React,{useState} from 'react';
function App(){
  const [data,setData]=useState(null);
  const fetchData = async () =>{
    const response=await fetch ("https://disease.sh/v3/covid-19/all");
    const result=await response.json();
    setData(result);
  };
  return (
    <div style ={{textAlign:"center",marginTop:"30px"}}>
      <h2>COVID TRACKER</h2>
      <button onClick={fetchData}>Fetch</button>
      {data && (
        <div style ={{textAlign:"center",marginTop:"30px"}}>
          {JSON.stringify(data,null,2)}
          </div>
      )}
    </div>
  );
}

export default App;





















