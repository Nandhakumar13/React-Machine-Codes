import React, { useState, useRef, useEffect } from "react";
import isEqual from "lodash/isEqual";

const initialData = {
    userName: "",
    emailID: "",
    message: "",
  };

const SaveForm = () => {
//   const [isDirty, setIsDirty] = useState(false);



  const savedData = useRef(initialData);
  const [data, setData] = useState(initialData);

  

  const isDirty = !isEqual(savedData.current, data);
  useEffect(() => {
      if (!isDirty) return;
    const handler = (event) => {
        event.preventDefault();
        event.returnValue = "";

    };

    window.addEventListener("beforeunload", handler);

    return () => {
        window.removeEventListener("beforeunload", handler);
    };
  }, [isDirty]);


  const changeHandler = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = (e) => {
    e.preventDefault();
    console.log("User Details", data);
    savedData.current = { ...data };
    // setData({
    //   userName: "",
    //   emailID: "",
    //   message: "",
    // });
  };

  return (
    <div className="display-flex flex-column align-items-center justify-content-center">
      <div style={{ width: "300px" }}>
        <form onSubmit={submitForm}>
          <input
            type="text"
            name="userName"
            value={data.userName}
            onChange={(e) => changeHandler(e)}
            placeholder="Enter Name"
          />
          <input
            type="text"
            name="emailID"
            value={data.emailID}
            onChange={(e) => changeHandler(e)}
            placeholder="Enter Email ID"
          />
          <input
            type="text"
            name="message"
            value={data.message}
            onChange={(e) => changeHandler(e)}
            placeholder="Enter Message"
          />
          <button style={{ width: "100%" }}>Submit</button>
        </form>
      </div>
    </div>
  );
};

export default SaveForm;
