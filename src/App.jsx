import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from "@mui/material";

function App() {
  // State to control the dialog
  const [open, setOpen] = useState(false);

  // Function to open the dialog
  const handleOpen = () => setOpen(true);

  // Function to close the dialog
  const handleClose = () => setOpen(false);

  return (
    <div>
      {/* Top navigation bar */}
    <AppBar position="static">
  <Toolbar>
    <Typography variant="h6" component="div">
      My navigation App
    </Typography>
  </Toolbar>
</AppBar>


      {/* Main container */}
      <Container style={{ marginTop: "20px" }}>
        <Typography variant="h5" gutterBottom>
          Welcome to my app!
        </Typography>
        <Button variant="contained" color="primary" onClick={handleOpen}>
          Open Dialog
        </Button>
      </Container>

      {/* Dialog */}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Hello!</DialogTitle>
        <DialogContent>
          <DialogContentText>
            This is a dialog created with Material UI.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default App;
