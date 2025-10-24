import { useState } from 'react';
import './Clouds.css';

function Clouds() {
  const [clickedCloud, setClickedCloud] = useState(null);

  const clouds = [
    { id: 1, left: '5%', top: '10%', size: 1, duration: 18, direction: 'float1' },
    { id: 2, left: '20%', top: '5%', size: 0.8, duration: 22, direction: 'float2' },
    { id: 3, left: '40%', top: '15%', size: 1.2, duration: 20, direction: 'float3' },
    { id: 4, left: '60%', top: '8%', size: 0.9, duration: 25, direction: 'float4' },
    { id: 5, left: '75%', top: '12%', size: 1.1, duration: 19, direction: 'float5' },
    { id: 6, left: '85%', top: '6%', size: 0.85, duration: 21, direction: 'float6' },
    { id: 7, left: '15%', top: '18%', size: 1.05, duration: 24, direction: 'float7' },
    { id: 8, left: '50%', top: '3%', size: 0.95, duration: 17, direction: 'float8' },
    { id: 9, left: '30%', top: '20%', size: 1.15, duration: 26, direction: 'float9' },
    { id: 10, left: '70%', top: '16%', size: 0.88, duration: 23, direction: 'float10' },
  ];

  const handleCloudClick = (cloudId) => {
    setClickedCloud(cloudId);
    setTimeout(() => setClickedCloud(null), 600);
  };

  return (
    <div className="clouds-container">
      {clouds.map((cloud) => (
        <div
          key={cloud.id}
          className={`cloud cloud-${cloud.direction} ${clickedCloud === cloud.id ? 'cloud-shake' : ''}`}
          style={{
            left: cloud.left,
            top: cloud.top,
            transform: `scale(${cloud.size})`,
            animationDuration: `${cloud.duration}s`,
          }}
          onClick={() => handleCloudClick(cloud.id)}
        />
      ))}
    </div>
  );
}

export default Clouds;
