var canvas
var timeInGame = 21000
currentPage = "#page1"

//--- BALLS ---
var spring

//--- AUDIOS ---
var theme

//--- IMAGE ---
var nY

//P5 setup() bliver kaldt EN gang før siden vises 
function setup() {
    startSplash()

    //--- BALLS ---
    spring = new SpringBall(400, 420, 80, null, 120, '#87ceeb')

    //--- CANVAS SHIT ---
    nY = loadImage('assets/images/New York.jpg')
    canvas = createCanvas(windowWidth, windowHeight)


    playSound(theme, 'assets/sounds/theme.mp3', 0.25, true)

    select('#btn1').mousePressed(() => {
        select('#page2').child(canvas)
        shiftPage('#page2')
    })

}

function draw() {

    if (currentPage == "#page2") {
        startTower()
    }
}

function startCaK() {
    shiftPage("#page2")
    select("#page2").appendChild(canvas)
    while (i < timeInGame) {

        i++
    }
}

function startSplash() {
    select('#splash').removeClass('rulletOp')
    shiftPage('#page1')

    setTimeout(() => {
        select('#splash').addClass('rulletOp')
    }, 5000)
}

function playSound(n, sound, vol, loop = false) {
    n = new Audio(sound)
    n.loop = loop
    n.volume = vol

    if (n.paused) n.play()
}

function startTower(){
    background(nY)

    if (mouseIsPressed && (spring.isDragging || dist(mouseX, mouseY, spring.position.x, spring.position.y) < spring.diam / 2)) {
        spring.drag()
    }
    spring.update()
    spring.constrain()
    //spring.bounce(other)
    spring.show()
    if (spring.isFlying && (spring.position.x < 0 || spring.position.x > width || spring.position.y > height)) {
        spring.reset()
    }
}