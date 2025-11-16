import AlumniCard from "./AluminiCard";
import "../css/Networklist.css";

const dummyAlumni = [
  { name: "John Doe", profession: "Software Engineer", location: "New York", batch: "2015" },
  { name: "Jane Smith", profession: "Marketing Manager", location: "San Francisco", batch: "2017" },
  { name: "Michael Johnson", profession: "Data Scientist", location: "London", batch: "2014" },
  { name: "Emily Davis", profession: "UX Designer", location: "Toronto", batch: "2016" },
];

const NetworkList: React.FC = () => {
  return (
    <div className="network-list">
      {dummyAlumni.map((alumni, index) => (
        <AlumniCard key={index} {...alumni} />
      ))}
    </div>
  );
};

export default NetworkList;
