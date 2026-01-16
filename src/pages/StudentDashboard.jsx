export default function StudentDashboard(){
  const user=JSON.parse(localStorage.getItem("user"));
  return(
    <div style={{padding: 20}}>
         <h2>Student Dashboard</h2>
         <p>
            Welcome, {user?.name}
            </p>
    </div>
  );

}