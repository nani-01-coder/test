import React from 'react';

const projects = [
  {
    title: 'Project One',
    description: 'A brief description of project one.',
    link: '#'
  },
  {
    title: 'Project Two',
    description: 'A brief description of project two.',
    link: '#'
  },
  {
    title: 'Project Three',
    description: 'A brief description of project three.',
    link: '#'
  }
];

function App() {
  return (
    <div className="container">
      <header>
        <h1>John Doe</h1>
        <p>Full Stack Developer</p>
      </header>
      <section className="about">
        <h2>About Me</h2>
        <p>
          Passionate developer with experience in building web applications using modern technologies.
        </p>
      </section>
      <section className="projects">
        <h2>Projects</h2>
        <ul>
          {projects.map((proj) => (
            <li key={proj.title}>
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <a href={proj.link}>View Project</a>
            </li>
          ))}
        </ul>
      </section>
      <footer>
        <p>© {new Date().getFullYear()} John Doe</p>
      </footer>
    </div>
  );
}

export default App;
