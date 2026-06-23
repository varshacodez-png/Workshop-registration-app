import { useState } from "react";
import "./App.css";

function App() {

  const [form, setForm] = useState({
    name:"",
    email:"",
    department:"",
    phone:""
  });

  const [participants, setParticipants] = useState([]);
  const [message,setMessage] = useState("");

  const handleChange=(e)=>{
    setForm({...form,[e.target.name]:e.target.value});
  }

  const handleSubmit=(e)=>{
    e.preventDefault();

    if(
      !form.name ||
      !form.email ||
      !form.department ||
      !form.phone
    ){
      setMessage("⚠ Fill all fields");
      return;
    }

    const exists=participants.some(
      p=>p.email===form.email
    );

    if(exists){
      setMessage("❌ Email already registered");
      return;
    }

    setParticipants([...participants,form]);

    setMessage("✅ Registration Successful!");

    setForm({
      name:"",
      email:"",
      department:"",
      phone:""
    });

  }

  return (

<div className="page">

<div className="card">

<h1>🎓 Workshop Registration</h1>

<p className="subtitle">
Register and confirm your participation
</p>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Full Name"
value={form.name}
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="Email Address"
value={form.email}
onChange={handleChange}
/>

<input
type="text"
name="department"
placeholder="Department"
value={form.department}
onChange={handleChange}
/>

<input
type="text"
name="phone"
placeholder="Phone Number"
value={form.phone}
onChange={handleChange}
/>

<button>
Register Now 🚀
</button>

</form>

{
message &&

<p className="message">
{message}
</p>
}

<div className="count">

👥 Total Participants

<h2>
{participants.length}
</h2>

</div>

</div>


<div className="tableBox">

<h2>Participants List</h2>

<table>

<thead>

<tr>

<th>Name</th>
<th>Email</th>
<th>Department</th>
<th>Phone</th>

</tr>

</thead>

<tbody>

{

participants.map((p,index)=>(

<tr key={index}>

<td>{p.name}</td>

<td>{p.email}</td>

<td>{p.department}</td>

<td>{p.phone}</td>

</tr>

))

}

</tbody>

</table>

</div>

</div>

  );
}

export default App;