    let boxes = document.querySelectorAll(".box"); 
    let resetBtn = document.querySelector("#reset"); 
    let newGameBtn = document.querySelector("#newgame");
    let msgcontainer = document.querySelector(".msg-container");
    let msg = document.querySelector("#msg");

    let turnO = true;
    let gameover = false;
    const winPatterns = [[0,1,2],
                        [0,3,6],
                        [0,4,8],
                        [1,4,7],
                        [2,5,8],
                        [2,4,6], 
                        [3,4,5], 
                        [6,7,8]];


    const resetgame = ()=>{
        gameover = false;
        turnO = true;
        enableboxes();
        msgcontainer.classList.add("hide");
    }                     

    const enableboxes = ()=>{
        for(let box of boxes){
            box.innerText = "";
            box.disabled = false;
        }
        msgcontainer.classList.add("hide");
    }
    const disablebuttons = ()=>{
        for(let box of boxes){
            box.disabled = true;
        }
    }

    const showdraw = ()=>{
        msg.innerText = "Its a Draw Try Again";
        msgcontainer.classList.remove("hide"); 
    }
    const showWinner = (winner)=>{
            msg.innerText = `Congratulations,Winner is ${winner}`;
            msgcontainer.classList.remove("hide");
    }

    const checkdraw = ()=>{
        let filled = 0;
        for(let box of boxes){
            if(box.innerText !== ""){
                filled++;
            }
        }
        if(filled === 9){
            showdraw();
        }
    }
    const checkWinner = ()=>{
        for(let pattern of winPatterns){
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;
            
        if(pos1 != "" && pos2 != "" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
            console.log("Winner");
            disablebuttons();
            showWinner(pos1);
            gameover = true;
            return;
            }
        }
        }
    }

    boxes.forEach((box)=>{
        box.addEventListener("click",()=>{
            if(turnO){
                box.innerText = "O";
                box.style.color = "#941b0c";
                turnO = false;

            }
            else{
                box.innerText = "X";  
                box.style.color = "blue"; 
                turnO = true; 
            }
            box.disabled = true;
            checkWinner();
            if(!gameover){
            checkdraw();
            }
        })
    })

    newGameBtn.addEventListener("click",resetgame);
    resetBtn.addEventListener("click",resetgame);

