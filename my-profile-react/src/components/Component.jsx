function Component() {
  const styles = {
    container: {
      background: 'blue',
      padding: '1rem',
      borderRadius: '8px'
    },
    title: {
      color: 'white',
      fontSize: '1.5rem'
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Title</h2>
    </div>
  );
}