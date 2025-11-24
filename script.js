const box=document.getElementById("min-box")
const player1=document.getElementById("player1")
const player2=document.getElementById("player2")
const chitNum = document.getElementById("chitNum")
let num = 90;
let player1Arr=[38,47,50,54,82,20,12,49,58,8,23,20,30,36,83]
let player2Arr=[55,43,13,69,31,21,50,7,15,80,73,71,33,26,6]

function grid(){
    for(let i=0; i<num; i++){
        let minBox=document.createElement("li")
        minBox.className="list"
        box.appendChild(minBox)
        let num = Math.floor(Math.random()*90)
        minBox.id="box"+num
        minBox.innerHTML=num
    }
}

grid()
player1Fun()
player2Fun()

function player1Fun(){

    for(let i=0; i<player1Arr.length; i++){
        // let randomNum=Math.floor(Math.random()*15)
        let player1Num=document.createElement("div")
        player1Num.className="numList"
        player1Num.id="p1"+player1Arr[i]
        console.log((player1Num.id))
        player1Num.innerHTML=player1Arr[i]
        player1.appendChild(player1Num)
    }

    }

function player2Fun(){
    
     for(let i=0; i<player2Arr.length; i++){
            let player2Num=document.createElement("div")
            player2Num.className="numList"
           player2Num.id="p2"+player2Arr[i]
        player2Num.innerHTML=player2Arr[i]
        player2.appendChild(player2Num)
    }
    }

function pickRandomChit(){
    let chitNumber = Math.floor(Math.random()*90)
    console.log(chitNumber)
    chitNum.innerHTML=chitNumber
    let gridBox=document.getElementById("box"+chitNumber)
    if(gridBox){
        gridBox.style.backgroundColor="red"
        gridBox.innerHTML=chitNumber + "❌"
    }

    if(player1Arr.includes(chitNumber)){
        let p1Box=document.getElementById("p1"+chitNumber)
        if(p1Box){
            p1Box.style.backgroundColor="green"
            p1Box.innerHTML=chitNumber+ "✔"
        }
    }

     if(player2Arr.includes(chitNumber)){
        let p2Box=document.getElementById("p2"+chitNumber)
        if(p2Box){
            p2Box.style.backgroundColor="green"
            p2Box.innerHTML=chitNumber+ "✔"
        }
    }

}

