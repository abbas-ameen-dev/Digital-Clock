const time =document.getElementById("time")
const timeFormat =document.getElementById("timeformat")

document.addEventListener("DOMContentLoaded" , () =>{
    setInterval(showTime , 10);
})

const showTime = () => {
  let date = new Date();
  let hr = date.getHours();
  let min = date.getMinutes();
  let secs = date.getSeconds();
  let mSec = date.getMilliseconds();

  let ampm = hr >= 12 ? "PM" : "AM";
  hr = hr % 12 || 12;

  hr = String(hr).padStart(2, "0");
  min = String(min).padStart(2, "0");
  secs = String(secs).padStart(2, "0");
  mSec = String(mSec).padStart(3, "0");

  time.innerHTML = `${hr} : ${min} : ${secs} : ${mSec}`;
  timeFormat.innerHTML = ampm;
};