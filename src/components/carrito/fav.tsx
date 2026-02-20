import { IonImg } from '@ionic/react';
import { useState } from 'react';

const ImagenToggle: React.FC = () => {
  const [imagen, setImagen] = useState('/assets/images/Heart.png');

  const handleClick = () => {
    setImagen(
      imagen === '/assets/images/Heart.png'
        ? '/assets/images/Heart2.png'
        : '/assets/images/Heart.png'
    );
  };

  return (
    <IonImg
      src={imagen}
      alt="Favorito"
      onClick={handleClick}
      style={{ cursor: 'pointer', width: '30px', height: 'auto' }}
    />
  );
};

export default ImagenToggle;
