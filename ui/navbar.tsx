import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';

function NavBar() {
  return (
    <AppBar position="static" color='transparent' elevation={0} >
      <Container maxWidth="xl" >
        <Toolbar disableGutters>
          
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'pacifico',
              fontWeight: 700,
              fontSize:"2em",
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
              p:2
            }}
          >
            RapFree
          </Typography>
          
          <Typography
            variant="h5"
            noWrap
            component="a"
            href=""
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'pacifico',
              fontWeight: 700,
              fontSize:"2em",
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
              p:2
            }}
          >
            RapFree
          </Typography>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
export default NavBar;
