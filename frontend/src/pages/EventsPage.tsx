import EventList from "../components/EventList";
import Header from "../components/Header";
import "../css/Events.css";

const EventsPage = () => {
  return (
    <div className="events-page">
      <Header />
      <h2 className="events-title">Upcoming Events</h2>
      <EventList />
    </div>
  );
};

export default EventsPage;
