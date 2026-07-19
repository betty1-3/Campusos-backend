const express = require("express");

const router = express.Router();

const protect = require("../middlewares/authMiddleware");

const authorizeRoles =
require("../middlewares/roleMiddleware");


const{

    createLeaderboard,
    getLeaderboard,
    updateLeaderboard,
    deleteLeaderboard
    

}=require("../controllers/leaderboardController");



router.post(

    "/",

    protect,

    authorizeRoles(

        "Faculty"

    ),

    createLeaderboard

);


router.get(

    "/",

    getLeaderboard

);


router.put(

    "/:id",

    protect,

    authorizeRoles(

        "Faculty"

    ),

    updateLeaderboard

);

router.delete(

    "/:id",

    protect,

    authorizeRoles(

        "Faculty"

    ),

    deleteLeaderboard

);


module.exports = router;
