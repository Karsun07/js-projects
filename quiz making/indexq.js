const form=document.querySelector('form');
const answer={
    q1:"Sachin Tendulkar",
    q2:"Murlidharan",
    q3:"Jay Shah"
};
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data=new FormData(form);
    let score=0;
    for(const [name,value] of data.entries()){
       if (answer[name] === value) score++;


    }
    const res=document.getElementById('result');
    res.textContent=`Your score is ${score} out of 3`;

})