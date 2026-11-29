import { Link as RouterLink, NavLink, Outlet } from "react-router-dom";
import { AppBar, Box, Button, Container, Toolbar, Typography } from "@mui/material";

import statusSymbol from "../assets/status-logo-simbolo.png";

const NAV_LINKS = [
    { to: "/", label: "Inicio", end: true },
    { to: "/tasks", label: "Actividades" },
    { to: "/about", label: "Nosotros" },
];

// NavLink agrega la clase "active" al enlace de la página actual.
const linkSx = {
    color: "text.secondary",
    minWidth: 0,
    px: { xs: 1, sm: 1.5 },
    borderRadius: 0,
    borderBottom: "2px solid transparent",
    "&:hover": { color: "text.primary", bgcolor: "transparent" },
    "&.active": { color: "primary.main", borderBottomColor: "primary.main" },
};

export default function Layout() {
    return (
        <Box sx={{ minHeight: "100vh" }}>
            <AppBar position="sticky">
                <Container maxWidth="lg">
                    <Toolbar disableGutters sx={{ gap: 1 }}>
                        <Box
                            component={RouterLink}
                            to="/"
                            sx={{ display: "flex", alignItems: "center", gap: "10px", mr: "auto", textDecoration: "none" }}
                        >
                            {/* alt vacío: el texto "Status" de al lado ya nombra la app */}
                            <Box
                                component="img"
                                src={statusSymbol}
                                alt=""
                                sx={{ height: { xs: 28, sm: 32 }, width: "auto", display: "block" }}
                            />
                            <Typography variant="h6" component="span" sx={{ color: "primary.main", letterSpacing: "0.08em" }}>
                                Status
                            </Typography>
                        </Box>

                        <Box component="nav" sx={{ display: "flex", gap: { xs: 0.5, sm: 1 } }}>
                            {NAV_LINKS.map((link) => (
                                <Button key={link.to} component={NavLink} to={link.to} end={link.end} sx={linkSx}>
                                    {link.label}
                                </Button>
                            ))}
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>

            <Container maxWidth="lg" sx={{ py: { xs: 3, sm: 4 } }}>
                <Outlet />
            </Container>
        </Box>
    );
}
