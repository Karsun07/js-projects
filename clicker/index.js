let body=document.querySelector('body');
body.addEventListener('click',(e)=>{
    // console.log(e.clientX,e.clientY); //used for get x and y comp of the click
    const circleElement=document.createElement('div');
    circleElement.classList.add('circle');//assignining circle class
    circleElement.textContent="Hi";
    const color=['red','yellow','pink','orange','blue','green','voilet'];
    circleElement.style.backgroundColor=color[Math.floor(Math.random()*7)];
    circleElement.style.top=`${e.clientY-25}px`;
    circleElement.style.left=`${e.clientX-25}px`;

    body.append(circleElement);
    
    setTimeout(()=>{
        circleElement.remove();
    },5000);//remove circle from body after 5s;

})