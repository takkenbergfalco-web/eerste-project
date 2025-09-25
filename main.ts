input.onButtonPressed(Button.A, function () {
    music.play(music.stringPlayable("A F E B D G E F ", 125), music.PlaybackMode.UntilDone)
})
input.onButtonPressed(Button.B, function () {
    basic.showString("67")
})
