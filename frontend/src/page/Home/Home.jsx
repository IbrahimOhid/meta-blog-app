import React from "react";
import Banner from "../../components/Banner/Banner";
import BlogList from "../Blog/BlogList";
import NewsLetter from "../../components/NewsLetter/NewsLetter";

const Home = () => {
  return (
    <div>
      <Banner />
      <BlogList />
      <NewsLetter/>
    </div>
  );
};

export default Home;
