let boxes= document.querySelectorAll(".box")
let re_btn= document.querySelector(".reset")
let re_start= document.querySelector(".newgame")
let cont= document.querySelector(".hide")
let msg= document.querySelector(".msg")


let TO=true;

let wins=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]

];

boxes.forEach((box)=>{
    box.addEventListener("click" , ()=>{
        console.log("clicked");
        if(TO==true && box.innerText==""){
            box.innerText="O";
            TO=false;
        }
        else if(TO==false && box.innerText==""){
            box.innerText="X";
            TO=true;
        }
        checkwinner();
    });
});

const winner=(win)=>{

    
    cont.classList.remove("hide");
    msg.innerText= `Winner is ${win}`;
}

const checkwinner=()=>{
    for(let i=0;i<wins.length;i++){
        let [a,b,c]=wins[i];
        if(boxes[a].innerText==boxes[b].innerText && boxes[b].innerText==boxes[c].innerText && boxes[a].innerText!=""){
            winner(boxes[a].innerText);
            
        }
    }    
}
let reset= document.querySelector(".reset");
reset.addEventListener("click",()=>{
    boxes.forEach((box)=>{
        box.innerText="";
    });
});

re_start.addEventListener("click", ()=>{
    boxes.forEach((box)=>{
        box.innerText="";
        cont.classList.add("hide");
    });
}   );