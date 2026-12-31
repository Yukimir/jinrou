# クライアント側のページを集約する
module.exports=
    user:
        profile:require '/user/profile'
        settings:require '/user/settings'
        prize:require '/user/prize'
    game:
        rooms:require '/game/rooms'
        newroom:require '/game/newroom'
        game:require '/game/game'
    lobby:require '/lobby'
    site:require '/site'
    tutorial:
        game: require '/tutorial/game'
    top:require '/top'
    # ちょっと違うけど
    app:require '/app'
    util:require '/util'
    socket:require '/socket'
