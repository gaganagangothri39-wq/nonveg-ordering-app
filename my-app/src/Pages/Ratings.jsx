import "./Ratings.css";

function Ratings() {

  const ratings = JSON.parse(

    localStorage.getItem("ratings")

  ) || [];

  return (

    <div className="ratings-page">

      <h1>
        ⭐ Ratings
      </h1>

      <div className="ratings-grid">

        {ratings.map((item, index) => (

          <div
            className="rating-card"
            key={index}
          >

            <img
              src={item.image}
              alt=""
            />

            <h2>
              {item.name}
            </h2>

            <p>
              ⭐ {item.rating}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Ratings;