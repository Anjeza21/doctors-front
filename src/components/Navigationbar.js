import React from "react";
import { Link } from "react-router-dom";
import "./navigation.css";
function Navigation() {
return (
<nav>
<ul>
<li>
<Link to="/">Home</Link>
</li>
<li>
<Link to="/departments">Doctors</Link>
</li>
<li>
< Link to="/appointment">Appointment</Link>
</li>
<li>
<Link to="/myvisits">MyVisits</Link>
</li>
<li>
<Link to="/login/singup">Logout</Link>
</li>

</ul>
</nav>
);
}
export default Navigation;
