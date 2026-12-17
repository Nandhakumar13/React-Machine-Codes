import React, { useState } from "react";
import "./formStyle.css";
import RatingPage from "./RatingPage";
import FeedBackMsg from "./FeedBackMsg";
import SuccessMsg from "./SuccessMsg";

const MultiStepFormContainer = () => {
    const [formState, setFormState] = useState(0);
    const [formData, setFormData] = useState({
        rating:null,
        feedBackMsg:null
    })

    const backHandler = () =>{
        if(formState ===0)return;
        setFormState((prev) => prev-1);
    }

    const nextHandler = () =>{
        if(formState == 2) return;

        if(formState == 0 && formData.rating == null) return;
        if(formState == 1 && formData.feedBackMsg=='') return;

        setFormState(prev => prev+1);
    }
  return (
    <div className="formContainer">
      <div className="form-part">
        <h4>Submit your Feedback</h4>
        <div className="formBox">
          <RatingPage formState={formState} formData={formData} setFormData={setFormData} />
          <FeedBackMsg formState={formState} formData={formData} setFormData={setFormData} />
          <SuccessMsg formState={formState}   formData={formData} />
        </div>

        <div className="mg-y-15">
          <div className= {formState === 2 ? "btn-field hideBtns" : "btn-field"}>
            <button className="btn btn-sqr" disabled={formState === 0} onClick={()=>backHandler()}> {"<"} </button>
            <button className="btn btn-lg"  onClick={()=>nextHandler()}>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiStepFormContainer;
