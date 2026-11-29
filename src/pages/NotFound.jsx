import { Link as RouterLink } from "react-router-dom";
import { Button, Paper, Typography } from "@mui/material";

export default function NotFound() {
    return (
        <Paper variant="outlined" sx={{ p: { xs: 3, sm: 5 }, maxWidth: 480, mx: "auto", textAlign: "center" }}>
            <Typography variant="overline" component="p" sx={{ color: "neutral.dark" }}>
                Error 404
            </Typography>
            <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
                Esta página no existe
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 3 }}>
                Revisa la dirección o vuelve al inicio.
            </Typography>
            <Button variant="contained" component={RouterLink} to="/">
                Volver al inicio
            </Button>
        </Paper>
    );
}
