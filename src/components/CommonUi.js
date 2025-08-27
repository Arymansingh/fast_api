import React from "react";
import {
  TextField,
  Button as MuiButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// Input field
export const TextInput = ({ label, value, onChange, placeholder }) => (
  <TextField
    fullWidth
    margin="normal"
    label={label}
    value={value}
    onChange={onChange}
    placeholder={placeholder || label}
    variant="outlined"
    size="small"
  />
);

// Textarea
export const TextAreaInput = ({ label, value, onChange, rows = 6 }) => (
  <TextField
    fullWidth
    margin="normal"
    label={label}
    value={value}
    onChange={onChange}
    multiline
    rows={rows}
    variant="outlined"
  />
);

// Button
export const Button = ({ children, onClick, color = "primary", variant = "contained" }) => (
  <MuiButton
    onClick={onClick}
    color={color}
    variant={variant}
    style={{ marginTop: "10px" }}
  >
    {children}
  </MuiButton>
);

// Accordion
export const AccordionItem = ({ title, children, isOpen, onToggle }) => (
  <Accordion expanded={isOpen} onChange={onToggle}>
    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
      <Typography variant="subtitle1" fontWeight="500">
        {title}
      </Typography>
    </AccordionSummary>
    <AccordionDetails>{children}</AccordionDetails>
  </Accordion>
);
