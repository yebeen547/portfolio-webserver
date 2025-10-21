export default function Projects() {
  const projects = [
    {
      name: 'clerk-app',
      description: 'Next.js와 Clerk를 활용한 로그인/회원가입 프로젝트',
      url: 'https://github.com/yebeen547/clerk-app',
    },
  ]

  return (
    <section className="projects">
      <h1>My Projects</h1>
      <div className="project-grid">
        {projects.map((project, index) => (
          <div className="card" key={index}>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <a href={project.url} target="_blank">
              보러가기
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
