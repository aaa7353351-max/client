import React from "react";
import Posts from "../components/Posts";

const AllPosts = ({ postService }) => (
  <Posts postService={postService} addable={true}></Posts>
);

export default AllPosts;
