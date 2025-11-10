function Card({ title, children, image, className = '' }) {
  return (
    <div className={`card ${className}`}>
      {image && (
        <div className="card-image">
          <img src={image} alt={title} />
        </div>
      )}
      <div className="card-content">
        {title && <h3 className="card-title">{title}</h3>}
        {children}
      </div>
    </div>
  );
}

export default Card;

// Usage
<Card title="Project 1" image="/project1.jpg">
  <p>This is my awesome project!</p>
  <Button>View Details</Button>
</Card>