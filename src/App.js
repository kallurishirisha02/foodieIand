import React from "react";
import "./App.css";


const menuList=["Breakfast", "Lunch", "Dinner", "Desserts","Shakes"]
const featuredList=[
  {1:"https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
  {1:"https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
    {1:"https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
      {1:"https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"},
]



function App() {
  return (
    <div className="App">
      {/* Hero Section */}
      <section className="hero">
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/008/660/558/small_2x/organic-food-background-hand-drawn-concept-free-vector.jpg"
          alt="Food Hero"
          className="hero-img"
        />
        <div className="hero-text">
          <h1>Welcome to Foodieland</h1>
          <p>
            Discover recipes, stories, and tips to make your cooking journey
            exciting!
          </p>
          <button>Explore Recipes</button>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Categories</h2>
        <div className="category-grid">
          {menuList.map((cat) => (
            <div key={cat} className="category-card">
              <h3>{cat}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="recipes">
        <h2>Featured Recipes</h2>
        <div className="recipe-grid">
          {featuredList.map((menu) => (
            <div key={menu[0]} className="recipe-card">
              <img
                src={`${menu[1]},${menu[0]}`}
                alt={`Recipe ${menu[0]}`}
              />
              <div>
                <h3>Recipe {menu[0]}</h3>
                <p>A short description of this delicious recipe.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Blog */}
      <section className="blog">
        <h2>From Our Blog</h2>
        <div className="blog-grid">
          {[1, 2].map((post) => (
            <div key={post} className="blog-card">
              <h3>Food Blog {post}</h3>
              <p>
                Tips, stories, and lifestyle inspiration to enjoy food better.
              </p>
              <a href="">Read More →</a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>2025 Foodieland. All rights reserved.</p>
        <p>Made with ❤ serving with heart</p>
      </footer>
    </div>
  );
}

export default App;