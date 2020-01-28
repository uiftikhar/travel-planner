import React from 'react';
import './App.scss';
import { GoogleMap, withScriptjs, withGoogleMap } from 'react-google-maps';

const Map = (props: {
  googleMapURL: string;
  loadingElement: JSX.Element;
  containerElement: JSX.Element;
  mapElement: JSX.Element;
}) => {
  return (
    <GoogleMap
      defaultZoom={10}
      defaultCenter={{ lat: 52.520008, lng: 13.404954 }}
    />
  );
};
//
const WrappedMap = withScriptjs(withGoogleMap(Map));

const App: React.FC = () => {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <WrappedMap
        googleMapURL={`https://maps.googleapis.com/maps/api/js?v=3.exp&libraries=geometry,drawing,places&key=${
          process.env.REACT_APP_GOOGLE_API_KEY
        }`}
        loadingElement={<div style={{ height: '100%' }} />}
        containerElement={<div style={{ height: '100%' }} />}
        mapElement={<div style={{ height: '100%' }} />}
      />
    </div>
  );
};

export default App;
