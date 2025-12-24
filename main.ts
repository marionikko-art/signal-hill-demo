// SIGNAL HILL: VISIBILITY TEST
// If you can't see this, the browser is broken.

// 1. LIGHTS ON (Grey Background)
scene.setBackgroundColor(13)

// 2. STARTUP MESSAGE (Forces you to press A)
game.splash("SYSTEM ONLINE", "Press A to begin")

// 3. CREATE PLAYER (Bright Yellow)
let player1 = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . 5 5 5 5 . . . . . .
    . . . . . 5 5 5 5 5 5 . . . . .
    . . . . 5 5 5 5 5 5 5 5 . . . .
    . . . . 5 5 5 f f 5 5 5 . . . .
    . . . . 5 5 f f f f 5 5 . . . .
    . . . . 5 5 f f f f 5 5 . . . .
    . . . . 5 5 f f f f 5 5 . . . .
    . . . . 5 5 5 f f 5 5 5 . . . .
    . . . . . 5 5 5 5 5 5 . . . . .
    . . . . . . 5 5 5 5 . . . . . .
    . . . . . . . 5 5 . . . . . . .
    . . . . . . . 5 5 . . . . . . .
    . . . . . . . 5 5 . . . . . . .
    . . . . . . f f f f . . . . . .
    . . . . . f f f f f f . . . . .
`, SpriteKind.Player)
controller.moveSprite(player1)

// 4. INSTANT RADIO CALL
game.showLongText("TOWER 6: Visuals confirmed.", DialogLayout.Bottom)
game.showLongText("If you can read this, we are ready to build.", DialogLayout.Bottom)

// 5. SIMPLE TEST LOOP
game.onUpdateInterval(2000, function () {
    player1.say("System OK")
})
