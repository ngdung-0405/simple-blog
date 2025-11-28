import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Home from "./components/Home";
import About from "./components/About";
import Posts from "./components/Posts/Posts";
import PostLists from "./components/Posts/PostLists";
import Post from "./components/Posts/Post";
import Login from "./components/Login";
import Stats from "./components/Stats";
import NoMatch from "./components/NoMatch";

function AppLayout() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const logOut = () => {
    setUser(null);
    navigate("/");
  };

  return (
    <>
      <nav style={{ margin: 10, padding: 10, borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ padding: 5 }}>
          Home
        </Link>
        <Link to="/posts" style={{ padding: 5 }}>
          Posts
        </Link>
        <Link to="/about" style={{ padding: 5 }}>
          About
        </Link>
        <span> | </span>
        {!user ? (
          <Link to="/login" style={{ padding: 5 }}>
            Login
          </Link>
        ) : (
          <>
            <Link to="/stats" style={{ padding: 5 }}>
              Stats
            </Link>
            <span
              onClick={logOut}
              style={{ padding: 5, cursor: "pointer", color: "red" }}
            >
              Logout
            </span>
          </>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/stats" element={<Stats user={user} />} />

        <Route path="/posts" element={<Posts />}>
          <Route index element={<PostLists />} />
          <Route path=":slug" element={<Post />} />
        </Route>

        <Route path="*" element={<NoMatch />} />
      </Routes>
    </>
  );
}

export default AppLayout;
