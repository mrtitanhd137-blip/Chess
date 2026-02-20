import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import DoomContainer from '../../components/juegos/doom/doomContainer';


const Doom: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Blank</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Blank</IonTitle>
          </IonToolbar>
        </IonHeader>
        <DoomContainer />
      </IonContent>
    </IonPage>
  );
};

export default Doom;
