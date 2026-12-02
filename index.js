var canvas = select("#defaultCanvas0")
var maxTimeInGame =21000
var epstienStart = createVector((windowWidth/2),windowHeight)

//P5 setup() bliver kaldt EN gang før siden vises 
function setup(){
    epstien = new MovingBall(epstienStart.x, epstienStart.y,300,)
}

function draw(){
    if(currentPage == "#page2"){

    }
}

function startCaK(){
    shiftPage("#page2")
    select("#page2").appendChild(canvas)
    while(i<timeInGame){
        
        i++
    }
}

