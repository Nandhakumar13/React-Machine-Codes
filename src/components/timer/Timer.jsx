import React, { useEffect, useState, useRef } from "react";

const Timer = () => {
  const [timer, setTimer] = useState(0);
  const [timerStaus, setStatus] = useState("idle"); // 01- idle, 02-stop, 03-running
  const timerRef = useRef(null);

 

  useEffect(() => {
    if (timerStaus == "running" && !timerRef.current) {
      timerRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    } 

    return () => {
      clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [timerStaus]);



  const startHandler = () => {
    setStatus("running");
    // setTimer(0);
  };
  const pauseHandler = () => {
    setStatus("idle");
  };
  const stopHandler = () => {
    setTimer(0);
    setStatus("stop");
  };


  const formatTime = (secs) =>{
    let hour = Math.floor(secs/3600);
    let remainingSeconds = secs % 3600;
    let min = Math.floor(remainingSeconds / 60);
    let sec = remainingSeconds % 60;

    return `${String(hour).padStart(2,"0")}:${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`
  }

  return (
    <div className="display-flex align-center justify-content-center full-height flex-column">
      <div>
        <h4>Timer component</h4>
        <p>{formatTime(timer)}</p>
      </div>
      <div className="display-flex  gap-8">
        <button className="btn-01" disabled={timerStaus === 'running'} onClick={() => startHandler()}>Start</button>
        <button className="btn-01" disabled={timerStaus !== 'running' } onClick={() => pauseHandler()}>Pause</button>
        <button className="btn-01" onClick={() => stopHandler()}>Reset</button>
      </div>
    </div>
  );
};

export default Timer;
