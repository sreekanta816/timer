let time = document.getElementById("time");

let sec = 0;
let min = 0;
let istimerunning = false;
let clock;
function startbtn(){
   if (istimerunning){
      return
   }
   istimerunning = true
    clock = setInterval(function(){
     if (sec==60){
      min++;
      sec=0;
     }
     let seconds;
     let minutes;
     if (sec<10){
         seconds = "0"+sec
     }else{
      seconds = sec;
     }
     if (min<10){
      minutes = "0"+min;
     }else{
      minutes = min;
     }
     time.textContent=(minutes + ":" +seconds);
      sec++;
},1000)
}

function stopbtn(){
     clearInterval(clock);
     istimerunning = false;
}

function resetbtn(){
     min = 0;
     sec = 0;
     time.textContent = "00:00"

     clearInterval(clock);
     istimerunning = false;
}