const Game = require('../models/game')

const index = async (req, res) => {
    const allGames = await Game.find()

    res.render('games/index.ejs', {
        games: allGames
    })
}

const showNewForm = (req, res) => {
    res.render('games/new.ejs')
}

module.exports = { index, showNewForm }