function Gallery() {
  return (
    <section className='gallery-section'>
      <div className='gallery-container'>
        <h1>Fitness Gallery</h1>

        <p className='gallery-text'>
          Explore workout inspiration, healthy lifestyle moments,
          gym training sessions, and fitness transformation journeys
          that motivate people to stay active and consistent.
        </p>

        <div className='gallery-grid'>
          <div className='gallery-card'>
            <img
              src='https://images.unsplash.com/photo-1517836357463-d25dfeac3438'
              alt='gym'
            />
          </div>

          <div className='gallery-card'>
            <img
              src='https://images.unsplash.com/photo-1518611012118-696072aa579a'
              alt='fitness'
            />
          </div>

          <div className='gallery-card'>
            <img
              src='https://images.unsplash.com/photo-1517963879433-6ad2b056d712'
              alt='workout'
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Gallery