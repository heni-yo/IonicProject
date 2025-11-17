// @ts-nocheck
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonIcon,
  IonText,
} from "@ionic/react";
import "./MovieCard.css";
import { heart, heartOutline } from "ionicons/icons";
import { useState } from "react";

const MovieCard = (props) => {
  const genresChips = props.genres.map((genre, index) => (
    <IonChip key={index} className="genre-chip">
      <IonText>{genre}</IonText>
    </IonChip>
  ));

  const [liked, setLiked] = useState(false);
  return (
    <IonCard>
      <img src={props.imageUrl} />
      <IonButton fill="clear" onClick={() => setLiked(!liked)}>
        <IonIcon icon={liked ? heart : heartOutline} size="large" />
      </IonButton>
      <IonCardHeader>
        <IonCardTitle>{props.title}</IonCardTitle>
      </IonCardHeader>

      <IonCardContent>
        {props.description}
        <br />
        <br />
        <p className="display-movie-date">{props.releaseDate}</p>
      </IonCardContent>
      {genresChips}
    </IonCard>
  );
};

export default MovieCard;
