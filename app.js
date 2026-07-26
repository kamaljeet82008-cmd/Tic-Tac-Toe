let btns = document.querySelectorAll(".btn");
let reset = document.querySelector("#Rs");
let msgContainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")
let resetbtn = document.querySelector("#Rs")
let newbtn = document.querySelector("#nb")
let turn0 = true;
const winnpattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6] , [1,4,7] , [2,5,8],
    [0,4,8] , [2,4,6]
    

];
const resetGame = () =>
{
    turn0 = true;
    enabledboxes();
    msgContainer.classList.add("hide")

}

btns.forEach((btn) =>{
    btn.addEventListener("click", () => {
        console.log("clicked me!");
        if(turn0)
        {
            btn.innerText= "0";
            turn0 = false ;
        }
        else
        {
           btn.innerText= "X"; 
           turn0 = true;
        }
         btn.disabled = true;
         checkWinner();
    });
   
    
});
const disabledboxes = () =>
{
    for(let btn of btns)
    {
        btn.disabled = true ;
      
    }
}
const enabledboxes = () =>
{
    for(let btn of btns)
    {
        btn.disabled = false;
        btn.innerText="";
    }
}
const showwinner= (winner)=>
{
    msg.innerText = `CONGRATULATIONS , WINNER IS ${winner}`
    msgContainer.classList.remove('hide')
    disabledboxes();
}

const checkWinner = () =>
{
    for (let pattern of winnpattern)
    {
    // console.log(pattern[0],pattern[1],pattern[2])
    //    console.log(btns[pattern[0]].innerText,btns[pattern[1]].innerText,btns[pattern[2]].innerText)
    let pos1 = btns[pattern[0]].innerText;
    let pos2 = btns[pattern[1]].innerText;
    let pos3 = btns[pattern[2]].innerText;
    
    if(pos1 !="" && pos2 !="" && pos3 !="" )
    {

       if(pos1 == pos2 && pos2 == pos3)
       {
        console.log("winner",pos1);
        showwinner(pos1)
       }
    }
}
}
newbtn.addEventListener("click",resetGame)
resetbtn.addEventListener("click",resetGame)

// practice questions