import './profilecard.css'

const ProfileCard = () => {
  return (
      <div className="profile-card">
      {/* Profile Image */}
      <img
        src= "/WHZ_6003.jpg"
        alt="Profile"
        className="profile-image"
      />

      {/* Intro */}
      <h2 className="profile-name">Taye Matthew ABDULAHI</h2>
      <p className="profile-intro">
        Data Analyst and Software Engineer with a passion for building useful
        solutions.
      </p>

      {/* Skills */}
      <div className="skills-section">
        <div className="skill">
          <img
            src="react.jpg"
            alt="Skill avatar"
            className="skill-avatar"
          />
          <span>React</span>
        </div>

        <div className="skill">
          <img
            src="/tpescript.jpg"
            alt="Skill avatar"
            className="skill-avatar"
          />
          <span>TypeScript</span>
        </div>

        <div className="skill">
          <img
            src="/data.jpg"
            alt="Skill avatar"
            className="skill-avatar"
          />
          <span>Data Analysis</span>
        </div>
      </div>
    </div>
  )
}

export default ProfileCard
