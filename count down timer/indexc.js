const result = document.getElementById('result');

setInterval(() => {
    let currTime = Date.now();//get time in millisecond
    const endTime = new Date(2028, 6, 14).getTime();//.getTime will get this to millisecond

    let timer = endTime - currTime;
    const Years=Math.floor(timer/(1000*60*60*24*365));
    
    const Days = Math.floor(timer / (1000 * 60 * 60 * 24));
    timer %= 1000 * 60 * 60 * 24;//eg=>104cm=>104/100=1m,104%100=4cm=> 1m and 4cm
    // eg.=>94.9210 days=>94 days and 94.9210%()=>remainig millisecond
    const Hours = Math.floor(timer / (1000 * 60 * 60));
    timer %= 1000 * 60 * 60;
    const Minutes = Math.floor(timer / (1000 * 60));
    timer %= 1000 * 60;
    const Seconds = Math.floor(timer / 1000);
    timer %= 1000;

    result.textContent = `${Days} Days ${Hours} Hours ${Minutes} Minutes ${Seconds} Seconds `;

}, 1000)