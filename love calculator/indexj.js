const form=document.querySelector('form');
form.addEventListener('submit',(e)=>{
    e.preventDefault();//to prevent the default behaviour of submiting a form
    const Boy=document.getElementById('Boy');
    const Girl=document.getElementById('Girl');

    const l1=Boy.value.length;//value is used to get the input
    const l2=Girl.value.length;
    const result=Math.pow(l1+l2,3)%101;
    document.querySelector('h2').textContent=`Result: ${result}`;

    form.reset();//for entering new values




})
