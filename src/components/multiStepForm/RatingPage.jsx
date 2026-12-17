import React,{useState} from 'react'

const RatingPage = ({formState,formData,setFormData}) => {  

    const initArr = Array.from({length:5}, (_,i)=> i+1);
    
    // console.log(initArr);   
    const [ratingVal, setRating] = useState(null);
     

    const rateHandler = (val)=>{
        console.log("val is",val);

        setRating(val);
        
        setFormData((prev) => ({...prev, rating:val}));

        // console.log(formData)
    }

  return (
    <div className={formState === 0 ? "activeForm formPage" :"formPage"}>
        <div className="rate-part">
            {initArr.map((val,index) => (
                <button className={ratingVal === val ? "active-rate-card rate-card" :"rate-card"} key={index} onClick={()=>rateHandler(val)}>
                    {val}
                </button>
            ))}
        </div>
    </div>
  )
}

export default RatingPage