import EventCard from "./EventCard";

const EventList = () => {
  const events = [
    {
      title: "Alumni Meet 2025",
      date: "October 10, 2025",
      location: "University Auditorium",
      description:
        "Reconnect with old classmates and network with industry leaders.",
    },
    {
      title: "Alumni Meet 2025",
      date: "October 10, 2025",
      location: "University Auditorium",
      description:
        "Reconnect with old classmates and network with industry leaders.",
    },
    {
      title: "Alumni Meet 2025",
      date: "October 10, 2025",
      location: "University Auditorium",
      description:
        "Reconnect with old classmates and network with industry leaders.",
    },
    {
      title: "Alumni Meet 2025",
      date: "October 10, 2025",
      location: "University Auditorium",
      description:
        "Reconnect with old classmates and network with industry leaders.",
    },
    {
      title: "Tech Career Fair",
      date: "November 5, 2025",
      location: "Innovation Hub",
      description:
        "Meet recruiters, explore job opportunities, and showcase your skills.",
    },
    {
      title: "Tech Career Fair",
      date: "November 5, 2025",
      location: "Innovation Hub",
      description:
        "Meet recruiters, explore job opportunities, and showcase your skills.",
    },
    {
      title: "Tech Career Fair",
      date: "November 5, 2025",
      location: "Innovation Hub",
      description:
        "Meet recruiters, explore job opportunities, and showcase your skills.",
    },
  ];

  return (
    <div className="event-list">
      {events.map((event, idx) => (
        <EventCard key={idx} {...event} />
      ))}
    </div>
  );
};

export default EventList;
