import { useState } from "react";

import { useNavigate } from "react-router-dom";

function AdminLogin() {

const navigate = useNavigate();

const [email, setEmail] =
useState("");

const [password, setPassword] =
useState("");

const handleAdminLogin = () => {

```
if (

  email === "admin@gmail.com"

  &&

  password === "1234"

) {

  localStorage.setItem(

    "admin",

    "true"

  );

  alert("Admin Login Success");

  navigate("/home");

}

else {

  alert("Access Denied ❌");

}
```

};

return (

```
<div
  style={{
    padding: "40px"
  }}
>

  <h1>
    Admin Login
  </h1>

  <input

    type="email"

    placeholder="Enter Email"

    value={email}

    onChange={(e) =>

      setEmail(e.target.value)

    }

  />

  <br />
  <br />

  <input

    type="password"

    placeholder="Enter Password"

    value={password}

    onChange={(e) =>

      setPassword(e.target.value)

    }

  />

  <br />
  <br />

  <button
    onClick={handleAdminLogin}
  >

    Login

  </button>

</div>
```

);

}

export default AdminLogin;
