import {Router} from "express";
import{register, Login, addToHistory, getUserHistory} from "../controlers/userLongin.js"

const router=Router();

router.route("/login").post(Login);
router.route("/register").post(register);
router.route("/add_to_activity").post(addToHistory)
router.route("/get_all_activity").get(getUserHistory)

export default router;