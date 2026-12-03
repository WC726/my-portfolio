import './App.css'

function App() {
  const yourName = "Your Name Here";
  const currentYear = 2026;
  const favColor = "purple";

  return (
    <div>
      <h1>Hello, React!</h1>
      <h2>My name is {yourName}</h2>
      <p>I’m learning React in {currentYear}.</p>
      <p>This is my first React component!</p>
      <p style={{color:favColor}}>My favorite color is purple</p>
      <p>Three things I am excited to build with React are:</p>
      <ul>
        <li>Another D&D fan page</li>
        <li>A functioning calendar for my TTRPG Club website</li>
        <li>My actual Capstone project</li>
      </ul>
      <p>My favorite animal is an opossum</p>
      <p><img src="src\assets\Screenshot 2026-08-27 111105.png" alt="Opossum" /></p>
    </div>
  );
}

export default App;