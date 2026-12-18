const router = require("express").Router();
const { register, login } = require("../controllers/authController");

router.post("/register", register); // signup counter
router.post("/login", login);       // login counter

module.exports = router;