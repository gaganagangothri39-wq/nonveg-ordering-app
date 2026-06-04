const express = require("express");

const router = express.Router();

const User = require("../models/User");


// REGISTER

router.post("/register", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = new User({

      email,
      password

    });

    await user.save();

    res.json({

      success: true,

      message: "User Registered"

    });

  }

  catch (error) {

    res.json({

      success: false,

      message: error.message

    });

  }

});


// LOGIN

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({

      email,
      password

    });

    if (user) {

      res.json({

        success: true,

        message: "Login Success",

        user

      });

    }

    else {

      res.json({

        success: false,

        message: "Invalid Credentials"

      });

    }

  }

  catch (error) {

    res.json({

      success: false,

      message: error.message

    });

  }

});

module.exports = router;