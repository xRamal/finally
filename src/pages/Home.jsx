import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <section className="home-hero">
      <div className="container home-content">
        <h1>We Rank the Best Courses on the Web.</h1>
        <p>
          "In the history of modern astronomy, there is probably no one greater leap forward than the building and launch of the space telescope."
        </p>
        <div className="search-bar">
          <input type="text" placeholder="Search Courses" />
          <button>Search</button>
        </div>
        <div className="popular-courses">
          <span>Ruby On Rails</span>
          <span>Python</span>
          <span>Marketing</span>
          <span>UI/UX Design</span>
          <span>Android</span>
          <span>Data Science</span>
          <span>Cryptocurrency</span>
        </div>
      </div>
    </section>
  );
};

export default Home;