import { createTheme } from "@mui/material/styles";

const OBSIDIAN = "#0A0A0B";
const GRAPHITE = "#171719";
const CARBON = "#242426";
const DIALOG = "#1C1C1E";
const BORDER = "#303033";

const theme = createTheme({
    palette: {
        mode: "dark",
        background: { default: OBSIDIAN, paper: GRAPHITE },
        primary: {
            main: "#C8A96B",
            light: "#E2C991",
            dark: "#887044",
            contrastText: OBSIDIAN,
        },
        secondary: { main: "#B5A3F5" },
        success: { main: "#66D2A0" },
        warning: { main: "#E8B95E" },
        error: { main: "#E58B91" },
        info: { main: "#7EC8F5" },
        text: {
            primary: "#F5F3EE",
            secondary: "#D0D0D0",
            disabled: "#626267",
        },
        divider: "#252527",
        neutral: { main: "#C1C1C7", dark: "#929296" },
        surface: { elevated: CARBON, border: BORDER, dialog: DIALOG },
    },
    shape: { borderRadius: 10 },
    typography: {
        button: { textTransform: "none", fontWeight: 600 },
        h4: { fontWeight: 600, letterSpacing: "-0.01em" },
        h6: { fontWeight: 600 },
        overline: { letterSpacing: "0.12em", fontWeight: 600 },
    },
    components: {
        MuiPaper: {
            styleOverrides: {
                // En modo oscuro MUI aclara el papel con un degradado; se quita para respetar la paleta.
                root: { backgroundImage: "none" },
                outlined: { borderColor: BORDER },
            },
        },
        MuiCard: {
            defaultProps: { elevation: 0 },
            styleOverrides: {
                root: { backgroundColor: CARBON, border: `1px solid ${BORDER}` },
            },
        },
        MuiDialog: {
            styleOverrides: {
                paper: { backgroundColor: DIALOG, border: `1px solid ${BORDER}` },
            },
        },
        MuiAppBar: {
            defaultProps: { elevation: 0, color: "inherit" },
            styleOverrides: {
                root: { backgroundColor: GRAPHITE, borderBottom: `1px solid ${BORDER}` },
            },
        },
        MuiChip: {
            styleOverrides: { root: { fontWeight: 600 } },
        },
    },
});

export default theme;
