import { FaUserGraduate, FaBriefcase, FaMapMarkerAlt } from "react-icons/fa";
import "../css/Aluminicard.css";

interface AlumniCardProps {
  name: string;
  profession: string;
  location: string;
  batch: string;
  image?: string;
}

const AlumniCard: React.FC<AlumniCardProps> = ({ name, profession, location, batch, image }) => {
  return (
    <div className="alumni-card">
      <img
        src={image || "https://via.placeholder.com/100"}
        alt={name}
        className="alumni-img"
      />
      <h3 className="alumni-name">{name}</h3>
      <p className="alumni-profession"><FaBriefcase /> {profession}</p>
      <p className="alumni-location"><FaMapMarkerAlt /> {location}</p>
      <p className="alumni-batch"><FaUserGraduate /> Batch of {batch}</p>
      <button className="connect-btn">Connect</button>
    </div>
  );
};

export default AlumniCard;
