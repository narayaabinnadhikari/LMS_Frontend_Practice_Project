import axios from 'axios';
import React, { FC, useEffect, useState } from 'react'

type Props = {
  videoUrl: string;
  title: string;
}

const CoursePlayer: FC<Props> = ({videoUrl}) => {
  const [videoData, setVideoData] = useState({
    otp: '',
    playbackInfo: ''
  });

  useEffect(()=>{
     const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/v1/getVdoCipherOTP`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ videoId: videoUrl }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setVideoData(data);
    } catch (error) {
      console.error('Error fetching data:', error);
      // Handle the error appropriately, e.g., display an error message to the user
    }
}
}, [videoUrl])

  return (
    <div style={{ paddingTop: "41%", position: "relative" }}>
      {videoData.otp && videoData.playbackInfo !== "" && (
        <iframe
          src={`https://player.vdocipher.com/v2/?otp=${videoData?.otp}&playbackInfo=${videoData.playbackInfo}&player=N1qLaRx4FXf4BoYv`}
          style={{
            border: 0,
            width: "90%",
            height: "100%",
            position: "absolute",
            top: 0,
            left: 0,
          }}
          allowFullScreen={true}
          allow="encrypted-media"
        ></iframe>
      )}
    </div>
  );
}

export default CoursePlayer