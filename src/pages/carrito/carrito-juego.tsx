import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import ListaCarrito from '../../components/carrito/ListaCarrito';


const carritojuego: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Carrito</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Carrito</IonTitle>
          </IonToolbar>
        </IonHeader>
        <ListaCarrito />
      </IonContent>
    </IonPage>
  );
};

export default carritojuego;