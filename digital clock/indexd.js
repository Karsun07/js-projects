const div=document.querySelector('div');
setInterval(()=>{
    let time=new Date();
    div.textContent=time.toLocaleTimeString();
},1000)//change every second=>1000 milli second=1s
