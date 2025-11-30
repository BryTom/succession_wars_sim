import React from 'react';

const PlanetNode = (planetNode) => {

    const indicatePlanetNode = (planetNode) => {

    }

    const selectPlanetNode = (planetNode) => {
        
    }

    return (
        <circle
            cx={planetNode.x}
            cy={planetNode.y}
            r={3}
            fill='white'
            onMouseEnter={() => indicatePlanetNode(planetNode)}
            onClick={() => selectPlanetNode(planetNode)}
        />
    )
};

export default PlanetNode;