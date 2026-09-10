//console.log("Strating Team Simulation...")
document.body.innerHTML += "<h1>Starting Team simulation....</h1>"
//const {team} = require("./team")
//const {roles} = require("./roles")
//const {displayTeamWithRoles} = require("./utils")
import {team} from "./team.js"
import {roles} from "./roles.js"
import {displayTeamWithRoles} from "./utils.js"
let name = prompt("Enter name")
let role = prompt("What do you do?")
team.push(name)
roles.push(role)

displayTeamWithRoles(team , roles)
