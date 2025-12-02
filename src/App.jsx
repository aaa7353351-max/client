import React from "react";
import "./App.css";
import Header from "./components/Header";
import { Routes, Route, useNavigate } from "react-router-dom";
import AllPosts from "./pages/Allposts";
import MyPosts from "./pages/Myposts";

function App({ postService }) {
  const history = useNavigate();

  const onAllPosts = () => {
    history.push("/");
  };
  // const onMyPosts = () => {
  //   history.push(`/${user.userid}`);
  // };

  const onLogout = () => {
    if (window.confirm("로그아웃하시렵니까")) {
      history.push("/");
    }
  };
  return (
    <div className="app">
      <Header
        // userid={user.userid}
        onAllPosts={onAllPosts}
        onLogout={onLogout}
        // onMyPosts={onMyPosts}
      ></Header>
      <Routes>
        (
        <>
          <Route
            exact
            path="/"
            element={<AllPosts postService={postService} />}
          ></Route>
          <Route
            exact
            path="/:userid"
            element={<MyPosts postService={postService} />}
          ></Route>
        </>
        )
      </Routes>
    </div>
  );
}

export default App;
