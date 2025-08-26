import React from 'react';

const Video = () => {
    return (
        <video width="1688" height="832" autoPlay={true} loop preload={"auto"} muted>
            <source src="zoom.mp4" type="video/mp4" />
        </video>
    );
};

export default Video;