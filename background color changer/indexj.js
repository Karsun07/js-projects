const parent=document.getElementById('parent');

parent.addEventListener('click',(e)=>{
    // document.body.style.backgroundColor=e.target.id;//i have name id as color
    // Or
    const child=e.target;
    const body=document.querySelector('body');
    body.style.backgroundColor=child.id;

})

