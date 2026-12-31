prize_view = null
exports.start = ({prizes, nowprize})->
    node = document.getElementById 'prize-app'
    papp = JinrouFront.loadPrize()
    pi18n = Index.app.getI18n()

    Promise.all([pi18n, papp]).then ([i18n, app])->
        return unless node.isConnected
        app.place({
            i18n: i18n
            node: node
            initialPrizes: prizes
            nowPrize: nowprize
            prizeUtil: Shared.prize
            onUsePrize: (prize)->
                query = {
                    prize: prize
                }
                new Promise (resolve)->
                    ss.rpc "user.usePrize", query, (result)->
                        resolve result?.error ? null

        }).then (v)->
            if node.isConnected then prize_view = v else v.unmount()
exports.end = ->
    prize_view?.unmount()
    prize_view = null
