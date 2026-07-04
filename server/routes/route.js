import express from "express"
import control from "../constrollers/control.js"
import bookcontrol from "../constrollers/bookcontrol.js"
import protectedRoute from "../lib/clodinat.control.js"

const APP = express.Router()

APP.post("/auth/register", control.REGISTER )
APP.post("/auth/login", control.LOGIN )


///

APP.post("/book/register", protectedRoute, bookcontrol.bookRegister)
APP.get("/allbooks", protectedRoute,bookcontrol.getAll )
APP.delete("/:id", protectedRoute, bookcontrol.bookDelete)

export default APP