var canvas
var timeInGame =21000
currentPage="#page1"

//--- AUDIOS ---
var theme

//--- IMAGE ---
var nY

//P5 setup() bliver kaldt EN gang før siden vises 
function setup(){
    startSplash()

    nY = loadImage('assets/images/New York.jpg')
    canvas = createCanvas(windowWidth, windowHeight)
    
    
    playSound(theme, 'assets/sounds/theme.mp3', 0.25, true)

    select('#btn1').mousePressed(()=>{
        select('#page2').child(canvas)
        shiftPage('#page2')
    })
    
}

function draw(){
    background(nY)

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

function playSound(n, sound, vol, loop = false){
    n = new Audio(sound)
    n.loop = loop
    n.volume = vol
    
    if(n.paused) n.play()
}
