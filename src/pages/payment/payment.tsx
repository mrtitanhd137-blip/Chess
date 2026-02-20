import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import Payments from '../../components/payments/payments';


const payment: React.FC = () => {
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
        <Payments />
      </IonContent>
    </IonPage>
  );
};

export default payment;