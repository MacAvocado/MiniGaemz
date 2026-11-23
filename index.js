var canvas = select("#defaultCanvas0")
var timeInGame =21000
currentPage="#page1"

//P5 setup() bliver kaldt EN gang før siden vises 
function setup(){
    startSplash()

    
}

function draw(){
    if(currentPage){

    }
}

function startCaK(){
    shiftPage("#page2")
    select("#page2").appendChild(canvas)
    while(i<timeInGame){
        
        i++
    }
}

function startSplash(){
    select('#splash').removeClass('rulletOp')
    shiftPage('#page1')
    
    setTimeout(()=>{
        select('#splash').addClass('rulletOp')
    },5000)
}

