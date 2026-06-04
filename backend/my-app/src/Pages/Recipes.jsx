import "./Recipes.css";

function Recipes() {

  const recipes = [

    {
      id: 1,
      name: "Chicken Biryani",
      price: 280,
      image:
        "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a",
      description:
        "Spicy chicken biryani with basmati rice."
    },

    {
      id: 2,
      name: "Mutton Biryani",
      price: 360,
      image:
        "https://images.unsplash.com/photo-1563379091339-03246963d29a",
      description:
        "Delicious mutton biryani with rich masala."
    },

    {
      id: 3,
      name: "Fish Fry",
      price: 250,
      image:
        "https://images.unsplash.com/photo-1544025162-d76694265947",
      description:
        "Crispy spicy fish fry with lemon."
    },

    {
      id: 4,
      name: "Chicken Fry",
      price: 220,
      image:
        "https://images.unsplash.com/photo-1604503468506-a8da13d82791",
      description:
        "Hot and crispy chicken fry."
    },

    {
      id: 5,
      name: "Prawns Fry",
      price: 300,
      image:
        "https://images.unsplash.com/photo-1562967916-eb82221dfb92",
      description:
        "Fresh prawns cooked with spicy masala."
    },

    {
      id: 6,
      name: "Grilled Chicken",
      price: 350,
      image:
        "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b",
      description:
        "Juicy grilled chicken with herbs."
    },

    {
      id: 7,
      name: "Chicken Kebab",
      price: 260,
      image:
        "https://images.unsplash.com/photo-1529042410759-befb1204b468",
      description:
        "Soft and smoky chicken kebab."
    },

    {
      id: 8,
      name: "Egg Curry",
      price: 180,
      image:
        "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d",
      description:
        "Boiled eggs in spicy curry gravy."
    },

    {
      id: 9,
      name: "Fish Curry",
      price: 290,
      image:
        "https://images.unsplash.com/photo-1625943555419-56a2cb596640",
      description:
        "Traditional fish curry with spices."
    },

    {
      id: 10,
      name: "Mutton Fry",
      price: 320,
      image:
        "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd",
      description:
        "Tender mutton fry with pepper masala."
    }

  ];

  return (

    <div className="recipes-page">

      <h1 className="title">
        🍗 NonVeg Recipes
      </h1>

      <div className="recipes-grid">

        {recipes.map((recipe) => (

          <div
            className="recipe-card"
            key={recipe.id}
          >

            <img
              src={recipe.image}
              alt={recipe.name}
            />

            <div className="recipe-content">

              <h2>{recipe.name}</h2>

              <p>{recipe.description}</p>

              <h3>₹{recipe.price}</h3>

              <button>
                Order Now 🍽️
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Recipes;