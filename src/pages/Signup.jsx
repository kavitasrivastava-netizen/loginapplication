import { useState } from "react";
import { useNavigate, Link} from "react-router-dom";

export default function Signup(){
     const [name, setName] = useState("");
     const [email, setEmail] = useState("");
     const [password, setPassword] =useState("");
     const [role, setRole] =useState("");
     const navigate=useNavigate();

     async function handleSignup(e) 
     {
        e.preventDefault();
        const res=await fetch("http://localhost:5000/api/auth/signup", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({name, email, password, role})
        });

        const data=await res.json();

        if(!res.ok){
            return alert(data.message);
        }
        alert("Siginup Success");
        navigate("/");
    }
    
     return (
    <div style={{ padding: 20 }}>
      <h2>Signup</h2>
      <form onSubmit={handleSignup}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /><br /><br />
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} /><br /><br />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
        <br /><br />

        <button type="submit">Signup</button>
      </form>

      <p>
        Already registered? <Link to="/">Login</Link>
      </p>
    </div>
  );
}
