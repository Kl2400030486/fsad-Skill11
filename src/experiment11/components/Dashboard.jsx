import { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

const Dashboard = () => {
  const [page, setPage] = useState("");

  return (
    <div>
      <h1>Experiment 11</h1>

      <button onClick={() => setPage("local")}>Local Users</button>
      <button onClick={() => setPage("api")}>Users API</button>
      <button onClick={() => setPage("fake")}>Fake Posts</button>

      <hr />

      {page === "local" && <LocalUserList />}
      {page === "api" && <UserList />}
      {page === "fake" && <FakePostList />}
    </div>
  );
};

export default Dashboard;