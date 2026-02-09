const form=document.querySelector('form');
const allTask=document.querySelector('#allTask');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const text=document.querySelector('input').value.trim();
    const parent=document.createElement('div');
    const span=document.createElement('span');
    
    span.textContent=text;
    const deleteButton=document.createElement('button');
    deleteButton.textContent="Delete";
    deleteButton.style.width="30px";
    deleteButton.style.marginRight="20px";
    deleteButton.addEventListener('click',()=>{
        parent.remove();
    })
    const doneButton=document.createElement('button');
    deleteButton.textContent="Done";
    doneButton.style.width="50px";
    doneButton.style.height="25px";
    doneButton.style.marginRight="20px";
    doneButton.addEventListener('click',()=>{
        span.style.textDecoration="line-through";
        span.style.color="grey";
    })
    parent.append(span,deleteButton,doneButton);
    allTask.append(parent);
    form.requestFullscreen;
})