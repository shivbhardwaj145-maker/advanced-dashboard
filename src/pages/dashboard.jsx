import Card from "../components/Card";

function Dashboard() {
  return (
    <div>

      <div className="grid grid-cols-3 gap-5">

        <Card title="Students" value="1200" />

        <Card title="Attendance" value="92%" />

        <Card title="Assignments" value="35" />

      </div>

    </div>
  );
}

export default Dashboard;