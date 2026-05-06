import React from "react";
import Layout from "../common/Layout";
import Hero from "../common/Hero";
import FeaturedCategory from "../common/FeaturedCategory";
import FeaturedCourses from "../common/FeaturedCourses";

const Home = () => {
  return (
    <>
      <Layout>
        <Hero />
        <FeaturedCategory />
        <FeaturedCourses />   
      </Layout>
    </>
  );
};

export default Home;
