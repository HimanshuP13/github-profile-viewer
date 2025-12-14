import React, { useEffect, useState } from "react";
import Repocard from "./Repocard";

function Githubprofile({ profile }) {
  const [isActive, setIsActive] = useState("profile");
  const [publicrepos, setPublicrepos] = useState([]);
  const [currentpage, setcurrentPage] = useState(1);
  const [totalpage, setTotalPage] = useState(1);
  const [allrepos, setAllRepos] = useState([]);

  const apiurl = import.meta.env.VITE_GITHUB_API;

  const fetchrepo = async () => {
    try {
      const res = await fetch(`${apiurl}/users/${profile.login}/repos`);
      const data = await res.json();
      setAllRepos(data);
      setcurrentPage(1);
      setPublicrepos(data.slice(0, 6));
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    const repos = localStorage.getItem("publicrepos");
    if (repos) {
      setPublicrepos(JSON.parse(repos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("publicrepos", JSON.stringify(publicrepos));
  }, [publicrepos]);

  useEffect(() => {
    if (isActive === "publicrepo" && profile?.login) {
      fetchrepo();
    }
  }, [isActive]);

  const handlenext = () => {
    setcurrentPage((prev) => (prev < totalpage ? prev + 1 : 1));
  };

  const handleprev = () => {
    setcurrentPage((prev) => (prev > 1 ? prev - 1 : prev));
  };

  useEffect(() => {
    setTotalPage(Math.ceil(allrepos.length / 6));
    const startindex = (currentpage - 1) * 6;
    setPublicrepos(allrepos.slice(startindex, startindex + 6));
  }, [currentpage, allrepos]);

  return (
    <div className="border border-black bg-yellow-100 mt-10 w-full">
      <h3 className="font-bold text-xl text-center mb-8 mt-2">
        Github details
      </h3>

      <div className="flex gap-2 justify-center">
        <button
          className={`border  px-2 py-1 rounded-lg cursor-pointer text-lg font-semibold ${
            isActive === "profile" ? "bg-blue-300" : "bg-gray-200"
          }`}
          onClick={() => setIsActive("profile")}
        >
          Profile
        </button>
        <button
          className={`border  px-2 py-1 rounded-lg cursor-pointer text-lg font-semibold  ${
            isActive === "publicrepo" ? "bg-blue-300" : "bg-gray-200"
          }`}
          onClick={() => setIsActive("publicrepo")}
        >
          {profile.name} Public repo
        </button>
      </div>

      <div className="flex flex-col sm:flex-row gap-8 mt-4">
        <div className="flex gap-4 flex-col px-2 py-2">
          <img
            src={profile.avatar_url}
            alt="User avatar"
            className="h-64 w-64 ring-2-teal rounded-full"
          />
          <h4 className="font-bold text-xl ml-6">{profile.name}</h4>
        </div>

        <div className="flex-1 mx-2">
          {isActive === "profile" && (
            <div className="flex flex-col justify-center alignItems-center gap-2 ">
              <p className="line-clamp-2  ">
                {" "}
                <b className="text-lg">About</b> :{" "}
                {profile.bio || "No bio available"}
              </p>
              <div className="flex gap-4 ">
                <h4>
                  {" "}
                  <b>Followers </b> : {profile.followers}
                </h4>
                <h4>
                  <b>Following</b> : {profile.following}
                </h4>
              </div>
              {profile.blog && (
                <p>
                  <b>Portfolio :</b>{" "}
                  <a
                    href={
                      profile.blog.startsWith("http")
                        ? profile.blog
                        : `https://${profile.blog}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    {profile.blog}
                  </a>
                </p>
              )}

              <button
                className="border border-black rounded-lg text-lg px-2 py-1 bg-indigo-300 hover:bg-indigo-400 transition-all duration-300"
                onClick={() =>
                  window.open(profile.html_url, "_blank", "noopener,noreferrer")
                }
              >
                Github Profile
              </button>

              <p>
                <b>Joined At</b> :{" "}
                {new Date(profile.created_at).toLocaleDateString()}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-6 justify-center ">
            {isActive === "publicrepo" &&
              (publicrepos?.length > 0 ? (
                publicrepos.map((repo) => (
                  <div key={repo.id}>
                    <Repocard repo={repo} />
                  </div>
                ))
              ) : (
                <p>No Public repos for this Account</p>
              ))}
          </div>

          {isActive === "publicrepo" && publicrepos.length > 0 && (
            <div className="flex mt-4 justify-center gap-4 mb-4">
              <button
                disabled={currentpage === 1}
                className={`border border-black rounded-lg text-lg px-2 py-1  ${
                  currentpage === 1
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-300 hover:bg-blue-400"
                } transition-all duration-300`}
                onClick={handleprev}
              >
                Prev
              </button>
              <button
                disabled={currentpage === totalpage}
                className={`border border-black rounded-lg text-lg px-2 py-1  transition-all duration-300 ${
                  currentpage === totalpage
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-blue-300 hover:bg-blue-400"
                }`}
                onClick={handlenext}
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Githubprofile;
