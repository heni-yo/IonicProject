// @ts-nocheck
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonDatetime,
  IonDatetimeButton,
  IonHeader,
  IonImg,
  IonInput,
  IonItem,
  IonLabel,
  IonModal,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from "@ionic/react";
import React, { useState } from "react";

const AddMovie = () => {
  const [photo, setPhoto] = useState(null);
  const takePhoto = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.Uri,
        source: CameraSource.Camera,
      });

      setPhoto(image.webPath);
    } catch (error) {
      console.error("Erreur de la caméra :", error);
    }
  };
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton />
          </IonButtons>
          <IonTitle>Ajouter un film</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <form>
          <IonItem>
            <IonLabel position="stacked">Titre de film</IonLabel>
            <IonInput />
          </IonItem>
          <IonItem>
            <IonLabel position="stacked">Description</IonLabel>
            <IonTextarea rows={6} />
          </IonItem>
          <IonItem>
            <IonLabel position="stacked">Date de sortie</IonLabel>
            <IonDatetimeButton datetime="datetime"></IonDatetimeButton>
            <IonModal keepContentsMounted={true}>
              <IonDatetime id="datetime" />
            </IonModal>
          </IonItem>
          <IonItem>
            <IonSelect placeholder="Choisir un genre">
              <IonSelectOption value="Action">Action</IonSelectOption>
              <IonSelectOption value="Drama">Drama</IonSelectOption>
              <IonSelectOption value="Sci-Fi">Sci-Fi</IonSelectOption>
            </IonSelect>
          </IonItem>
          <IonButton expand="full" onClick={takePhoto}>
            Prendre une photo
          </IonButton>
          {photo && <IonImg src={photo} style={{ marginTop: "10px" }} />}
          <IonButton
            expand="full"
            color="primary"
            style={{ marginTop: "20px" }}>
            Ajouter le film
          </IonButton>
        </form>
      </IonContent>
    </IonPage>
  );
};

export default AddMovie;
