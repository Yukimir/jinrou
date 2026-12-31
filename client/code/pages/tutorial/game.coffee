app = require '/app'
tutorial_view = null

exports.start = (roomid)->
    node = document.getElementById 'tutorial-game-app'
    pi18n = app.getI18n()
    papp = JinrouFront.loadGameTutorial()

    Promise.all([pi18n, papp]).then(([i18n, japp])->
        return unless node.isConnected
        japp.place {
            i18n: i18n
            node: node
            teamColors: Shared.game.makeTeamColors()
            getUserProfile:->
                new Promise (resolve)->
                    ss.rpc "user.myProfile", (res)->
                        res ?= {userid: "guest", name: "练习玩家"}
                        res.icon ?= null
                        resolve res
        })
    .then (v)->
        if node.isConnected then tutorial_view = v else v?.unmount()

exports.end = ->
    tutorial_view?.unmount()
    tutorial_view = null
