// @ts-nocheck

import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonPage,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import "./Home.css";
import MovieCard from "../components/MovieCard";
import { useState } from "react";
import Movies from "../data/Movies";
import { add } from "ionicons/icons";
import { useHistory } from "react-router";

const Home = () => {
  const [moiviesList, setMoviesList] = useState(Movies);
  const movies = moiviesList.map((movie) => (
    <MovieCard
      key={movie.id}
      title={movie.title}
      imageUrl={movie.img}
      description={movie.description}
      releaseDate={movie.releaseDate}
      genres={movie.genres}
    />
  ));

  const history = useHistory();

  const addMovie = () => { history.push("/add-movie"); };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Movies List</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Movies List</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={() => addMovie()}>
            <IonIcon icon={add}></IonIcon>
          </IonFabButton>
        </IonFab>
        {movies}
      </IonContent>
    </IonPage>
  );
};

export default Home;
