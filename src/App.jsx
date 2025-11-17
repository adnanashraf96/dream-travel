import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header>
        <h1>My Dream Destinations</h1>
        <p>Exploring the World, One Dream at a Time</p>
      </header>

      {/* About Section */}
      <section className="about">
        <h2>About My Travel Dreams</h2>
        <p>
          I love exploring new places and learning about different cultures.
          Travelling inspires me and helps me understand the beauty of the
          world. I dream of visiting places that I’ve only seen in pictures.
          Every journey teaches me something new.
        </p>
      </section>

      {/* Destinations */}
      <section className="destinations">
        <h2>My Dream Destinations</h2>

        <div className="destination">
          <h3>Tokyo, Japan</h3>
          <p><b>Region:</b> Asia</p>
          <p><b>Main Attraction:</b> Shibuya Crossing</p>
          <p>
            I want to visit Tokyo because of its futuristic technology and rich
            culture. The mix of tradition and modernity fascinates me.
          </p>
        </div>

        <div className="destination">
          <h3>Paris, France</h3>
          <p><b>Region:</b> Europe</p>
          <p><b>Main Attraction:</b> Eiffel Tower</p>
          <p>
            Paris has always been a dream city for me. Its architecture, food,
            and romantic vibe make it incredibly special.
          </p>
        </div>

        <div className="destination">
          <h3>Dubai, UAE</h3>
          <p><b>Region:</b> Middle East</p>
          <p><b>Main Attraction:</b> Burj Khalifa</p>
          <p>
            I want to experience the modern architecture, luxury lifestyle, and desert adventures.
          </p>
        </div>

        <div className="destination">
          <h3>New York, USA</h3>
          <p><b>Region:</b> North America</p>
          <p><b>Main Attraction:</b> Times Square</p>
          <p>
            NYC attracts me because it’s full of energy and creativity. I want to explore its skyscrapers and iconic places.
          </p>
        </div>
      </section>

      {/* Travel Goals */}
      <section className="goals">
        <h2>My Travel Goals</h2>
        <ul>
          <li>Visit all 7 continents</li>
          <li>Try local food in 15 countries</li>
          <li>Learn basic phrases in 5 different languages</li>
        </ul>
      </section>
    </div>
  );
}

export default App;
