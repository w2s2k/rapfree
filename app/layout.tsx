'use client'
import "@/styles/global.css"
import "@/styles/fonts.css"
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Particles from "@/ui/particles";
import NavBar from "@/ui/navbar";

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
  },
});
export default function Root({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html>
      <body>
        <ThemeProvider theme={darkTheme}>
          <CssBaseline />
          <NavBar/>
          <main>
            {children}
          </main>
          <Particles/>
        </ThemeProvider>
      </body>
    </html>
  )
}
