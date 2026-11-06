import { useEffect, useState } from 'react'

const DropDown = () => {
    const[listData, setListData] = useState([]);
    const[error, setError] = useState(null);
    const [loading,setLoading]= useState(false);

    const url = "https://pokeapi.co/api/v2/pokemon/";

    useEffect(()=>{
        const fetchData = async function(){

            setLoading(true);
            try{
                const res = await fetch(url);
                if (!res.ok) {
                    throw new Error(`Request failed with status ${res.status}`);
                }
                const data = await res.json();
                setListData((prev) => [...prev, ...data.results]);
            }
            catch(err){
                setError(err);
            }
            finally{
                setLoading(false);
            }
        }

        fetchData();
    },[])

  if (loading) {
    return <h3>Loading users...</h3>;
  }

  if (error) {
    return <p style={{ color: "red" }}>Error: {error.message}</p>;
  }


  const handleChange = (e)=>{
    console.log("selected option",e.target.value);
  }

  return (
    <>
        {
        listData.length === 0 ? (
             <p>No Data found.</p>
        ) : (
            <select onChange={handleChange} name='listSelection'>
                <option value="">Select an option</option>
                {listData.map((item) => (
                    <option key={item.name} value={item.name}>{item.name}</option>
                ))}
            </select>
        )
    }
    </>
    

  )
  
}

export default DropDown