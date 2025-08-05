// src/components/Profile.jsx
import { SocialIcon } from "react-social-icons";
import AboutMe from "./AboutMe";
import ProfilePicture from "./ProfilePicture";
import Skills from "./Skills";

function Profile() {
  return (
    <div className="profile-card">
      <ProfilePicture />
      <AboutMe />
      <Skills />
      <div className="button-container">
        <SocialIcon url="https://facebook.com/patigasjohnpaul" />
        <SocialIcon url="https://github.com/johnpaulpatigas" />
        <SocialIcon url="https://open.spotify.com/artist/761WwafKEdGnJdrdDtKFWL" />
        <SocialIcon url="https://youtube.com/@projectvelocitymusic" />
      </div>
    </div>
  );
}

export default Profile;
