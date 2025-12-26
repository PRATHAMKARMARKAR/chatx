import Username from "./Username";
import Chat from "./Chat";
import Facilities from "./Facilities";
import Selection from "./Selection";

const Landingpage = () => {
  return (
    <div
      className="main h-screen bg-black w-full bg-cover bg-center"
      style={{ backgroundImage: "url(/your-background.jpg)" }}
    >
      <div
        className="dashboard gap-2 flex h-full w-full 
                      backdrop-blur-md backdrop-saturate-150 
                      bg-white/90 shadow-lg 
                      border border-white/60 
                      rounded-lg p-4 "
      >
        <Facilities />
        <Username />
        <Chat />
      </div>
    </div>
  );
};

export default Landingpage;
