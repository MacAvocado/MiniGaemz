var canvas
var timeInGame = 21000
currentPage = "#splash"
var gravity

//--- BALLS ---
var spring
var tower

//--- AUDIOS ---
var theme

//--- IMAGE ---
var nY
var plane
var explotion

//--- Points ---
var towerPnt = 0

//P5 setup() bliver kaldt EN gang før siden vises 
function setup() {
    startSplash()

    //--- CANVAS SHIT ---
    nY = loadImage('assets/images/New York.jpg')
    plane = loadImage('assets/images/plane.png')
    explotion = createImg('assets/images/explosion.gif', 'boom')
    explotion.hide()
    canvas = createCanvas(windowWidth, windowHeight)

    //--- SET VARIABLES ---
    gravity = createVector(0, 0.5)
    spring = new SpringBall(300, 300, 80, plane, 180,)
    tower = new Box(820, windowHeight - 600, 200, 600, '#dbd3c2')

    playSound(theme, 'assets/sounds/theme.mp3', 0.25, true)

    select('#btn1').mousePressed(() => {
        shiftPage('#page2')
        select('#page1').removeClass('show')
        console.log(currentPage)
        select('#page2').child(canvas)
        towerPnt = 0
        
        startTimer(10,0,'top-right', ()=>{
            shiftPage('#page3')
            select('#page2').removeClass('show')
            console.log('FÆRRDDIIIIIIIIIII')
            selectAll('.timer').map(el => el.remove())
            select('#towerPnt').html(`Du fik ${towerPnt} point!!!`)
        })
    })

    select('#towerBack').mousePressed(()=>{
        shiftPage('#page1')
        select('#page3').removeClass('show')
    })
}

function draw() {
    if(currentPage="#page2"){
        startTower()
    }

    if (currentPage) {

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
    
    setTimeout(() => {
        shiftPage('#page1')
        select('#splash').removeClass('show')
        select('#splash').addClass('rulletOp')
    }, 5000)
}

function playSound(n, sound, vol, loop = false) {
    n = new Audio(sound)
    n.loop = loop
    n.volume = vol

    if (n.paused) n.play()
}

function mouseReleased() {
    if (currentPage == '#page2' && spring.isDragging) spring.launch()
}

function startTower() {

    imageMode(CORNER)
    background(nY)

    fill(0, 180)
    rect(20, 10, 140, 50)
    fill(255)
    textSize(32)
    text(towerPnt, 40, 45)

    tower.show()

    if (mouseIsPressed && (spring.isDragging || dist(mouseX, mouseY, spring.position.x, spring.position.y) < spring.diam / 2)) {
        spring.drag()
    }
    spring.update()
    if (spring.isFlying && tower.hit(spring)) {
        explotion.position(spring.position.x-spring.diam, spring.position.y-spring.diam)
        explotion.show()
        playSound(explotion, 'assets/sounds/explotion.mp3', 0.6, false)
        setTimeout(()=>{
            explotion.hide()
        },500)
        towerPnt = towerPnt + Math.round(spring.velocity.mag() * 10)
        spring.reset()

    }
    spring.constrain()
    spring.show()
    if (spring.isFlying && (spring.position.x < 0 || spring.position.x > width || spring.position.y > height)) {
        spring.reset()
    }
}