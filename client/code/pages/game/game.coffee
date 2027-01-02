this_room_id=null

socket_ids=[]

this_rule=null  # ルールオブジェクトがある
enter_result=null #enter
# when set, function to reload the game.
reload_room = null

# GameStartControlのインスタンス
game_start_control = null
# GameViewのインスタンス
game_view = null


exports.start=(roomid)->
    node = document.getElementById "game-app"
    current = -> node?.isConnected
    this_rule=null
    my_player_id=null
    this_room_id=null
    # it's very bad but it's temporal!
    getjobinfo = null
    newgamebutton = null

    # ゲーム用コンポーネントを生成
    Promise.all([
        JinrouFront.loadGameView(),
        JinrouFront.loadDialog(),
        Index.app.getI18n(),
        Index.app.getApplicationConfig()
    ])
        .then(([gv, dialog, i18n, appConfig])->
            return unless current()
            getenter=(result)->
                return unless current()
                if result.error?
                    # エラー
                    dialog.showErrorDialog {
                        modal: true
                        message: String result.error
                    }
                    return
                else if result.require?
                    if result.require=="password"
                        #パスワード入力
                        dialog.showPromptDialog({
                            modal: true
                            title: i18n.t "game_client:room.enterPasswordDialog.title"
                            message: i18n.t "game_client:room.enterPasswordDialog.message"
                            ok: i18n.t "game_client:room.enterPasswordDialog.ok"
                            cancel: i18n.t "game_client:room.enterPasswordDialog.cancel"
                            password: true
                            autocomplete: "off"
                        }).then (pass)->
                            return unless current()
                            unless pass
                                Index.app.showUrl "/rooms"
                                return
                            ss.rpc "game.rooms.enter", roomid,pass,getenter
                            sessionStorage.roompassword = pass
                    return
                enter_result=result
                this_room_id=roomid
                ss.rpc "game.rooms.oneRoom", roomid,(room)-> initroom [gv, dialog, i18n], room
            game_view = gv.place {
                i18n: i18n
                roomid: roomid
                node: node
                rules: Shared.game.new_rules
                categories: Shared.game.categoryList
                jobs: Shared.game.jobs
                reportForm: appConfig.reportForm
                shareButton: appConfig.shareButton
                teamColors: Shared.game.makeTeamColors()
                onSpeak: (query)->
                    ss.rpc "game.game.speak", roomid, query, (result)->
                        if result?
                            dialog.showErrorDialog {
                                modal: true
                                message: String result
                            }
                onRefuseRevival: ()->
                    # 蘇生辞退ボタン
                    new Promise (resolve, reject)->
                        ss.rpc "game.game.norevive", roomid, (result)->
                            if result?
                                reject result
                            else
                                resolve()
                onJobQuery:(query)->
                    # Job query
                    new Promise (resolve)->
                        ss.rpc "game.game.job", roomid, query, (result)->
                            if result?.error?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result.error
                                }
                            else
                                getjobinfo result
                            resolve()
                onWillChange:(will)->
                    # User's will is updated
                    ss.rpc "game.game.will", roomid, will, (result)->
                        if result?
                            dialog.showErrorDialog {
                                modal: true
                                message: String result
                            }
                        else
                            return unless current()
                            # will is successfully updated
                            # TODO: better update function?
                            game_view.store.update {
                                roleInfo: Object.assign {
                                }, game_view.store.roleInfo, {
                                    will: will
                                }
                            }
                onReportFormSubmit:(query)->
                    query.room = roomid
                    query.userAgent = navigator.userAgent
                    ss.rpc "app.reportForm", query, (result)->
                        console.log result
                roomControlHandlers:
                    join: (user)->
                        processJoin = ->
                            ss.rpc "game.rooms.join", roomid, user, (result)->
                                if result?.require == "login"
                                    # ログインが必要
                                    dialog.showLoginDialog({
                                        modal: true
                                        login: Index.app.loginPromise
                                    }).then (loggedin)->
                                        if loggedin && Index.app.userid()
                                            processJoin()
                                else if result?.error?
                                    dialog.showErrorDialog {
                                        modal: true
                                        message: String result.error
                                    }
                                else if result?.tip?
                                    # To show player who he is.
                                    dialog.showMessageDialog {
                                        modal: false
                                        title: result.title
                                        message: String result.tip
                                        ok: i18n.t 'common:messageDialog.close'
                                    }
                                    Index.app.refresh()
                                else
                                    # succeeded to login
                                    Index.app.refresh()
                        processJoin()
                    unjoin: ()->
                        # 脱退
                        processUnjoin = (quitThemeRoom)->
                            ss.rpc "game.rooms.unjoin", roomid,quitThemeRoom,(result)->
                                if result?.confirm == "quitThemeRoom"
                                    dialog.showConfirmDialog({
                                        modal: true,
                                        title: i18n.t 'game_client:room.unjoinThemeRoomDialog.title'
                                        message: i18n.t 'game_client:room.unjoinThemeRoomDialog.message'
                                        yes: i18n.t 'game_client:room.unjoinThemeRoomDialog.quit'
                                        no: i18n.t 'game_client:room.unjoinThemeRoomDialog.stay'
                                    }).then (res)->
                                        if res
                                            processUnjoin(true)
                                    return
                                if result?
                                    dialog.showErrorDialog {
                                        modal: true
                                        message: String result
                                    }
                                    return
                                Index.app.refresh()
                        processUnjoin(false)
                    ready: ()->
                        ss.rpc "game.rooms.ready", roomid,(result)->
                            if result?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result
                                }
                    helper: (idornull)->
                        ss.rpc "game.rooms.helper",roomid, idornull, (result)->
                            if result?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result
                                }
                    openGameStart: ->
                        newgamebutton()
                    kick: (obj)->
                        id = obj.id
                        noentry = obj.noentry
                        ss.rpc "game.rooms.kick", roomid, id, noentry, (result)->
                            if result?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result
                                }
                    kickRemove: (users)->
                        ss.rpc "game.rooms.cancelban", roomid, users, (result)->
                            if result?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result
                                }
                    resetReady: ->
                        ss.rpc "game.rooms.unreadyall",roomid,(result)->
                            if result?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result
                                }
                    discard: ->
                        ss.rpc "game.rooms.del", roomid,(result)->
                            if result?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result
                                }
                    newRoom: ->
                        # Make a new room with same settings button
                        unless this_rule?
                            return
                        # ルールを保存
                        localStorage.savedRule=JSON.stringify this_rule.rule
                        # savedJobs is for backward compatibility
                        localStorage.savedJobs=JSON.stringify this_rule.jobscount
                        #Index.app.showUrl "/newroom"
                        # 新しいタブで開く
                        a=document.createElement "a"
                        a.href="/newroom"
                        a.target="_blank"
                        a.style.display = "none"
                        a.hidden = true
                        document.body.appendChild a
                        a.click()
                        document.body.removeChild a
            }
            ss.rpc "game.rooms.enter", roomid,sessionStorage.roompassword ? null,getenter
        )

    initroom=([gv, dialog, i18n], room)->
        return unless current()
        unless room?
            # show an error that such room does not exist.
            dialog.showErrorDialog({
                modal: true
                message: i18n.t "game_client:room.roomDoesNotExist"
            }).then ()-> Index.app.showUrl "/rooms"
            return
        game_view?.store.update {
            roomName: room.name
            roomDetails:
                locked: !!room.password
                blind: room.blind
                theme: if room.theme then (room.themeFullName || i18n.t "game_client:roominfo.themeRemoved") else null
                comment: room.comment
                capacity: room.number
        }
        # 今までのログを送ってもらう
        this_openjob_flag=false
        # 终局公告和房间 refresh 走不同频道。收到公告即可直接取本人的终局资料，
        # 不必等重新进房。判胜后不再接受计票前生成的行动或历史回包。
        finished = false
        hasEndLog = false
        isEndLog = (msg)-> msg.mode == "nextturn" && msg.finished
        finishRoom = (hasLogs = false)->
            return if finished
            finished = true
            reload_room() unless hasLogs
        # 职业情報をもらった
        getjobinfo=(obj)->
            return false unless current() && obj?.id==this_room_id
            return false if finished && !obj.game?.finished
            # 只在已显示的对局转入终局时播放。历史记录和重连也能带有终局公告。
            ending = obj.game.ending if obj.game?.finished && !game_view.store.gameInfo.finished
            finishRoom(obj.logs?) if obj.game?.finished
            waiting = room.mode == "waiting" && !finished
            my_player_id=obj.playerid
            # Prepare icons of players
            player_icons = {}
            if waiting
                # 開始前のユーザー一覧はroomから取得する
                for pl in room.players
                    if pl.icon
                        player_icons[pl.userid] = pl.icon
            else if obj.game?.players?
                for pl in obj.game.players
                    if pl.icon
                        player_icons[pl.id] = pl.icon

            # Give info to the GameView component.
            game_view?.store.update {
                selfId: obj.playerid ? null
                # 终局和无限时夜晚都需要清除上个阶段的倒计时。
                timer: if finished || (obj.game?.phase == "night" && obj.game.rule?.night == 0)
                    {enabled:false, name:"", target:0}
                roleInfo:
                    if obj.jobname?
                        {
                            # The server sends the complete set for this phase, including
                            # daytime skills, optional actions and the vote.
                            forms: obj.forms ? []
                            hasVoted: obj.hasVoted
                            jobname: obj.jobname
                            dead: obj.dead
                            desc: obj.desc
                            speak: obj.speak
                            will: obj.will
                            win: obj.winner
                            myteam: obj.myteam
                            quantumwerewolf_number: obj.quantumwerewolf_number
                            supporting: obj.supporting
                            wolves: obj.wolves
                            peers: obj.peers
                            madpeers: obj.madpeers
                            foxes: obj.foxes
                            nobles: obj.nobles
                            queens: obj.queens
                            spy2s: obj.spy2s
                            friends: obj.friends
                            stalking: obj.stalking
                            cultmembers: obj.cultmembers
                            vampires: obj.vampires
                            dogOwner: obj.dogOwner
                            twins: obj.twins
                            myfans: obj.myfans
                            fanof: obj.fanof
                            ravens: obj.ravens
                            hooligans: obj.hooligans
                            draculas: obj.draculas
                            draculaBitten: obj.draculaBitten
                            absolutewolves: obj.absolutewolves
                            santaclauses: obj.santaclauses
                            listenerNumber: obj.listenerNumber
                            loreleis: obj.loreleis
                            gamblerStock: obj.gamblerStock
                            kamiCount: obj.kamiCount
                            heroStatus: obj.heroStatus
                            bonds: obj.bonds
                            targets: obj.targets
                            enemies: obj.enemies
                            spaceWerewolfImposters: obj.spaceWerewolfImposters
                        }
                    else
                        null
                gameInfo:
                    if obj.game?
                        {
                            day: obj.game.day
                            night: obj.game.night
                            phase: obj.game.phase
                            finished: obj.game.finished
                            status: if waiting
                                "waiting"
                            else if room.mode == "end" || obj.game.finished
                                "finished"
                            else
                                "playing"
                            watchspeak: obj.game.watchspeak
                        }
                    else
                        undefined
                rule:
                    if obj.game?.rule?
                        {
                            casting: obj.game.rule.jobrule
                            jobNumbers: convertToJobNumbers obj.game.jobscount
                            excludedJobs: excludedJobs obj.game.rule
                            rules: new Map Object.entries obj.game.rule
                        }
                    else
                        undefined
                roomControls:
                    if waiting
                        {
                            type: 'prelude'
                            owner: room.owner.userid == Index.app.userid()
                            joined: Boolean enter_result?.joined
                            old: room.old
                            blind: !!room.blind
                            theme: room.theme? && !!room.theme
                        }
                    else if obj.game?.finished
                        {
                            type: 'postlude'
                        }
                    else if obj.game?.rule?.jobrule == "特殊规则.Endless黑暗火锅" && !obj.jobname?
                        # join the game button can be shown when endless
                        {
                            type: 'endless'
                            joined: false
                            blind: !!room.blind
                        }
                    else
                        null
                icons: player_icons
            }

            if game=obj.game
                if game.players
                    formplayers game.players
                    this_rule=
                        jobscount:game.jobscount
                        rule:game.rule
                if ending?
                    game_view.store.reports.finish {
                        id: "ending"
                        kind: "ending"
                        day: game.day
                        outcome: ending
                    }
            if obj.openjob_flag==true && this_openjob_flag==false
                # 状況がかわったのでリフレッシュすべき
                this_openjob_flag=true
                unless obj.logs? || finished
                    # ログをもらってない場合はもらいたい
                    reload_room()
            true
        sentlog=(result, retry)->
            # 限流时 RPC 返回空值。刚结束时，历史记录也可能还没写入终局公告。
            return retry() unless result?
            if result.error?
                dialog.showErrorDialog {
                    modal: true
                    message: String result.error
                }
            else
                # getlog 先生成玩家状态，再异步查询记录。重连时可能正好跨过判胜。
                recorded = result.logs.some isEndLog
                finishRoom(true) if recorded && result.id == roomid
                return retry() unless getjobinfo result
                # 先显示胜负，保留已收到的实时公告，等记录写入后再整体替换。
                return retry() if hasEndLog && !recorded
                hasEndLog = recorded
                game_view.runInAction ()->
                    game_view.store.logs.initializeLogs result.logs
                    gettimer parseInt(result.timer),result.timer_mode if !finished && result.timer?
        logRequest = 0
        reload_room = (mayRetry = true)->
            request = ++logRequest
            active = -> current() && request == logRequest
            ss.rpc "game.game.getlog", roomid, (result)->
                return unless active()
                sentlog result, ->
                    # 越过服务端 500ms 的限流窗口，只补取一次。重连或离开房间后作废。
                    if mayRetry
                        setTimeout (-> reload_room(false) if active()), 650
                    else if finished && !game_view.store.gameInfo.finished
                        dialog.showConfirmDialog({
                            modal: true
                            title: i18n.t "game_client:room.resultRetry.title"
                            message: i18n.t "game_client:room.resultRetry.message"
                            yes: i18n.t "game_client:room.resultRetry.yes"
                            no: i18n.t "game_client:room.resultRetry.no"
                        }).then (accepted)->
                            reload_room() if accepted && active() && !game_view.store.gameInfo.finished
        reload_room()
        # 新しいゲーム
        newgamebutton = ->
            # GameStartControlコンポーネントを設置
            target = document.getElementById "gamestart-app"
            if target.dataset.open == "open"
                # it's already open!
                return
            target.dataset.open = "open"
            Promise.all([
                Index.app.getI18n()
                JinrouFront.loadGameStartControl()
            ])
                .then(([i18n, gsc])=>
                    return unless current()
                    # casting情報を用意
                    castings = getLabeledGroupsOfJobrules()
                    game_start_control = gsc.place {
                        i18n: i18n
                        node: target
                        castings: castings
                        roles: Shared.game.jobs
                        categories: Shared.game.categoryList
                        rules: Shared.game.new_rules
                        # XXX ad-hoc!
                        initialCasting: castings[0].items[0].value
                        onStart: (query)->
                            console.log 'newquery', query
                            ss.rpc "game.game.gameStart", roomid, query, (result)->
                                if result?
                                    Promise.all([
                                        JinrouFront.loadDialog()
                                        Index.app.getI18n()
                                    ])
                                        .then ([d, i18n])->
                                            errorMessage = switch result.errorType
                                                when "invalid"
                                                    ruleName = i18n.t "rules:rule.#{result.rule}.name"
                                                    i18n.t "game_client:gamestart.error.ruleInvalid", {name: ruleName}
                                                when "tooSmall"
                                                    ruleName = i18n.t "rules:rule.#{result.rule}.name"
                                                    i18n.t "game_client:gamestart.error.ruleTooSmall", {name: ruleName}
                                                else
                                                    String result

                                            d.showMessageDialog {
                                                modal: true
                                                title: i18n.t 'common:error.error'
                                                message: errorMessage
                                                ok: i18n.t 'common:messageDialog.close'
                                            }
                                else
                                    game_start_control.store.setConsumed()
                                    game_start_control.unmount()
                    }
                    game_start_control.store.setPlayersNumber room.players.filter((x)->x.mode=="player").length
                ).catch((err)->
                    console.error err)

        if room.mode=="waiting"
            game_view.store.resetPlayers room.players.map convertRoomPlayerToPlayerInfo

        userid=Index.app.userid()
        #========================================

        # 誰かが参加した!!!!
        socket_ids.push Index.socket.on "join","room#{roomid}",(msg,channel)->
            room.players.push msg
            forminfo()
            game_view.store.addPlayer convertRoomPlayerToPlayerInfo msg
        # 誰かが出て行った!!!
        socket_ids.push Index.socket.on "unjoin","room#{roomid}",(msg,channel)->
            room.players=room.players.filter (x)->x.userid!=msg
            forminfo()
            game_view.store.removePlayer msg
        # kickされた
        socket_ids.push Index.socket.on "kicked",null,(msg,channel)->
            if msg.id==roomid
                Index.app.refresh()
        # 準備
        socket_ids.push Index.socket.on "ready","room#{roomid}",(msg,channel)->
            for pl in room.players
                if pl.userid==msg.userid
                    pl.start=msg.start
                    game_view.store.updatePlayer msg.userid, {
                        flags: getPlayerInfoFlags msg.start, pl.mode
                    }
        socket_ids.push Index.socket.on "unreadyall","room#{roomid}",(msg,channel)->
            # TODO
            game_view.runInAction ()->
                for pl in room.players
                    if pl.start
                        pl.start=false
                        game_view.store.updatePlayer pl.userid, {
                            flags: getPlayerInfoFlags false, pl.mode
                        }
        socket_ids.push Index.socket.on "mode","room#{roomid}",(msg,channel)->
            for pl in room.players
                if pl.userid==msg.userid
                    pl.mode=msg.mode
                    forminfo()
                    game_view.store.updatePlayer msg.userid, {
                        flags: getPlayerInfoFlags pl.start, msg.mode
                    }

        # ログが流れてきた!!!
        socket_ids.push Index.socket.on "log",null,(msg,channel)->
            #if channel=="room#{roomid}" || channel.indexOf("room#{roomid}_")==0 || channel==Index.app.userid()
            if current() && msg.roomid==roomid
                # この部屋へのログ
                if isEndLog msg
                    return if hasEndLog
                    hasEndLog = true
                    finishRoom()
                getlog msg
        socket_ids.push Index.socket.on "settlement","room#{roomid}",(msg)->
            if current() && msg.roomid==roomid
                game_view?.store.reports.finish msg
        # 職情報を教えてもらった!!!
        socket_ids.push Index.socket.on "getjob",null,(msg,channel)->
            if channel=="room#{roomid}" || channel.indexOf("room#{roomid}_")==0 || channel==Index.app.userid()
                getjobinfo msg
        # 更新したほうがいい
        socket_ids.push Index.socket.on "refresh",null,(msg,channel)->
            if current() && msg.id==roomid && !finished
                ss.rpc "game.rooms.enter", roomid,sessionStorage.roompassword ? null,(result)->
                    reload_room() if current() && !finished
                ss.rpc "game.rooms.oneRoom", roomid,(r)->
                    room = r if current() && !finished && r?.id == roomid
        # 投票表单オープン
        socket_ids.push Index.socket.on "voteform",null,(msg,channel)->
            if channel=="room#{roomid}" || channel.indexOf("room#{roomid}_")==0 || channel==Index.app.userid()
                # TODO remove this message?
                console.log "voteform", msg
        # 残り時間
        socket_ids.push Index.socket.on "time",null,(msg,channel)->
            return if finished
            if channel=="room#{roomid}" || channel.indexOf("room#{roomid}_")==0 || channel==Index.app.userid()
                gettimer parseInt(msg.time),msg.mode

        # show TO BAN list to players
        socket_ids.push Index.socket.on 'punishalert',null,(msg,channel)->
            if msg.id==roomid && my_player_id? && (my_player_id in msg.voters)
                dialog.showSuddenDeathPunishDialog({
                    time: msg.time
                    options: msg.userlist.map (user)-> {
                        id: user.userid
                        label: user.name
                    }
                }).then (banIDs)->
                    unless banIDs?
                        return
                    ss.rpc "game.rooms.suddenDeathPunish", roomid, banIDs, (result)->
                        if result?
                            if result.error?
                                dialog.showErrorDialog {
                                    modal: true
                                    message: String result.error
                                }
                                return
                            console.log result
                            return
        # show result. reported as disturbing, so only show result in console.
        socket_ids.push Index.socket.on 'punishresult',null,(msg,channel)->
            if msg.id==roomid
                # Index.util.message "猝死惩罚",msg.name+" 由于猝死被禁止加入游戏。"
                console.log "room:",msg.id,msg
        # プレイヤー一覧の情報を開始フォームに反映
        forminfo=()->
            # TODO: same logic appears twice
            number = room.players.filter((x)->x.mode=="player").length
            game_start_control?.store.setPlayersNumber number

    #ログをもらった
    getlog=(log)->
        game_view?.store.addLog log

    formplayers=(players)-> #jobflg: 1:生存の人 2:死人
        game_view?.store.resetPlayers players.map convertGamePlayerToPlayerInfo

    # タイマー情報をもらった
    gettimer=(msg,mode)->
        remain_time=parseInt msg
        # for new frontend
        game_view?.store.update {
            timer: {
                enabled: true
                name: mode
                target: Date.now() + remain_time * 1000
            }
        }



exports.end=->
    # unmount react components.
    game_start_control?.unmount()
    game_view?.unmount()
    game_view = game_start_control = reload_room = enter_result = null
    alloff socket_ids...
    socket_ids = []
    return unless this_room_id?
    ss.rpc "game.rooms.exit", this_room_id,(result)->
        if result?
            # error
            console.error result
            return
    this_room_id = null

exports.reconnect=->
    if reload_room?
        console.log "reloading"
        reload_room()

#ソケットを全部off
alloff= (ids...)->
    ids.forEach (x)->
        Index.socket.off x

# Shared.game.jobrulesをLabeledGroup<CastingDefinition>に変換
getLabeledGroupsOfJobrules = ()->
    f = (arr, prefix)->
        result =
            for obj in arr
                if Array.isArray obj.rule
                    {
                        type: 'group'
                        label: [prefix..., obj.name].join '.'
                        items: f obj.rule, [prefix..., obj.name]
                    }
                else
                    {
                        type: 'item'
                        value:
                            id: [prefix..., obj.name].join '.'
                            roleSelect: false
                            preset: obj.rule
                            suggestedOptions: convertSuggestedOption obj.suggestedOption
                            suggestedPlayersNumber:
                                if obj.minNumber?
                                    {
                                        min: obj.minNumber
                                    }
                                else
                                    undefined

                    }
        return result
    res = f Shared.game.jobrules, []
    # 特殊配役を追加
    res.push {
        type: 'group'
        label: '特殊规则'
        items: [
            {
                type: 'item'
                value:
                    id: '特殊规则.自由配置'
                    roleSelect: true
            }
            {
                type: 'item'
                value:
                    id: '特殊规则.黑暗火锅'
                    roleSelect: false
                    noShow: true
            }
            {
                type: 'item'
                value:
                    id: '特殊规则.手调黑暗火锅'
                    roleSelect: true
                    roleExclusion: true
                    noFill: true
                    category: true
            }
            {
                type: 'item'
                value:
                    id: '特殊规则.easyYaminabe'
                    roleSelect: false
                    preset: Shared.game.normal1
            }
            {
                type: 'item'
                value:
                    id: '特殊规则.量子人狼'
                    roleSelect: false
                    preset: Shared.game.getrulefunc "内部利用.量子人狼"
                    suggestedOptions:
                        night:
                            type: 'range'
                            max: 60
                        scapegoat:
                            type: 'string'
                            value: 'off'
                            must: true
            }
            {
                type: 'item'
                value:
                    id: '特殊规则.Endless黑暗火锅'
                    roleSelect: false
                    noShow: true
            }
        ]
    }
    res
# Convert suggestedOption to OptionSuggestion.
convertSuggestedOption = (obj)->
    result = {}
    for key, value of obj
        if 'string' == typeof value
            result[key] =
                type: 'string'
                value: value
        else
            result[key] = value
    return result
excludedJobs = (rule) ->
    return [] unless rule.jobrule == "特殊规则.手调黑暗火锅" && rule._jobquery?
    Shared.game.jobs.filter (job) ->
        flag = rule._jobquery["job_use_#{job}"]
        flag? && flag != "on"

# Convert jobsCount from server to jobNumbers.
# Namely remove role name info.
convertToJobNumbers = (obj) ->
    result = {}
    for key, value of obj
        result[key] = obj[key].number
    result
# Convert game.players to PlayerInfo
convertGamePlayerToPlayerInfo = (pl) ->
    {
        id: pl.id
        realid: pl.realid || null
        anonymous: !pl.realid
        name: pl.name
        dead: pl.dead
        icon: pl.icon || null
        winner: pl.winner
        winnerTeam: pl.winnerTeam
        jobname: pl.jobname ? pl.originalJobname ? null
        jobHistory: pl.originalJobname ? null
        flags: if pl.norevive then ['norevive'] else []
    }
# Convert room.players to PlayerInfo
convertRoomPlayerToPlayerInfo = (pl) ->
    {
        id: pl.userid
        realid: pl.realid || null
        anonymous: !pl.realid
        name: pl.name
        dead: false
        icon: pl.icon || null
        winner: null
        jobname: null
        flags: getPlayerInfoFlags pl.start, pl.mode
    }
# get flags from ready and mode.
getPlayerInfoFlags = (ready, mode) ->
    flags = []
    if mode == 'gm'
        flags.push 'gm'
    else if /^helper_/.test mode
        flags.push 'helper'
    if ready
        flags.push 'ready'
    flags
