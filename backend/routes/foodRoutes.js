const express = require("express");

const router = express.Router();

const Food = require("../models/Food");

// GET ALL FOODS

router.get("/", async (req, res) => {

try {

```
const foods = await Food.find();

res.json(foods);
```

}

catch (error) {

```
res.json({

  success: false,

  message: error.message

});
```

}

});

// ADD FOOD

router.post("/add", async (req, res) => {

try {

```
const newFood = new Food(req.body);

await newFood.save();

res.json({

  success: true,

  message: "Food Added Successfully"

});
```

}

catch (error) {

```
res.json({

  success: false,

  message: error.message

});
```

}

});

module.exports = router;
