import { useState } from "react";
import episodeList from "./data.js";

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState({});

  const clickOnEpisode = (episode) => {
    setSelectedEpisode(episode);
    console.log("Episode is clicked", episode);
  };

  const ListOfEpisodes = () => {
    return (
      <>
        <h2>Episodes</h2>
        <ul>
          {episodeList.map((eachEpisode) => {
            return (
              <li
                key={eachEpisode.id}
                className={
                  selectedEpisode.id === eachEpisode.id ? "active-item" : ""
                }
                onClick={() => {
                  clickOnEpisode(eachEpisode);
                }}
              >
                {eachEpisode.title}
              </li>
            );
          })}
        </ul>
      </>
    );
  };

  const EpisodeDetails = () => {
    if (!selectedEpisode.title) {
      return (
        <>
          <h2>Episode</h2>
          <p>Please select an episode to see details</p>
        </>
      );
    }
    return (
      <>
        <h2>Episode {selectedEpisode.id}</h2>
        <h3>{selectedEpisode.title}</h3>
        <p>{selectedEpisode.description}</p>
        <button>Watch Now</button>
      </>
    );
  };

  return (
    <>
      <header>
        <h1>Dark Echoes</h1>
      </header>
      <main>
        <div class="episodes-list">
          <ListOfEpisodes />
        </div>
        <div class="episode-details">
          <EpisodeDetails />
        </div>
      </main>
    </>
  );
}
