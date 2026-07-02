import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import StoryList from "./pages/StoryList";
import AddStory from "./pages/AddStory";
import StoryDetails from "./pages/StoryDetails";
import EditStory from "./pages/EditStory";
import Login from "./pages/Login";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<StoryList />} />
        <Route path="/add-story" element={<AddStory />} />
        <Route path="/story/:id" element={<StoryDetails />} />
        <Route path="/edit-story/:id" element={<EditStory />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
