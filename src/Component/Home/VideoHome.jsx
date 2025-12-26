import { Box, Container } from '@mui/material'
import React from 'react'
import homevideo from '../../assets/Home/newlakshminath_video.mp4'

const VideoHome = () => {
  return (
    <Box sx={{paddingY: {
          xs: "20px", // mobile
          sm: "30px", // tablet
          md: "50px", // desktop
          lg: "80px", // large screen
        },}}>
      <Container maxWidth="xl">
        <Box
          sx={{
            borderRadius: "40px", // rounded corners
            overflow: "hidden",    // ensures video respects border radius
          }}
        >
          <video
            src={homevideo}
            style={{ width: "100%", height: "100%", display: "block" }}
            autoPlay
            muted
            loop
            playsInline
          />
        </Box>
      </Container>
    </Box>
  )
}

export default VideoHome
