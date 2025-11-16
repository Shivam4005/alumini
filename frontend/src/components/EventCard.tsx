import { Calendar, MapPin } from "lucide-react";
import "../css/events.css";

interface EventProps {
  title: string;
  date: string;
  location: string;
  description: string;
}

const EventCard: React.FC<EventProps> = ({ title, date, location, description }) => {
  return (
    <div className="event-card">
      <h3 className="event-title">{title}</h3>
      <p className="event-detail"><Calendar className="icon" /> {date}</p>
      <p className="event-detail"><MapPin className="icon" /> {location}</p>
      <p className="event-description">{description}</p>
      <button className="event-btn">Register</button>
    </div>
  );
};

export default EventCard;