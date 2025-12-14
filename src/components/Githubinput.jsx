import React, { useEffect, useState } from "react";
import Githubprofile from "./Githubprofile";
import { toast } from "react-toastify";

function Githubinput() {
  const [username, setUsername] = useState("");
  const [userprofile, setUserProfile] = useState(null);

  const apiurl = import.meta.env.VITE_GITHUB_API;

  const handleSearch = (e) => {
    if (!username.trim()) {
      toast.error("Do not serach with empty username")

    } 
    e.preventDefault();
    fetchUser();
    setUsername("");
  };

  const fetchUser = async () => {
    try {
      const res = await fetch(`${apiurl}/users/${username}`);
      const data = await res.json();
      console.log(data);
      setUserProfile(data);
    } catch (error) {
      toast.error("Fails to fecth user",error)
    }
  };
  useEffect(() => {
    const userprofile = JSON.parse(localStorage.getItem("userprofile"));
    if (userprofile) {
      setUserProfile(userprofile);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("userprofile", JSON.stringify(userprofile));
  }, [userprofile]);

  return (
    <div>
      <form onSubmit={handleSearch} className=" flex gap-2 mt-6">
        <input
          type="text"
          value={username}
          placeholder="Serach by username"
          className="border w-full border-black rounded-2xl text-center px-3 outline duration-150 bg-white/20 py-1.5"
          onChange={(e) => setUsername(e.target.value.toLowerCase())}
        />
        <button
          type="submit"
          className="border rounded-lg text-lg px-2 py-1 bg-indigo-300 hover:bg-indigo-400  hover:translate-y-1 transition-all duration-300 "
        >
          {" "}
          Search
        </button>
      </form>

      <div>{userprofile && <Githubprofile profile={userprofile} />}</div>
    </div>
  );
}

export default Githubinput;
